import type { Metadata } from "next";
import { HomeV6 } from "@/components/v6/site/HomeV6";

// V6.1 comparison: the homepage with the previous dark consultation section. /vi/v6 now uses the light one.
export const metadata: Metadata = { title: "V6.1 so sánh: phần Tư vấn nền tối", robots: { index: false, follow: false } };
export default function Page() { return <HomeV6 l="vi" consultTone="dark" />; }
