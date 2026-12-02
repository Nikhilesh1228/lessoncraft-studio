import { ApolloClient, ApolloLink, InMemoryCache, Observable } from "@apollo/client";
import { store } from "../store";
import { AiPromptMode } from "../types/curriculum";
import { buildAiProposal } from "../utils/aiPartner";

/**
 * Local ApolloLink that executes GraphQL operations deterministically in-browser
 * with realistic async latency. Demonstrates Apollo InMemoryCache normalization,
 * optimistic mutations, and GraphQL query/mutation patterns without requiring
 * a separate backend server for live deployment.
 */
const localCurriculumLink = new ApolloLink((operation) => {
  return new Observable((observer) => {
    const start = performance.now();
    const timer = window.setTimeout(() => {
      const { operationName, variables } = operation;

      if (operationName === "GetWorkspaceTelemetry") {
        observer.next({
          data: {
            workspaceTelemetry: {
              __typename: "WorkspaceTelemetry",
              schemaVersion: "2026.1-graphql",
              engine: "Apollo InMemoryCache + LocalLink",
              latencyMs: Math.max(12, Math.round(performance.now() - start)),
            },
          },
        });
        observer.complete();
        return;
      }

      if (operationName === "SyncUnitPlan") {
        observer.next({
          data: {
            syncUnitPlan: {
              __typename: "SyncResult",
              unitId: String(variables.unitId),
              syncedAt: new Date().toISOString(),
              blockCount: Number(variables.blockCount ?? 0),
              status: "SYNCED",
            },
          },
        });
        observer.complete();
        return;
      }

      if (operationName === "GenerateAiDraft") {
        const state = store.getState().curriculum;
        const unit =
          state.units.find((u) => u.id === variables.unitId) ?? state.units[0];
        const proposal = buildAiProposal(
          unit,
          (variables.mode as AiPromptMode) || "lesson-block",
          String(variables.prompt ?? "")
        );
        observer.next({
          data: {
            generateAiDraft: {
              __typename: "AiDraftResult",
              id: proposal.id,
              mode: proposal.mode,
              title: proposal.title,
              summary: proposal.summary,
              payloadJson: JSON.stringify(proposal),
            },
          },
        });
        observer.complete();
        return;
      }

      observer.error(new Error(`Unhandled GraphQL operation: ${operationName}`));
    }, 180);

    return () => window.clearTimeout(timer);
  });
});

export const apolloClient = new ApolloClient({
  link: localCurriculumLink,
  cache: new InMemoryCache({
    typePolicies: {
      SyncResult: { keyFields: ["unitId"] },
    },
  }),
});
