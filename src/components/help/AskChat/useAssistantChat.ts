"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { AssistantLimitedError, askAssistant, SensitiveQuestionError } from "@/lib/assistant/client";
import { MAX_HISTORY_TURNS, type AssistantReply, type ChatTurn } from "@/lib/assistant/types";
import { looksSensitive } from "@/lib/privacy";

export type ChatMessage =
  | { id: number; from: "visitor"; text: string }
  | ({ id: number; from: "assistant" } & AssistantReply)
  | { id: number; from: "assistant"; kind: "offline"; text: string };

type NewMessage = ChatMessage extends infer M ? (M extends unknown ? Omit<M, "id"> : never) : never;

export const SENSITIVE_WARNING = "This looks like an ID number, card number or password. Please remove it, then send.";
const OFFLINE_TEXT = "Your question was not sent. Check your connection and try again, or contact us on WhatsApp.";
const LIMITED_TEXT = "You have asked a lot of questions in a short time. Please wait a few minutes, or contact us on WhatsApp.";

/** The recent conversation, so the assistant can follow up on earlier answers. */
const historyOf = (messages: readonly ChatMessage[]): ChatTurn[] =>
  messages
    .filter((message) => message.from === "visitor" || message.kind !== "offline")
    .slice(-MAX_HISTORY_TURNS)
    .map((message) => ({ role: message.from, text: message.text }));

/** Conversation state for the assistant: messages, draft, sending and retry. */
export function useAssistantChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [warning, setWarning] = useState("");
  const [waiting, setWaiting] = useState(false);
  const nextId = useRef(0);
  /** The messages as last rendered, read when a question is sent. */
  const latest = useRef<ChatMessage[]>([]);
  const lastQuestion = useRef("");
  const pending = useRef<AbortController | null>(null);

  useEffect(() => () => pending.current?.abort(), []);
  useEffect(() => {
    latest.current = messages;
  }, [messages]);

  const add = (message: NewMessage) =>
    setMessages((current) => [...current, { ...message, id: nextId.current++ } as ChatMessage]);

  const send = useCallback(
    async (text: string, earlier: readonly ChatMessage[] = latest.current) => {
      const question = text.trim();
      if (!question || waiting) return;
      if (looksSensitive(question)) {
        setWarning(SENSITIVE_WARNING);
        return;
      }

      lastQuestion.current = question;
      const history = historyOf(earlier);
      add({ from: "visitor", text: question });
      setDraft("");
      setWarning("");
      setWaiting(true);

      const controller = new AbortController();
      pending.current = controller;
      try {
        const reply = await askAssistant(question, history, controller.signal);
        add({ from: "assistant", ...reply });
      } catch (error) {
        if (controller.signal.aborted) return;
        if (error instanceof SensitiveQuestionError) {
          setMessages((current) => current.slice(0, -1));
          setDraft(question);
          setWarning(SENSITIVE_WARNING);
        } else {
          const text = error instanceof AssistantLimitedError ? LIMITED_TEXT : OFFLINE_TEXT;
          add({ from: "assistant", kind: "offline", text });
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
    const earlier = latest.current.slice(0, -2);
    setMessages(earlier);
    void send(lastQuestion.current, earlier);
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
