"use client";
import { useEffect, useState } from "react";
import { ContactFormV2 } from "@/components/v2/ContactFormV2";
import { IconClose } from "./icons";
import { INTEREST_EVENT } from "./interest";

/** Contact form that remembers which sample the visitor asked about ("Đăng ký thiết kế tương tự"). */
export function ContactV4({ initial = "" }: { initial?: string }) {
  const [interest, setInterest] = useState(initial);
  useEffect(() => {
    const on = (e: Event) => setInterest((e as CustomEvent<string>).detail);
    addEventListener(INTEREST_EVENT, on); return () => removeEventListener(INTEREST_EVENT, on);
  }, []);
  return (
    <div>
      {interest && (
        <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#FFF1EB] py-1.5 pl-4 pr-1.5 text-[14px] text-[#0E0E0C]">
          Bạn quan tâm: <b className="font-medium">{interest}</b>
          <button type="button" onClick={() => setInterest("")} aria-label="Bỏ chọn mẫu" className="grid size-7 place-items-center rounded-full hover:bg-white"><IconClose /></button>
        </p>
      )}
      <ContactFormV2 key={interest} tone="ink" need={interest || "Nhận bản thiết kế đề xuất"} button="Gửi yêu cầu" />
    </div>
  );
}
