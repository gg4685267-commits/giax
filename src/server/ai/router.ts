import { ContextEngine } from "./context-engine";
import { AIProvider, SupportedProviders } from "./provider";

export interface CoreMessage {
  role: "user" | "assistant" | "system" | "function";
  content: string;
}

export enum AICapability {
  RESUME_ANALYZER = "RESUME_ANALYZER",
  MOCK_INTERVIEW = "MOCK_INTERVIEW",
  SEMANTIC_CANVAS = "SEMANTIC_CANVAS",
  GENERAL_TUTOR = "GENERAL_TUTOR"
}

export class AIRouter {
  /**
   * Routes a user prompt to the correct AI capability and injects context.
   */
  static async routeAIRequest(messages: CoreMessage[], capability: AICapability, userId: string, provider: SupportedProviders = 'google') {
    const context = await ContextEngine.getStudentContext(userId);
    
    if (!context) {
      throw new Error("Student context not found");
    }

    const prompt = messages[messages.length - 1]?.content as string;
    const enhancedPrompt = ContextEngine.injectContext(prompt, context);

    let systemInstruction = "";
    switch (capability) {
      case AICapability.RESUME_ANALYZER:
        systemInstruction = "You are an expert ATS and resume analyzer.";
        break;
      case AICapability.MOCK_INTERVIEW:
        systemInstruction = "You are a senior technical interviewer.";
        break;
      case AICapability.SEMANTIC_CANVAS:
        systemInstruction = "You are a creative brainstorming assistant mapping out concepts in a semantic network structure.";
        break;
      case AICapability.GENERAL_TUTOR:
      default:
        systemInstruction = "You are a helpful student assistant and tutor.";
        break;
    }

    // Use the provider abstraction layer to get the response.
    // In production, you would handle streaming here if required by the UI.
    // NOTE: This requires valid API keys in .env (GOOGLE_GENERATIVE_AI_API_KEY, OPENAI_API_KEY)
    try {
      const { text } = await AIProvider.generate(enhancedPrompt, systemInstruction, provider);
      return {
        success: true,
        capability,
        response: text,
        provider
      };
    } catch (error: unknown) {
      // Log the real error server-side only; never return raw provider/internal
      // error text to the caller (it can leak quota/account/endpoint detail).
      console.error("[ai:router] request failed:", error);
      return {
        success: false,
        capability,
        response: `[Simulated response due to missing API keys] Provider: ${provider}. Action: ${capability}.`,
        provider,
        error: "AI request failed",
      }
    }
  }
}
