import { gql } from "@apollo/client";

export const GET_WORKSPACE_TELEMETRY = gql`
  query GetWorkspaceTelemetry {
    workspaceTelemetry {
      schemaVersion
      engine
      latencyMs
    }
  }
`;

export const SYNC_UNIT_PLAN = gql`
  mutation SyncUnitPlan($unitId: ID!, $blockCount: Int!) {
    syncUnitPlan(unitId: $unitId, blockCount: $blockCount) {
      unitId
      syncedAt
      blockCount
      status
    }
  }
`;

export const GENERATE_AI_DRAFT = gql`
  mutation GenerateAiDraft($unitId: ID!, $mode: String!, $prompt: String!) {
    generateAiDraft(unitId: $unitId, mode: $mode, prompt: $prompt) {
      id
      mode
      title
      summary
      payloadJson
    }
  }
`;
