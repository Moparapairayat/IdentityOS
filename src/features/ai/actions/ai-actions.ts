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
