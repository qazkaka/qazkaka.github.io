import { ArrowUpRight } from "lucide-react";
import {
  asset,
  copy,
  sitePath,
  type HelpFile,
  type Locale,
} from "@/lib/content";

export function SiteFooter({
  locale,
  current,
}: {
  locale: Locale;
  current?: HelpFile;
}) {
  const t = copy[locale];
  return (
    <footer className="container site-footer">
      <div className="footer-top">
        <a href={sitePath(locale)} className="brand">
          <img src={asset("icon-512.png")} width="28" height="28" alt="" />
          <span>Comfy Pocket</span>
        </a>
        <nav aria-label={locale === "ja" ? "フッター" : "Footer"}>
          <a
            href={`${sitePath(locale)}support.html`}
            aria-current={current === "support.html" ? "page" : undefined}
          >
            {t.support}
          </a>
          <a
            href={`${sitePath(locale)}PrivacyPolicy.html`}
            aria-current={current === "PrivacyPolicy.html" ? "page" : undefined}
          >
            {t.privacy}
          </a>
          <a href="/">
            {t.allApps}
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </nav>
      </div>
      <div className="footer-bottom">
        <p>{t.unofficial}</p>
        <span>© {new Date().getFullYear()} qazkaka</span>
      </div>
    </footer>
  );
}
