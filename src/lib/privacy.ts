/**
 * Detects text that looks like an ID, passport or card number, or a password.
 * Used by the assistant and the enquiry form, in the browser and on the
 * server, so such details are never sent or stored.
 */
export function looksSensitive(text: string): boolean {
  return (
    // 7 or more digits, optionally separated by spaces or dashes
    /\d(?:[\s-]?\d){6,}/.test(text) ||
    // passport-style numbers: 1-2 letters followed by 6-9 digits
    /\b[a-z]{1,2}\d{6,9}\b/i.test(text) ||
    // "password is ...", "pin: ..."
    /(password|passcode|pin)\s*(is|:|=)/i.test(text)
  );
}
