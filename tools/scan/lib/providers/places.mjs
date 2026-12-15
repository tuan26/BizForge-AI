// Google Places (paid). OFF: the Founder has not approved billing. Interface kept so it can be dropped in later.
export const id = "places", cost = "paid", enabled = false;
export async function search() {
  throw new Error("Provider 'places' is disabled: needs Founder approval for Google Places billing and an API key stored as an environment secret (never in chat or git).");
}
