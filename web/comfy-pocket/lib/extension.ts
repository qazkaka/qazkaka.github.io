export const extensionRepository =
  "https://github.com/qazkaka/comfy-pocket-files";

export const extensionCopy = {
  ja: {
    title: "Comfy Pocket Files",
    label: "ComfyUIの拡張ノード（任意）",
    summary:
      "ComfyUIの input・output フォルダーにある画像・動画・音声を、サブフォルダーも含めてアプリから一覧できます。削除は初期設定で無効です。",
    guide: "インストールと設定",
    repository: "GitHubで見る",
    supportTitle: "拡張ノードでPCのファイルを管理",
    without:
      "標準の取得方法では、ComfyUIの履歴にある出力とLoadImageで選べる入力画像を表示できます。拡張ノードを使うと、サーバーのフォルダーを直接参照できます。",
    install: "ComfyUIにインストール",
    manager:
      "ComfyUI Managerで「Comfy Pocket Files」を検索してインストールします。手動で導入する場合は、ComfyUIのフォルダーで次のコマンドを実行します。",
    restart:
      "インストール後、ComfyUIを再起動してください。ワークフローへのノード追加や、追加のPythonパッケージは不要です。",
    configure: "アプリで取得方法を選ぶ",
    app: "対象サーバーの「ファイル管理」を開き、「取得方法」で「Comfy Pocket拡張ノード」を選びます。接続できると「検出しました」と表示されます。",
    deletion: "削除を許可する場合",
    deleteSetup:
      "拡張ノードのフォルダーにある config.example.json を config.json にコピーし、allow_delete を true に変更します。設定変更後の再起動は不要です。",
    access:
      "一覧表示と削除には、ComfyUIと同じアクセス制御が使われます。自宅のLANやVPNで利用してください。インターネットに公開する場合は、認証付きのHTTPSリバースプロキシを使ってください。",
  },
  en: {
    title: "Comfy Pocket Files",
    label: "Optional ComfyUI extension",
    summary:
      "Browse images, videos, and audio in your ComfyUI input and output folders, including subfolders, from the app. Deletion is disabled by default.",
    guide: "Installation and setup",
    repository: "View on GitHub",
    supportTitle: "Manage PC files with the extension",
    without:
      "The standard access method shows outputs from ComfyUI history and input images available to LoadImage. The extension lets you browse the server folders directly.",
    install: "Install in ComfyUI",
    manager:
      "Search for “Comfy Pocket Files” in ComfyUI Manager and install it. For a manual installation, run these commands from your ComfyUI folder.",
    restart:
      "Restart ComfyUI after installing. The extension requires no additional Python packages or changes to your workflow.",
    configure: "Choose the access method in the app",
    app: "Open File management for the server, then choose Comfy Pocket Extension Node under File Access. The app shows “Detected” when the extension is available.",
    deletion: "Enable deletion if needed",
    deleteSetup:
      "Copy config.example.json to config.json in the extension folder and set allow_delete to true. ComfyUI reads the setting without a restart.",
    access:
      "Listing and deletion use the same access control as ComfyUI. Use your local network or a VPN. For internet access, use an HTTPS reverse proxy with authentication.",
  },
} as const;
