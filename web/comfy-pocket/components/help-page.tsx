import type { ReactNode } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { copy, sitePath, type HelpFile, type Locale } from "@/lib/content";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";

export type HelpSection = { id: string; title: string; body: ReactNode };

export function HelpPage({
  locale,
  file,
  lead,
  sections,
}: {
  locale: Locale;
  file: HelpFile;
  lead: string;
  sections: readonly HelpSection[];
}) {
  const t = copy[locale];
  const title = file === "support.html" ? t.support : t.privacy;
  const otherFile =
    file === "support.html" ? "PrivacyPolicy.html" : "support.html";
  const otherTitle = file === "support.html" ? t.privacy : t.support;
  const contents = locale === "ja" ? "このページの目次" : "On this page";

  return (
    <>
      <a href="#main" className="skip-link">
        {t.skip}
      </a>
      <SiteHeader locale={locale} helpFile={file} />
      <main id="main" className="container help-page">
        <div className="help-intro">
          <a className="text-link" href={sitePath(locale)}>
            <ArrowLeft size={16} aria-hidden="true" />
            Comfy Pocket
          </a>
          <h1>{title}</h1>
          <p>{lead}</p>
        </div>
        <div className="help-layout">
          <aside className="help-sidebar">
            <nav aria-label={contents}>
              <p>{contents}</p>
              <ul>
                {sections.map(({ id, title }) => (
                  <li key={id}>
                    <a href={`#${id}`}>{title}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <a className="text-link" href={`${sitePath(locale)}${otherFile}`}>
              {otherTitle}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </aside>
          <div className="help-sections">
            {sections.map(({ id, title, body }) => (
              <section className="help-section" aria-labelledby={id} key={id}>
                <h2 id={id}>{title}</h2>
                <div className="help-body">{body}</div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter locale={locale} current={file} />
    </>
  );
}
