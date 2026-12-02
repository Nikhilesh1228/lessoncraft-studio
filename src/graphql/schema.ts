export const CURRICULUM_GRAPHQL_SDL = `
  type WorkspaceTelemetry {
    schemaVersion: String!
    engine: String!
    latencyMs: Int!
  }

  type SyncResult {
    unitId: ID!
    syncedAt: String!
    blockCount: Int!
    status: String!
  }

  type AiDraftResult {
    id: ID!
    mode: String!
    title: String!
    summary: String!
    payloadJson: String!
  }

  type Query {
    workspaceTelemetry: WorkspaceTelemetry!
  }

  type Mutation {
    syncUnitPlan(unitId: ID!, blockCount: Int!): SyncResult!
    generateAiDraft(unitId: ID!, mode: String!, prompt: String!): AiDraftResult!
  }
`;
