import { HelpPage, type HelpSection } from "@/components/help-page";
import { metadataFor } from "@/lib/metadata";

export const metadata = metadataFor("ja", "PrivacyPolicy.html");

const sections: HelpSection[] = [
  {
    id: "collection",
    title: "収集する情報",
    body: (
      <>
        <p>
          Comfy
          Pocket（以下「本アプリ」）の開発者は、利用者の個人情報や利用状況のデータを収集しません。本アプリには、アカウント登録、広告、解析ツール、トラッキングはありません。
        </p>
      </>
    ),
  },
  {
    id: "servers",
    title: "利用者が登録したサーバーへの送信",
    body: (
      <>
        <p>
          本アプリは、利用者が登録したComfyUIのサーバーに、次の情報を直接送信します。開発者のサーバーを経由することはありません。
        </p>
        <ul>
          <li>ワークフロー、プロンプト、数値などの入力内容</li>
          <li>利用者が選んだ画像</li>
          <li>利用者が設定した認証トークン（設定した場合のみ）</li>
        </ul>
        <p>
          送信した情報の扱いは、そのサーバーの管理者（通常は利用者自身）の管理に従います。
        </p>
      </>
    ),
  },
  {
    id: "storage",
    title: "端末内に保存する情報",
    body: (
      <>
        <p>
          サーバーの接続先、ワークフロー、入力の下書き、実行履歴、利用者が保存した生成物は、端末内にのみ保存します。認証トークンは、iPhone・iPadでは端末のキーチェーンに、AndroidではAndroidキーストアの鍵で暗号化して保存します。アプリ内ロックのパスワードは、元に戻せない形（ハッシュ）でのみ保存します。アプリを削除すると、これらの情報も削除されます。
        </p>
        <p>
          サーバーから取得した画像やファイルは、表示を速くするため、アプリを起動している間だけ端末内に一時的に保存します。この一時ファイルは、アプリを起動し直すと削除されます。
        </p>
      </>
    ),
  },
  {
    id: "permissions",
    title: "写真・ファイル・ローカルネットワーク",
    body: (
      <>
        <p>
          iPhone・iPadでは、写真ライブラリへのアクセスは、利用者が生成物を保存するときの「追加」のみに使います。ローカルネットワークへのアクセスは、同じネットワーク上のComfyUIに接続するために使います。Androidでは、利用者が選んだ写真・ファイルだけを読み込み、生成物は利用者が保存を選んだときに端末の「Comfy
          Pocket」フォルダー（写真・動画・音楽）に保存します。
        </p>
      </>
    ),
  },
  {
    id: "notifications",
    title: "通知",
    body: (
      <>
        <p>
          実行の進み具合や完了の通知（iPhoneのライブアクティビティを含む）は、アプリが端末内で作成します。プッシュ通知のサービスなど、外部のサーバーは使いません。Androidでは、実行中の確認を続けるためにフォアグラウンドサービスを使い、その間は通知を表示します。通知はアプリの設定でいつでもオフにできます。
        </p>
      </>
    ),
  },
  {
    id: "third-parties",
    title: "第三者への提供",
    body: (
      <>
        <p>開発者は情報を収集しないため、第三者に提供することもありません。</p>
      </>
    ),
  },
  {
    id: "contact",
    title: "お問い合わせ",
    body: (
      <>
        <p>
          <a href="mailto:qazappinfo@gmail.com?subject=Comfy%20Pocket%20%E3%81%AE%E3%81%8A%E5%95%8F%E3%81%84%E5%90%88%E3%82%8F%E3%81%9B">
            qazappinfo@gmail.com
          </a>
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "改定",
    body: (
      <>
        <p>本ポリシーを変更する場合は、このページで告知します。</p>
      </>
    ),
  },
];

export default function Page() {
  return (
    <HelpPage
      locale="ja"
      file="PrivacyPolicy.html"
      lead="Comfy Pocket（iPhone・iPad・Android） ・ 制定日：2026年11月26日 ・ 改定日：2026年11月27日"
      sections={sections}
    />
  );
}
