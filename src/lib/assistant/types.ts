/** Contract between the assistant UI and POST /api/ask. */

export const MAX_QUESTION_LENGTH = 500;

export interface AskRequest {
  question: string;
}

export type AssistantReply =
  | {
      kind: "answer";
      text: string;
      source: { label: string; href: string };
      /** Offer a written quote with the answer. */
      offersQuote: boolean;
    }
  | {
      /** The website does not answer this: hand over to a person. */
      kind: "handover";
      text: string;
    };

export type AskErrorCode = "invalid" | "sensitive" | "unavailable";

export interface AskErrorBody {
  error: AskErrorCode;
}
