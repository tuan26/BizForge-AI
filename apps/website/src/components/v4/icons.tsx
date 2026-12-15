/** One stroke family (1.75, round) for every V4 icon. */
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.75, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
export const IconOpen = ({ className = "size-4" }) => <svg viewBox="0 0 24 24" className={className} {...base}><path d="M8 16 16 8M9 8h7v7" /></svg>;
export const IconDesktop = ({ className = "size-4" }) => <svg viewBox="0 0 24 24" className={className} {...base}><rect x="3" y="4.5" width="18" height="12" rx="1.5" /><path d="M9 20h6M12 16.5V20" /></svg>;
export const IconPhone = ({ className = "size-4" }) => <svg viewBox="0 0 24 24" className={className} {...base}><rect x="7" y="3" width="10" height="18" rx="2" /><path d="M11 17.5h2" /></svg>;
export const IconSearch = ({ className = "size-4" }) => <svg viewBox="0 0 24 24" className={className} {...base}><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></svg>;
export const IconChevron = ({ className = "size-4" }) => <svg viewBox="0 0 24 24" className={className} {...base}><path d="m7 10 5 5 5-5" /></svg>;
export const IconClose = ({ className = "size-4" }) => <svg viewBox="0 0 24 24" className={className} {...base}><path d="M6 6l12 12M18 6 6 18" /></svg>;
