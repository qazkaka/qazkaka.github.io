import type { Locale } from "@/lib/content";
import {
  extensionCopy,
  extensionRepository,
  extensionZip,
} from "@/lib/extension";

export function ExtensionGuide({ locale }: { locale: Locale }) {
  const t = extensionCopy[locale];
  return (
    <>
      <p>{t.summary}</p>
      <h3>{t.comparison}</h3>
      <dl className="extension-comparison">
        <div>
          <dt>{t.standard}</dt>
          <dd>{t.standardDetail}</dd>
        </div>
        <div>
          <dt>{t.extension}</dt>
          <dd>{t.extensionDetail}</dd>
        </div>
      </dl>
      <h3>{t.install}</h3>
      <p>{t.manual}</p>
      <pre>
        <code>{`cd custom_nodes\ngit clone ${extensionRepository}.git`}</code>
      </pre>
      <p>{t.zip}</p>
      <p>
        <a href={extensionZip}>{t.zipLink}</a>
      </p>
      <p>{t.restart}</p>
      <h3>{t.configure}</h3>
      <p>{t.app}</p>
      <h3>{t.troubleshooting}</h3>
      <p>{t.fallback}</p>
      <h3>{t.deletion}</h3>
      <p>{t.deleteSetup}</p>
      <pre>
        <code>{'{ "allow_delete": true }'}</code>
      </pre>
      <p>{t.deleteApp}</p>
      <p className="help-note">{t.access}</p>
      <p>
        <a href={extensionRepository}>{t.repository}</a>
      </p>
    </>
  );
}
