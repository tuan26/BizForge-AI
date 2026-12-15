/** "Đăng ký thiết kế tương tự": cards announce the chosen sample; the contact form listens and pre-fills. */
export const INTEREST_EVENT = "bf:interest";
export function registerInterest(sample: string) {
  window.dispatchEvent(new CustomEvent(INTEREST_EVENT, { detail: sample }));
  document.getElementById("lien-he")?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}
