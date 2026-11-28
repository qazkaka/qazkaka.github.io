import type { Locale } from "@/lib/content";
import { extensionCopy, extensionRepository } from "@/lib/extension";

export function ExtensionGuide({ locale }: { locale: Locale }) {
  const t = extensionCopy[locale];
  return (
    <>
      <p>{t.summary}</p>
      <p>{t.without}</p>
      <h3>{t.install}</h3>
      <p>{t.manager}</p>
      <pre>
        <code>{`cd custom_nodes\ngit clone ${extensionRepository}.git`}</code>
      </pre>
      <p>{t.restart}</p>
      <h3>{t.configure}</h3>
      <p>{t.app}</p>
      <h3>{t.deletion}</h3>
      <p>{t.deleteSetup}</p>
      <pre>
        <code>{'{ "allow_delete": true }'}</code>
      </pre>
      <p className="help-note">{t.access}</p>
      <p>
        <a href={extensionRepository}>{t.repository}</a>
      </p>
    </>
  );
}
