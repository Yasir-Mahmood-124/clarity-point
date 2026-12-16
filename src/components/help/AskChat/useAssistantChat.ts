"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { askAssistant, SensitiveQuestionError } from "@/lib/assistant/client";
import type { AssistantReply } from "@/lib/assistant/types";
import { looksSensitive } from "@/lib/privacy";

export type ChatMessage =
  | { id: number; from: "visitor"; text: string }
  | ({ id: number; from: "assistant" } & AssistantReply)
  | { id: number; from: "assistant"; kind: "offline"; text: string };

type NewMessage = ChatMessage extends infer M ? (M extends unknown ? Omit<M, "id"> : never) : never;

export const SENSITIVE_WARNING = "This looks like an ID number, card number or password. Please remove it, then send.";
const OFFLINE_TEXT = "Your question was not sent. Check your connection and try again, or contact us on WhatsApp.";

/** Conversation state for the assistant: messages, draft, sending and retry. */
export function useAssistantChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [warning, setWarning] = useState("");
  const [waiting, setWaiting] = useState(false);
  const nextId = useRef(0);
  const lastQuestion = useRef("");
  const pending = useRef<AbortController | null>(null);

  useEffect(() => () => pending.current?.abort(), []);

  const add = (message: NewMessage) =>
    setMessages((current) => [...current, { ...message, id: nextId.current++ } as ChatMessage]);

  const send = useCallback(
    async (text: string) => {
      const question = text.trim();
      if (!question || waiting) return;
      if (looksSensitive(question)) {
        setWarning(SENSITIVE_WARNING);
        return;
      }

      lastQuestion.current = question;
      add({ from: "visitor", text: question });
      setDraft("");
      setWarning("");
      setWaiting(true);

      const controller = new AbortController();
      pending.current = controller;
      try {
        const reply = await askAssistant(question, controller.signal);
        add({ from: "assistant", ...reply });
      } catch (error) {
        if (controller.signal.aborted) return;
        if (error instanceof SensitiveQuestionError) {
          setMessages((current) => current.slice(0, -1));
          setDraft(question);
          setWarning(SENSITIVE_WARNING);
        } else {
          add({ from: "assistant", kind: "offline", text: OFFLINE_TEXT });
        }
      } finally {
        if (pending.current === controller) {
          pending.current = null;
          setWaiting(false);
        }
      }
    },
    [waiting],
  );

  /** Drops the failed question and its error, then asks again. */
  const retry = useCallback(() => {
    setMessages((current) => current.slice(0, -2));
    void send(lastQuestion.current);
  }, [send]);

  const clear = useCallback(() => {
    pending.current?.abort();
    pending.current = null;
    setMessages([]);
    setWaiting(false);
    setWarning("");
  }, []);

  const updateDraft = useCallback((value: string) => {
    setDraft(value);
    setWarning("");
  }, []);

  return { messages, draft, warning, waiting, send, retry, clear, updateDraft };
}
