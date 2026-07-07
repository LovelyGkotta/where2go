import { NextResponse } from "next/server";
import { buildPlannerMessages, getLlmConfig, resolveChatCompletionsUrl } from "@/lib/llm";
import { buildPlannerResultFromLlm, createEmptyPlannerResult, type LlmPlannerPayload } from "@/lib/planner";
import { defaultProfile, type PlannerProfile } from "@/lib/mock-data";

type PlannerRequestBody = {
  query?: string;
  profile?: PlannerProfile;
  locale?: "zh" | "en";
};

type LlmApiResponse = {
  choices?: Array<{
    message?: {
      content?: string | null;
    };
  }>;
};

export async function POST(request: Request) {
  const body = (await request.json()) as PlannerRequestBody;
  const query = body.query?.trim();
  const profile = body.profile ?? defaultProfile;
  const locale = body.locale ?? "zh";

  if (!query) {
    return NextResponse.json({ error: "Missing query" }, { status: 400 });
  }

  const llmConfig = getLlmConfig();

  if (!llmConfig) {
    return NextResponse.json({
      ...createEmptyPlannerResult(
        query,
        profile,
        locale === "zh"
          ? "未配置 LLM_API_URL / LLM_API_KEY / LLM_MODEL，当前无法规划。"
          : "LLM_API_URL / LLM_API_KEY / LLM_MODEL are not configured, so planning is unavailable.",
      ),
      warning:
        locale === "zh"
          ? "未配置 LLM_API_URL / LLM_API_KEY / LLM_MODEL，当前无法规划。"
          : "LLM_API_URL / LLM_API_KEY / LLM_MODEL are not configured, so planning is unavailable.",
    });
  }

  const chatCompletionsUrl = resolveChatCompletionsUrl(llmConfig.apiUrl);

  try {
    const llmResponse = await fetch(chatCompletionsUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${llmConfig.apiKey}`,
      },
      body: JSON.stringify({
        model: llmConfig.model,
        temperature: 0.2,
        response_format: { type: "json_object" },
        messages: buildPlannerMessages(query, profile, locale),
      }),
    });

    if (!llmResponse.ok) {
      const responseText = await llmResponse.text();
      return NextResponse.json({
        ...createEmptyPlannerResult(
          query,
          profile,
          locale === "zh"
            ? `LLM 请求失败，状态码: ${llmResponse.status}。`
            : `LLM request failed. Status: ${llmResponse.status}.`,
        ),
        warning:
          locale === "zh"
            ? `LLM 请求失败，状态码: ${llmResponse.status}。`
            : `LLM request failed. Status: ${llmResponse.status}.`,
        llmError: responseText,
        llmRequestUrl: chatCompletionsUrl,
      });
    }

    const responseJson = (await llmResponse.json()) as LlmApiResponse;
    const responseContent = responseJson.choices?.[0]?.message?.content;
    const parsedPayload = responseContent ? (JSON.parse(responseContent) as LlmPlannerPayload) : {};

    return NextResponse.json(buildPlannerResultFromLlm(query, profile, parsedPayload));
  } catch (error) {
    return NextResponse.json({
      ...createEmptyPlannerResult(
        query,
        profile,
        locale === "zh" ? "LLM 调用异常，当前无法规划。" : "LLM request threw an error, so planning is unavailable.",
      ),
      warning:
        locale === "zh" ? "LLM 调用异常，当前无法规划。" : "LLM request threw an error, so planning is unavailable.",
      llmError: error instanceof Error ? error.message : "Unknown error",
      llmRequestUrl: chatCompletionsUrl,
    });
  }
}
