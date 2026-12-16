"use client";
import { useState } from "react";
import { Tabs, Segmented, Stepper, DayPicker, PriceList, FormStatus } from "@/components/kit";

const SLOTS = ["11:00", "12:30", "18:00", "19:30"] as const;
/** Stateful part of the kit catalog: booking widget built only from kit components. */
export function KitDemo() {
  const [guests, setGuests] = useState(2), [day, setDay] = useState(0), [slot, setSlot] = useState<(typeof SLOTS)[number]>("18:00"), [sent, setSent] = useState(false);
  return (
    <div className="grid grid-cols-1 gap-12 md:grid-cols-2 [&>*]:min-w-0">
      <Tabs label="Nhóm món" tabs={[
        { label: "Món chính", content: <PriceList items={[{ name: "Món chính A", note: "Mô tả ngắn thành phần", price: "120.000đ" }, { name: "Món chính B", price: "150.000đ" }]} /> },
        { label: "Đồ uống", content: <PriceList items={[{ name: "Trà", price: "35.000đ" }, { name: "Nước ép theo mùa", note: "Hỏi nhân viên", price: "Liên hệ" }]} /> },
      ]} />
      <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-6">
        <Stepper legend="Số khách" value={guests} onChange={setGuests} max={12} unit="khách" />
        <DayPicker legend="Ngày" value={day} onChange={(i) => setDay(i)} skipDow={1} />
        <Segmented legend="Giờ" options={SLOTS} value={slot} onChange={setSlot} disabled={["12:30"]} />
        <button className="min-h-11 w-full bg-[var(--cx-accent)] px-4 text-[15px] font-semibold text-white">Giữ chỗ</button>
        {sent && <FormStatus>Bản mẫu: {guests} khách, lượt {slot}. Chưa gửi đi đâu.</FormStatus>}
      </form>
    </div>
  );
}
