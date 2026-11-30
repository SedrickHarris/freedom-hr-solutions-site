/**
 * Lead submission helper.
 *
 * Set NEXT_PUBLIC_CONTACT_ENDPOINT and NEXT_PUBLIC_ASSESSMENT_ENDPOINT to the
 * GoHighLevel inbound webhook URLs (one per workflow). NEXT_PUBLIC_LEAD_ENDPOINT
 * is a single-endpoint fallback for both forms. Submissions POST as JSON. With
 * no endpoint set, submissions resolve locally so the thank-you flow still works.
 *
 * Payload sent to the endpoint:
 * - formType: "contact" | "assessment"
 * - every form field by name (repeated fields such as the services checkbox
 *   group are joined into one comma-separated string)
 * - fullName: firstName and lastName combined
 * - consent: boolean (true when the consent checkbox was ticked)
 * - pageUrl: the page the form was submitted from
 */
export type LeadType = "contact" | "assessment";

// Next.js inlines NEXT_PUBLIC_* variables only when they are referenced by their
// full literal name, so each one is read explicitly here.
const endpoints: Record<LeadType, string | undefined> = {
  contact: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || process.env.NEXT_PUBLIC_LEAD_ENDPOINT,
  assessment: process.env.NEXT_PUBLIC_ASSESSMENT_ENDPOINT || process.env.NEXT_PUBLIC_LEAD_ENDPOINT,
};

export async function submitLead(type: LeadType, formData: FormData): Promise<void> {
  const fields: Record<string, string[]> = {};
  formData.forEach((value, key) => {
    if (typeof value !== "string") return;
    (fields[key] ??= []).push(value);
  });

  const payload: Record<string, string | boolean> = { formType: type };
  for (const [key, values] of Object.entries(fields)) {
    payload[key] = values.join(", ");
  }

  payload.fullName = [payload.firstName, payload.lastName]
    .filter((part): part is string => typeof part === "string" && part.trim() !== "")
    .join(" ")
    .trim();
  payload.consent = formData.has("consent");
  payload.pageUrl = typeof window !== "undefined" ? window.location.href : "";

  const endpoint = endpoints[type];
  if (!endpoint) {
    // No endpoint configured yet. Resolve so the UI can continue to /thank-you/.
    return;
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Lead submission failed with status ${response.status}`);
  }
}
