import { asset, type Locale } from "@/lib/content";

const preview = {
  ja: {
    title: "バージョン1.1 プレビュー",
    intro:
      "iPhone・iPhone Duo・iPad・Androidの1.1ビルドを、アプリ内のデモで撮影しました。",
    screens: [
      {
        device: "iPhone",
        file: "iphone-05-comparison",
        title: "生成結果を並べて比較",
        description:
          "シード、または1つの数値設定だけを変えて実行し、結果を並べて確認できます。",
        width: 553,
        height: 1200,
      },
      {
        device: "iPad",
        file: "ipad-02-server-status",
        title: "サーバーの状態を確認",
        description:
          "GPU・メインメモリと実行待ちを確認できます。出力先のディスク空き容量の表示にはComfy Pocket Files 1.2以降が必要です。",
        width: 1050,
        height: 1400,
      },
      {
        device: "iPhone Duo",
        file: "duo-01-server",
        title: "内側ディスプレイでサーバーを操作",
        description:
          "本体を開くと、広い画面で接続状況や履歴、サーバーの出力にアクセスできます。",
        width: 1400,
        height: 985,
      },
      {
        device: "Android",
        file: "android-06-result",
        title: "結果からもう一度実行",
        description:
          "同じ設定を使って結果画面から再実行できます。ランダムに設定したシードは新しい値になります。",
        width: 675,
        height: 1200,
      },
    ],
    notes:
      "画像にマスクを描いて編集範囲を指定したり、実行前に接続先にないノードやモデルを確認したりできます。サーバー上のPNGには、API形式の実行情報が埋め込まれていればワークフローとして取り込めるものもあります。",
  },
  en: {
    title: "Version 1.1 preview",
    intro:
      "Screens from the iPhone, iPhone Duo, iPad, and Android 1.1 builds, captured using the in-app demo.",
    screens: [
      {
        device: "iPhone",
        file: "iphone-05-comparison",
        title: "Compare results side by side",
        description:
          "Vary the seed or one numeric setting, then view the results together.",
        width: 553,
        height: 1200,
      },
      {
        device: "iPad",
        file: "ipad-02-server-status",
        title: "Check your server",
        description:
          "See GPU and system memory and the run queue. Disk space for the output folder requires Comfy Pocket Files 1.2 or later.",
        width: 1050,
        height: 1400,
      },
      {
        device: "iPhone Duo",
        file: "duo-01-server",
        title: "Manage your server on the inner display",
        description:
          "Unfold iPhone Duo to manage the connection, history, and server outputs on a wider display.",
        width: 1400,
        height: 985,
      },
      {
        device: "Android",
        file: "android-06-result",
        title: "Run again from a result",
        description:
          "Reuse the same settings directly from the result screen. Randomized seeds get new values.",
        width: 675,
        height: 1200,
      },
    ],
    notes:
      "Draw a mask to choose which part of an image to edit, and check for missing nodes or models before running. You can also import a workflow from a server PNG that contains API-format run data.",
  },
} as const;

export function UpdatePreview({ locale }: { locale: Locale }) {
  const t = preview[locale];
  return (
    <section
      id="version-1-1"
      className="container update-preview"
      aria-labelledby="update-preview-heading"
    >
      <h2 id="update-preview-heading">{t.title}</h2>
      <p className="section-lead">{t.intro}</p>
      <div className="update-preview-grid">
        {t.screens.map((screen) => (
          <figure key={screen.file}>
            <div className="update-preview-image">
              <img
                src={asset(`screens/${locale}/${screen.file}.webp`)}
                alt={`${screen.device} · ${screen.title}`}
                width={screen.width}
                height={screen.height}
                loading="lazy"
              />
            </div>
            <figcaption>
              <p>{screen.device}</p>
              <h3>{screen.title}</h3>
              <p>{screen.description}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="update-preview-notes">{t.notes}</p>
    </section>
  );
}
