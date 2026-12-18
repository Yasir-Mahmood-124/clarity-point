/** Contract between the assistant UI and POST /api/ask. */

export const ASK_ENDPOINT = "/api/ask";
export const MAX_QUESTION_LENGTH = 500;
/** Earlier turns sent with a question, so follow-ups ("and the cost?") make sense. */
export const MAX_HISTORY_TURNS = 6;
/** Each earlier turn is cut to this length before it is sent. */
export const MAX_HISTORY_TEXT = 800;

export interface ChatTurn {
  role: "visitor" | "assistant";
  text: string;
}

export interface AskRequest {
  question: string;
  history?: ChatTurn[];
}

export type AssistantReply =
  | {
      kind: "answer";
      text: string;
      /** The website page the answer came from, if one fits. */
      source?: { label: string; href: string };
      /** Offer a written quote with the answer. */
      offersQuote: boolean;
    }
  | {
      /** The website does not answer this: hand over to a person. */
      kind: "handover";
      text: string;
    };

export type AskErrorCode = "invalid" | "sensitive" | "unavailable" | "limited";

export interface AskErrorBody {
  error: AskErrorCode;
}
