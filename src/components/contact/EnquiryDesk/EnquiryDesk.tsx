"use client";

import Link from "next/link";
import { Suspense, useId, useRef } from "react";

import { AlertIcon } from "@/components/ui/icons";
import { routes } from "@/config/routes";
import { contactContent } from "@/content/contact";
import { HONEYPOT_FIELD } from "@/lib/enquiry/result";
import { MAX_LENGTH, isEmail } from "@/lib/enquiry/schema";
import { cx } from "@/lib/cx";

import { EnquiryPreview } from "../EnquiryPreview/EnquiryPreview";
import { EnquirySent } from "../EnquirySent/EnquirySent";
import { FormStep, stepTitleClass } from "../FormStep/FormStep";
import { ModeSwitch } from "../ModeSwitch/ModeSwitch";
import { ServiceChoice } from "../ServiceChoice/ServiceChoice";
import { TeamContacts } from "../TeamContacts/TeamContacts";
import { FieldError } from "../TextField/FieldError";
import { TextField } from "../TextField/TextField";
import styles from "./EnquiryDesk.module.css";
import { EnquiryPrefill } from "./EnquiryPrefill";
import { SubmitButton } from "./SubmitButton";
import { useEnquiryForm } from "./useEnquiryForm";

const copy = contactContent.form;

/**
 * The enquiry desk: a four-step form with a line that fills as each step is
 * ready, beside a live preview of the enquiry and the team's direct contacts.
 */
export function EnquiryDesk() {
  const formRef = useRef<HTMLFormElement>(null);
  const { values, errors, status, progress, update, prefill, submit } = useEnquiryForm(formRef);
  const id = useId();
  const field = (name: string) => `${id}-${name}`;

  const sending = status === "sending";
  const isQuote = values.mode === "quote";
  const steps = 1 + Number(progress.service) + Number(progress.about) + Number(progress.contact);
  const complete = steps === 4 && (progress.agree || status === "sent");
  const stepState = (done: boolean, failed: boolean) => (failed ? "error" : done ? "done" : undefined);
  const serviceLabel = copy.services.find((option) => option.id === values.service)?.label;

  return (
    <div className={styles.desk}>
      <Suspense fallback={null}>
        <EnquiryPrefill onPrefill={prefill} />
      </Suspense>

      {status === "sent" ? (
        <EnquirySent />
      ) : (
        <form
          ref={formRef}
          className={styles.form}
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            submit();
          }}
        >
          {/* Spam trap: hidden from people and assistive technology; bots fill it in */}
          <div className={styles.honeypot} aria-hidden="true">
            <label>
              Website
              <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
            </label>
          </div>
          <FormStep state="done">
            <fieldset className={styles.fieldset}>
              <legend className={stepTitleClass}>{copy.modeLegend}</legend>
              <ModeSwitch value={values.mode} labels={copy.modes} onChange={(mode) => update("mode", mode)} />
            </fieldset>
            <small className={styles.modeHint}>{copy.modeHint[values.mode]}</small>
          </FormStep>

          <FormStep state={stepState(progress.service, Boolean(errors.service))}>
            <fieldset className={styles.fieldset} aria-invalid={errors.service ? true : undefined}>
              <legend className={stepTitleClass}>{copy.serviceLegend}</legend>
              <ServiceChoice
                options={copy.services}
                value={values.service}
                onChange={(service) => update("service", service)}
                invalid={Boolean(errors.service)}
                describedBy={errors.service ? field("service-error") : undefined}
              />
            </fieldset>
            <FieldError id={field("service-error")} message={errors.service} />
          </FormStep>

          <FormStep state={stepState(progress.about, Boolean(errors.about))}>
            <TextField
              id={field("about")}
              name="about"
              label={copy.about.label}
              labelClassName={stepTitleClass}
              hint={copy.about.hint}
              value={values.about}
              onChange={(value) => update("about", value)}
              error={errors.about}
              maxLength={MAX_LENGTH.about}
              required
              multiline
            />
            {isQuote && values.service === "individual" && <p className={styles.tip}>{copy.documentTip}</p>}
          </FormStep>

          <FormStep state={stepState(progress.contact, Boolean(errors.name || errors.email))}>
            <div className={styles.pair}>
              <TextField
                id={field("name")}
                name="name"
                label={copy.name.label}
                hint=""
                value={values.name}
                onChange={(value) => update("name", value)}
                error={errors.name}
                valid={values.name.trim().length > 0}
                autoComplete="name"
                maxLength={MAX_LENGTH.name}
                required
              />
              <TextField
                id={field("email")}
                name="email"
                type="email"
                label={copy.email.label}
                hint={copy.email.hint}
                value={values.email}
                onChange={(value) => update("email", value)}
                error={errors.email}
                valid={isEmail(values.email)}
                autoComplete="email"
                maxLength={MAX_LENGTH.email}
                required
              />
            </div>
            <div className={cx(styles.pair, styles.optionalPair)}>
              <TextField
                id={field("phone")}
                name="phone"
                type="tel"
                label={copy.phone.label}
                optional={copy.optional}
                hint={copy.phone.hint}
                value={values.phone}
                onChange={(value) => update("phone", value)}
                valid={values.phone.replace(/\D/g, "").length > 6}
                autoComplete="tel"
                maxLength={MAX_LENGTH.phone}
              />
              <TextField
                id={field("time")}
                name="time"
                label={copy.time.label}
                optional={copy.optional}
                hint={copy.time.hint}
                value={values.time}
                onChange={(value) => update("time", value)}
                valid={values.time.trim().length > 0}
                maxLength={MAX_LENGTH.time}
              />
            </div>
          </FormStep>

          <FormStep state={stepState(progress.agree, Boolean(errors.agree))}>
            <div className={cx(styles.agree, errors.agree && styles.agreeInvalid)}>
              <input
                type="checkbox"
                id={field("agree")}
                name="agree"
                checked={values.agree}
                onChange={(event) => update("agree", event.target.checked)}
                aria-required
                aria-invalid={errors.agree ? true : undefined}
                aria-describedby={errors.agree ? field("agree-error") : undefined}
              />
              <label htmlFor={field("agree")}>
                {copy.agree.before}
                <Link href={routes.privacy}>{copy.agree.link}</Link>
              </label>
            </div>
            <FieldError id={field("agree-error")} message={errors.agree} />

            {status === "failed" && (
              <div className={styles.failed} role="alert">
                <AlertIcon />
                <span>{copy.failed}</span>
              </div>
            )}

            <div className={styles.actions}>
              <SubmitButton
                sending={sending}
                label={sending ? copy.submit.sending : isQuote ? copy.submit.quote : copy.submit.consult}
              />
            </div>
          </FormStep>
        </form>
      )}

      <aside className={styles.side}>
        <EnquiryPreview
          labels={contactContent.preview}
          request={copy.modes[values.mode]}
          service={progress.service ? serviceLabel : undefined}
          about={values.about.trim() || undefined}
          replyTo={(values.email || values.name).trim() || undefined}
          steps={steps}
          complete={complete}
        />
        <TeamContacts />
      </aside>
    </div>
  );
}
