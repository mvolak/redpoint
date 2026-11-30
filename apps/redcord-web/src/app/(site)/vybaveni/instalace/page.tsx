import type { Metadata } from "next";
import { Section } from "@redcord/ui";
import { Media } from "@/components/Media";
import { PageIntro, ReviewOnly, SourceBadge } from "@/components/blocks";
import { installationCopy as c } from "@/content/copy";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Instalace vybavení",
  description: "Instalace a zaškolení k vybavení Redcord pro kliniky, trenéry i jednotlivce.",
  alternates: { canonical: "/vybaveni/instalace/" },
};

export default function InstallationPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ href: "/vybaveni/", label: "Vybavení" }, { label: "Instalace" }]}
        title="Instalace vybavení"
        intro="Veškeré vybavení, které dodáváme, na přání klienta také instalujeme. Zaškolení v bezpečném používání probíhá vždy s montáží nového vybavení."
      />
      <Section labelledBy="process-title">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 id="process-title" className="text-section font-bold">
              {c.title}
            </h2>
            <ul className="mt-6 space-y-3 text-lg">
              {c.requirements.map((r) => (
                <li key={r} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-brand" />
                  {r}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-muted">{c.heights}</p>
            <p className="mt-6 text-muted">
              Konkrétní řešení vždy posoudíme na místě a podle dokumentace výrobce. Zaškolení v bezpečném používání je součástí každé
              montáže.
            </p>
            <div className="mt-6">
              <SourceBadge source={c.source} />
            </div>
            <div className="mt-6">
              <ReviewOnly>
                Požadavky na strop a výšky jsou podle výrobce (redcord.com). Postup montáže AHAMA a příklady instalací dodá vlastník.
              </ReviewOnly>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-card">
              <Media slot="install-clinic" sizes="(min-width: 1024px) 25vw, 50vw" />
            </div>
            <div className="mt-12 overflow-hidden rounded-card">
              <Media slot="install-studio" sizes="(min-width: 1024px) 25vw, 50vw" />
            </div>
          </div>
        </div>
      </Section>
      <Section tone="muted" labelledBy="install-form" id="poptavka">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 id="install-form" className="text-section font-bold">
              Konzultace instalace
            </h2>
            <p className="mt-4 text-lg text-muted">Popište prostor a zamýšlené použití. Ozve se obchodní oddělení.</p>
          </div>
          <div className="rounded-card bg-white p-6 md:p-8">
            <EnquiryForm defaultDepartment="obchod" defaultReference="Instalace" idPrefix="instalace" />
          </div>
        </div>
      </Section>
    </>
  );
}
