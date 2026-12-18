import "server-only";

import { siteConfig } from "@/config/site";
import { contactContent } from "@/content/contact";

import type { EnquiryValues } from "./schema";

/**
 * The email the team receives for each enquiry, as plain text and simple
 * HTML. Email clients ignore the site's stylesheets, so the HTML carries
 * only structure and leaves colours to the reader's mail app.
 */

const { form } = contactContent;

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => `&${{ "&": "amp", "<": "lt", ">": "gt", '"': "quot", "'": "#39" }[char]};`);

/** Header names cannot contain line breaks; strip any to stop header injection. */
const singleLine = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

const receivedAt = (date: Date) =>
  new Intl.DateTimeFormat("en-GB", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Asia/Dubai",
  }).format(date);

export function enquiryEmail(values: EnquiryValues, received: Date) {
  const request = form.modes[values.mode];
  const service = form.services.find((option) => option.id === values.service)?.label ?? values.service;

  const rows: Array<[string, string]> = [
    ["Request", request],
    ["Service", service],
    [form.name.label, values.name],
    [form.email.label, values.email],
    [form.phone.label, values.phone || "Not given"],
    [form.time.label, values.time || "Not given"],
    ["Received", `${receivedAt(received)} (Dubai time)`],
  ];

  const subject = singleLine(`${request}: ${service} from ${values.name}`);
  const footer = `Sent from the enquiry form on the ${siteConfig.name} website. Reply to this email to answer ${values.name} directly.`;

  const text = [
    `New enquiry for ${siteConfig.name}`,
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    `${form.about.label}`,
    values.about,
    "",
    "--",
    footer,
  ].join("\n");

  const html = `<!doctype html>
<html lang="en">
  <body style="font-family: Arial, Helvetica, sans-serif; font-size: 15px; line-height: 1.5;">
    <h1 style="font-size: 20px; margin: 0 0 16px;">New enquiry for ${escapeHtml(siteConfig.name)}</h1>
    <table role="presentation" cellpadding="6" cellspacing="0" style="border-collapse: collapse;">
      ${rows
        .map(
          ([label, value]) =>
            `<tr><th align="left" valign="top" style="padding-right: 16px;">${escapeHtml(label)}</th><td>${escapeHtml(value)}</td></tr>`,
        )
        .join("\n      ")}
    </table>
    <h2 style="font-size: 16px; margin: 24px 0 8px;">${escapeHtml(form.about.label)}</h2>
    <p style="white-space: pre-wrap; margin: 0;">${escapeHtml(values.about)}</p>
    <hr style="margin: 24px 0; border: 0; border-top: 1px solid;">
    <p style="font-size: 13px; margin: 0;">${escapeHtml(footer)}</p>
  </body>
</html>`;

  return { subject, text, html };
}
