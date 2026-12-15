import { benefits } from "@/components/v2/content";

const icons = [
  "M8 2v3M16 2v3M3.5 9h17M5 4.5h14a1.5 1.5 0 0 1 1.5 1.5v13A1.5 1.5 0 0 1 19 20.5H5A1.5 1.5 0 0 1 3.5 19V6A1.5 1.5 0 0 1 5 4.5Z M8 14l2.5 2.5L16 11",
  "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z M20.5 20.5 16 16",
  "M8 2.5h8a1.5 1.5 0 0 1 1.5 1.5v16a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 20V4A1.5 1.5 0 0 1 8 2.5Z M11 18.5h2",
  "M4 20h4L19 9l-4-4L4 16v4Z M13.5 6.5l4 4",
  "M12 3a9 9 0 1 0 0 18c1.2 0 1.5-.8 1.5-1.6 0-1.2-1-1.4-1-2.4s.8-1.5 2-1.5h2A3.5 3.5 0 0 0 21 12a9 9 0 0 0-9-9Z M7.5 11.5h.01M10 7.5h.01M15 7.5h.01",
  "M12 2.5 4.5 5.5v6c0 4.5 3.2 8.3 7.5 10 4.3-1.7 7.5-5.5 7.5-10v-6L12 2.5Z M9 12l2 2 4-4",
];

/** What the owner gets. Copy is the approved V2/V3 wording; this is only a new layout. */
export function ServicesV4() {
  return (
    <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {benefits.map((b, i) => (
        <div key={b.t} className="border-t border-[#CFCEC7] pt-6">
          <svg viewBox="0 0 24 24" aria-hidden className="size-7 fill-none stroke-[#CF3E08] stroke-[1.6] [stroke-linecap:round] [stroke-linejoin:round]"><path d={icons[i % icons.length]} /></svg>
          <h3 className="mt-5 text-[21px] font-semibold leading-snug tracking-[-0.02em]">{b.t}</h3>
          <p className="mt-2 max-w-[34ch] text-[15px] leading-relaxed text-[#3A3A36]">{b.d}</p>
        </div>
      ))}
    </div>
  );
}
