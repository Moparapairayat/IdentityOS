"use server";

import { revalidatePath } from "next/cache";
import { requireOwner } from "@/lib/auth/require-owner";
import { aiQuerySchema, semanticSearchSchema } from "@/features/ai/schemas/ai-schema";
import {
  buildFullKnowledgeGraph,
  generateAiInsights,
  generateAiRecommendations,
  getKnowledgeGraphData,
  getTimelineIntelligence,
  performSemanticSearch,
  queryPersonalAiAssistant,
} from "@/features/ai/services/ai-service";

export async function buildFullKnowledgeGraphAction() {
  const session = await requireOwner();
  const result = await buildFullKnowledgeGraph(session.user.id);
  revalidatePath("/analytics");
  revalidatePath("/dashboard");
  return { success: true, data: result };
}

export async function getKnowledgeGraphDataAction() {
  const session = await requireOwner();
  return getKnowledgeGraphData(session.user.id);
}

export async function queryPersonalAiAssistantAction(queryInput: string) {
  const session = await requireOwner();
  const parsed = aiQuerySchema.parse({ query: queryInput });
  return queryPersonalAiAssistant(session.user.id, parsed.query);
}

export async function performSemanticSearchAction(searchTerm: string) {
  const session = await requireOwner();
  const parsed = semanticSearchSchema.parse({ searchTerm });
  return performSemanticSearch(session.user.id, parsed.searchTerm);
}

export async function generateAiRecommendationsAction() {
  const session = await requireOwner();
  return generateAiRecommendations(session.user.id);
}

export async function generateAiInsightsAction() {
  const session = await requireOwner();
  return generateAiInsights(session.user.id);
}

export async function getTimelineIntelligenceAction() {
  const session = await requireOwner();
  return getTimelineIntelligence(session.user.id);
}

export async function runRagHybridSearchAction(queryInput: string) {
  const session = await requireOwner();
  const { runRagHybridSearch } = await import("../services/ai-service");
  return runRagHybridSearch(session.user.id, queryInput);
}

export async function runReasoningEngineAction() {
  const session = await requireOwner();
  const { runReasoningEngine } = await import("../services/ai-service");
  return runReasoningEngine(session.user.id);
}

export async function generateAiPredictionsAction() {
  const session = await requireOwner();
  const { generateAiPredictions } = await import("../services/ai-service");
  return generateAiPredictions(session.user.id);
}

export async function generateAiIdentityReportAction() {
  const session = await requireOwner();
  const { generateAiIdentityReport } = await import("../services/ai-service");
  return generateAiIdentityReport(session.user.id);
}

