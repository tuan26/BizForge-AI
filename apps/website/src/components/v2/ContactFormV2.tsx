"use client";

import { useActionState } from "react";
import { submitContact, type ContactState } from "@/app/actions/contact";

const field =
  "mt-1.5 w-full rounded-[var(--radius-control)] border border-line-strong bg-paper px-3.5 py-3 text-[15px] text-ink placeholder:text-muted/80 transition-[border-color,box-shadow] duration-150 focus:border-accent-ink focus:outline-none focus:ring-4 focus:ring-accent/15 aria-[invalid=true]:border-red-600";

/** Short form: 3 fields + consent. Reuses the V1 Server Action unchanged. */
export function ContactFormV2({ button = "Nhận thiết kế mẫu", tone = "ink", need = "Nhận bản thiết kế đề xuất" }: { button?: string; tone?: "ink" | "accent"; need?: string }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(submitContact, { status: "idle" });
  const e = state.errors ?? {};
  if (state.status === "ok") return <p role="status" className="rounded-xl bg-paper-2 p-6 text-lg">Đã nhận. BizForge sẽ liên hệ lại với bạn trong giờ làm việc.</p>;
  return (
    <form action={action} noValidate className="grid gap-4 sm:grid-cols-2" data-testid="contact-form">
      <div className="hidden" aria-hidden><label>Website<input name="company_website" tabIndex={-1} autoComplete="off" /></label></div>
      <label className="text-sm font-medium text-ink-2">Tên của bạn hoặc thương hiệu
        <input name="name" autoComplete="name" aria-invalid={!!e.name} className={field} />
        {e.name && <span className="mt-1 block text-[13px] text-red-700">Nhập tên để chúng tôi biết gọi bạn là gì.</span>}
      </label>
      <label className="text-sm font-medium text-ink-2">Zalo, số điện thoại hoặc email
        <input name="channel" aria-invalid={!!e.channel} className={field} />
        {e.channel && <span className="mt-1 block text-[13px] text-red-700">Cần một cách liên hệ để gửi bản mẫu.</span>}
      </label>
      <label className="text-sm font-medium text-ink-2 sm:col-span-2">Website hoặc fanpage hiện tại <span className="font-normal text-muted">(nếu có)</span>
        <input name="link" inputMode="url" placeholder="facebook.com/… hoặc tenmien.vn" className={field} />
      </label>
      <input type="hidden" name="need" value={need} />
      <label className="flex items-start gap-3 text-sm text-ink-2 sm:col-span-2">
        <input name="consent" type="checkbox" className="mt-0.5 size-4 accent-[var(--color-accent-ink)]" aria-invalid={!!e.consent} />
        <span>Tôi đồng ý để BizForge liên hệ về yêu cầu này.{e.consent && <span className="block text-[13px] text-red-700">Cần đồng ý để chúng tôi được liên hệ.</span>}</span>
      </label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button disabled={pending} className={`rounded-full px-6 py-3.5 text-[15px] font-medium text-white transition-colors disabled:opacity-60 ${tone === "accent" ? "bg-accent-ink hover:bg-accent-deep" : "bg-ink hover:bg-ink-2"}`}>
          {pending ? "Đang gửi…" : button}
        </button>
        <p aria-live="polite" className="text-sm text-muted">
          {state.status === "not-configured" && "Form đang được kết nối. Đây là bản xem trước nên chưa gửi được."}
          {state.status === "error" && "Chưa gửi được. Thử lại sau ít phút."}
        </p>
      </div>
    </form>
  );
}
