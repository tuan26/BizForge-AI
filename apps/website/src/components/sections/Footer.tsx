import type { Dictionary } from "@/lib/i18n";
import { site } from "@/config/site";
import { Logo } from "@/components/ui/Logo";

export function Footer({ dict }: { dict: Dictionary }) {
  const f = dict.footer;
  const { contact, legal } = site;
  const contactItems = [contact.zalo && `Zalo: ${contact.zalo}`, contact.phone, contact.email].filter(Boolean);
  const hasLegal = legal.entityName || legal.taxCode || legal.address;
  return (
    <footer className="border-t border-bone/10">
      <div className="mx-auto grid max-w-[1360px] gap-10 px-5 py-16 md:grid-cols-12 md:px-10">
        <div className="md:col-span-6">
          <Logo />
          <p className="display mt-6 text-3xl text-bone md:text-4xl">{f.tagline}</p>
          <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-ember">{site.slogan.intl}</p>
        </div>
        <div className="text-sm text-bone/70 md:col-span-6 md:text-right">
          {contactItems.length ? contactItems.map((c) => <p key={String(c)}>{c}</p>) : null}
          {hasLegal ? (
            <>
              {legal.entityName && <p>{legal.entityName}</p>}
              {legal.taxCode && <p>MST: {legal.taxCode}</p>}
              {legal.address && <p>{legal.address}</p>}
            </>
          ) : null}
          {!contactItems.length || !hasLegal ? <p className="text-ash">{f.updating}</p> : null}
          <p className="mt-6 text-ash">© {site.brand}. {f.rights}</p>
        </div>
      </div>
    </footer>
  );
}
