"use client";

import { useEffect, useId, useRef, useState } from "react";

import { ChatIcon, RouteDoneIcon } from "@/components/ui/icons";
import { whatsappServiceOptions } from "@/content/services";
import { cx } from "@/lib/cx";
import { whatsappMessage, whatsappUrl } from "@/lib/whatsapp";

import shared from "../shared/panelShared.module.css";
import styles from "./WhatsAppComposer.module.css";

const BLANK = "___";

/**
 * Lets the visitor pick a topic and deadline, previews the first message and
 * opens WhatsApp with it. Nothing is sent from this site: the visitor presses
 * send inside WhatsApp.
 */
export function WhatsAppComposer() {
  const [service, setService] = useState("");
  const [deadline, setDeadline] = useState("");
  const [done, setDone] = useState(false);
  const [copied, setCopied] = useState(false);
  const doneHeading = useRef<HTMLHeadingElement>(null);
  const ids = useId();
  const deadlineId = `${ids}-deadline`;

  const message = whatsappMessage(service, deadline);

  useEffect(() => {
    if (done) doneHeading.current?.focus();
  }, [done]);

  const launch = () => {
    window.open(whatsappUrl(message), "_blank", "noopener");
    setCopied(false);
    setDone(true);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      // Clipboard access can be refused; the visitor can still open WhatsApp again.
    }
  };

  if (done) {
    return (
      <>
        <div className={styles.done}>
          <RouteDoneIcon className={styles.doneMark} />
          <h3 ref={doneHeading} tabIndex={-1}>
            Your message is ready in WhatsApp
          </h3>
          <p>Press send there to reach our Dubai team. If WhatsApp did not open, try again or copy the message.</p>
          <div className={cx(shared.actions, styles.doneActions)}>
            <button type="button" className={cx(shared.action, shared.actionWhatsApp)} onClick={launch}>
              <ChatIcon size={19} />
              Open WhatsApp again
            </button>
            <button type="button" className={shared.action} onClick={copy}>
              {copied ? "Copied" : "Copy message"}
            </button>
          </div>
        </div>
        <div className={shared.foot}>
          <button type="button" className={cx(shared.action, styles.back)} onClick={() => setDone(false)}>
            Change my message
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <div className={styles.body}>
        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>What do you need help with?</legend>
          <div className={styles.options}>
            {whatsappServiceOptions.map((option) => (
              <label key={option} className={styles.option}>
                <input
                  type="radio"
                  name={`${ids}-service`}
                  value={option}
                  checked={service === option}
                  onChange={() => setService(option)}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className={styles.label} htmlFor={deadlineId}>
          When is it due? <small>Optional</small>
        </label>
        <input
          id={deadlineId}
          className={styles.field}
          type="text"
          autoComplete="off"
          placeholder="For example, 20 January"
          value={deadline}
          onChange={(event) => setDeadline(event.target.value)}
        />

        <div className={styles.preview} aria-live="polite">
          <span>You can edit this in WhatsApp</span>
          <p>
            Hello Clarity Point, I need help with UAE paperwork. The task is: <b>{service || BLANK}</b> and the
            deadline is: <b>{deadline.trim() || BLANK}</b>
          </p>
        </div>
      </div>

      <div className={shared.foot}>
        <button type="button" className={styles.cta} onClick={launch}>
          <ChatIcon size={21} />
          Chat on WhatsApp
        </button>
        <p className={shared.small}>
          Opens WhatsApp. Please do not send passports, ID numbers or passwords in your first message.
        </p>
      </div>
    </>
  );
}
