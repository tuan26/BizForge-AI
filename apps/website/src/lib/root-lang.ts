import { lang as rootLang } from "next/root-params";
/**
 * The URL language inside src/app/[lang]. Typed `string | undefined` by Next because /ja has its own root layout
 * (src/app/ja), but every caller here sits under [lang], where it is always set.
 */
export async function lang(): Promise<string> { return (await rootLang()) ?? "vi"; }
