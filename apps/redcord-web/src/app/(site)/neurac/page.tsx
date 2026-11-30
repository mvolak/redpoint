import type { Metadata } from "next";
import { referenceClinic } from "@redcord/content";
import { ArrowLink, Card, ExternalMark, Section, SectionHeading } from "@redcord/ui";
import { PageIntro, SourceBadge } from "@/components/blocks";
import { neuracCopy as c } from "@/content/copy";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Metoda Neurac",
  description: "Jak souvisí vybavení Redcord a terapeutický přístup Neurac, kde se mu naučit a kde najít certifikované terapeuty.",
  alternates: { canonical: "/neurac/" },
};

export default function NeuracPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ label: "Neurac" }]}
        title="Metoda Neurac®"
        intro="Neurac® je terapeutický přístup, který pracuje s vybavením Redcord. Tato stránka vysvětluje, jak metoda funguje, v čem se liší od vybavení a kam pokračovat podle toho, kdo jste."
      />

      <Section labelledBy="what-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <h2 id="what-title" className="text-section font-bold">
            {c.what.title}
          </h2>
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            {c.what.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <SourceBadge source={c.source} />
          </div>
        </div>
        <h3 className="mt-16 text-2xl font-bold">{c.steps.title}</h3>
        <ol className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {c.steps.items.map((s, i) => (
            <li key={s.title}>
              <Card className="h-full">
                <p className="text-sm font-semibold text-brand">Krok {i + 1}</p>
                <p className="mt-2 text-xl font-bold">{s.title}</p>
                <p className="mt-2 text-muted">{s.text}</p>
              </Card>
            </li>
          ))}
        </ol>
      </Section>
      <Section tone="ink" labelledBy="rel-title">
        <div className="grid gap-12 lg:grid-cols-2">
          <SectionHeading id="rel-title" title="Vybavení a metoda" tone="dark" />
          <div className="grid gap-5 sm:grid-cols-2">
            <Card tone="ink">
              <p className="text-sm font-semibold uppercase tracking-wider text-white/60">Vybavení</p>
              <h3 className="mt-2 text-2xl font-bold">Redcord®</h3>
              <p className="mt-3 text-white/80">Závěsný systém využívaný ve fyzioterapii i v tréninku.</p>
            </Card>
            <Card tone="ink">
              <p className="text-sm font-semibold uppercase tracking-wider text-white/60">Metoda</p>
              <h3 className="mt-2 text-2xl font-bold">Neurac®</h3>
              <p className="mt-3 text-white/80">Terapeutický přístup, který se fyzioterapeuti a lékaři učí v kurzech Neurac 1–3.</p>
            </Card>
          </div>
        </div>
        <p className="mt-10 max-w-3xl text-lg text-white/80">{c.equipment}</p>
      </Section>

      <Section tone="muted" labelledBy="areas-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 id="areas-title" className="text-section font-bold">
              {c.areas.title}
            </h2>
            <h3 className="mt-10 text-xl font-bold">{c.research.title}</h3>
            <p className="mt-3 text-muted">{c.research.text}</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {c.areas.items.map((a) => (
              <li key={a} className="flex gap-3 rounded-card bg-white p-5 font-medium">
                <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" />
                {a}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section labelledBy="routes-title">
        <SectionHeading id="routes-title" title="Kam dál" />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <Card>
            <h3 className="text-xl font-bold">Jsem fyzioterapeut nebo lékař</h3>
            <p className="mt-2 text-muted">Naučte se metodu v certifikovaných kurzech.</p>
            <ArrowLink href="/vzdelavani/neurac/" className="mt-5">
              Kurzy Neurac
            </ArrowLink>
          </Card>
          <Card>
            <h3 className="text-xl font-bold">Hledám terapeuta</h3>
            <p className="mt-2 text-muted">Seznam certifikovaných terapeutů podle města.</p>
            <ArrowLink href="/neurac/kdo-jsou-certified-neurac-practitioners/" className="mt-5">
              Certified Neurac Practitioners
            </ArrowLink>
          </Card>
          <Card>
            <h3 className="text-xl font-bold">Hledám léčbu</h3>
            <p className="mt-2 text-muted">Pacienty přijímá referenční pracoviště {referenceClinic.name}.</p>
            <a href={referenceClinic.url} rel="noopener" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">
              {referenceClinic.name} <ExternalMark />
            </a>
            <ArrowLink href={site.external.clinicBooking.href} className="mt-2">
              {site.external.clinicBooking.label}
            </ArrowLink>
          </Card>
        </div>
      </Section>

      <Section tone="muted" labelledBy="certifikace-title" id="certifikace">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <h2 id="certifikace-title" className="text-section font-bold">
            {c.cnp.title}
          </h2>
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            {c.cnp.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <ArrowLink href="/vzdelavani/neurac/">Kurzy Neurac 1–3</ArrowLink>
          </div>
        </div>
      </Section>
    </>
  );
}
