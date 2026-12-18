"use client";

import Link from "next/link";
import { useEffect, useId, useRef, type RefObject } from "react";

import { AlertIcon, ChatIcon, SendIcon } from "@/components/ui/icons";
import { primaryCtas } from "@/content/common";
import { assistantSuggestions } from "@/content/faqs";
import { cx } from "@/lib/cx";

import shared from "../shared/panelShared.module.css";
import styles from "./AskChat.module.css";
import { useAssistantChat, type ChatMessage } from "./useAssistantChat";

/** An answer's lines as paragraphs, with "- " lines grouped into a list. */
function AnswerText({ text }: { text: string }) {
  const blocks: Array<{ kind: "p"; text: string } | { kind: "ul"; items: string[] }> = [];
  for (const raw of text.split(/\n+/)) {
    const line = raw.trim();
    if (!line) continue;
    const item = /^[-*\u2022]\s+(.*)$/.exec(line)?.[1];
    const last = blocks[blocks.length - 1];
    if (item === undefined) blocks.push({ kind: "p", text: line });
    else if (last?.kind === "ul") last.items.push(item);
    else blocks.push({ kind: "ul", items: [item] });
  }
  return blocks.map((block, index) =>
    block.kind === "p" ? (
      <p key={index} className={index > 0 ? styles.next : undefined}>
        {block.text}
      </p>
    ) : (
      <ul key={index} className={cx(styles.list, index > 0 && styles.next)}>
        {block.items.map((item, itemIndex) => (
          <li key={itemIndex}>{item}</li>
        ))}
      </ul>
    ),
  );
}

interface AskChatProps {
  inputRef: RefObject<HTMLTextAreaElement | null>;
  onOpenWhatsApp: () => void;
  /** Called when the visitor follows a link out of the conversation. */
  onFollowLink: () => void;
}

export function AskChat({ inputRef, onOpenWhatsApp, onFollowLink }: AskChatProps) {
  const { messages, draft, warning, waiting, send, retry, clear, updateDraft } = useAssistantChat();
  const logRef = useRef<HTMLDivElement>(null);
  const ids = useId();
  const hintId = `${ids}-hint`;
  const warningId = `${ids}-warning`;
  const inputId = `${ids}-input`;

  // Keep the latest question at the top of the log, with its answer below
  useEffect(() => {
    const log = logRef.current;
    if (!log) return;
    const timer = window.setTimeout(() => {
      const asked = log.querySelectorAll(`.${styles.visitor}`);
      const latest = asked[asked.length - 1];
      log.scrollTop = latest
        ? log.scrollTop + latest.getBoundingClientRect().top - log.getBoundingClientRect().top - 14
        : 0;
    }, 40);
    return () => window.clearTimeout(timer);
  }, [messages, waiting]);

  const renderActions = (message: ChatMessage) => {
    if (message.from !== "assistant") return null;
    const quote = message.kind === "answer" && message.offersQuote;
    const handover = message.kind === "handover" || message.kind === "offline";
    const canRetry = message.kind === "offline";
    if (!quote && !handover) return null;
    return (
      <div className={shared.actions}>
        {quote && (
          <Link className={shared.action} href={primaryCtas.quote.href} onClick={onFollowLink}>
            {primaryCtas.quote.label}
          </Link>
        )}
        {handover && (
          <button type="button" className={cx(shared.action, shared.actionWhatsApp)} onClick={onOpenWhatsApp}>
            <ChatIcon size={19} />
            Continue on WhatsApp
          </button>
        )}
        {canRetry && (
          <button type="button" className={shared.action} onClick={retry}>
            Try again
          </button>
        )}
      </div>
    );
  };

  return (
    <>
      <div ref={logRef} className={styles.log} role="log" aria-live="polite" aria-label="Conversation" tabIndex={0}>
        <div className={cx(styles.message, styles.assistant)}>
          <p>Ask about our services, costs or how we work. I answer from this website.</p>
          <p className={styles.second}>I cannot check your file or give legal advice. For that, message our Dubai team.</p>
          {messages.length === 0 && (
            <div className={styles.suggestions}>
              {assistantSuggestions.map((question) => (
                <button key={question} type="button" className={styles.suggestion} onClick={() => send(question)}>
                  {question}
                  <i className={styles.suggestionArrow} aria-hidden="true" />
                </button>
              ))}
            </div>
          )}
        </div>

        {messages.map((message) =>
          message.from === "visitor" ? (
            <div key={message.id} className={cx(styles.message, styles.visitor)}>
              <p>{message.text}</p>
            </div>
          ) : (
            <div key={message.id} className={cx(styles.message, styles.assistant)}>
              <AnswerText text={message.text} />
              {message.kind === "answer" && message.source && (
                <Link className={styles.source} href={message.source.href} onClick={onFollowLink}>
                  {message.source.label}
                </Link>
              )}
              {renderActions(message)}
            </div>
          ),
        )}

        {waiting && (
          <div className={cx(styles.message, styles.assistant, styles.waiting)}>
            <span className="visually-hidden">Finding an answer</span>
            <span className={styles.dots} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </div>
        )}
      </div>

      <form
        className={shared.foot}
        onSubmit={(event) => {
          event.preventDefault();
          void send(draft);
        }}
      >
        {warning && (
          <p className={styles.warning} role="alert" id={warningId}>
            <AlertIcon />
            {warning}
          </p>
        )}
        <div className={cx(styles.composer, warning && styles.invalid)}>
          <label className="visually-hidden" htmlFor={inputId}>
            Your question
          </label>
          <textarea
            ref={inputRef}
            id={inputId}
            className={styles.input}
            rows={1}
            placeholder="Type your question"
            value={draft}
            aria-invalid={warning ? true : undefined}
            aria-describedby={warning ? `${warningId} ${hintId}` : hintId}
            maxLength={500}
            onChange={(event) => updateDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                void send(draft);
              }
            }}
          />
          <button type="submit" className={styles.send} aria-label="Send" disabled={!draft.trim() || waiting}>
            <SendIcon />
          </button>
        </div>
        <p className={shared.small} id={hintId}>
          Automated answers. Please do not send passports, ID numbers or passwords.{" "}
          {messages.length > 0 && (
            <button type="button" className={shared.inlineButton} onClick={clear}>
              Clear chat
            </button>
          )}
        </p>
      </form>
    </>
  );
}
