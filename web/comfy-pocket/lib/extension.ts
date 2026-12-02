export const extensionRepository =
  "https://github.com/qazkaka/comfy-pocket-files";
export const extensionZip = `${extensionRepository}/archive/refs/heads/main.zip`;

export const extensionCopy = {
  ja: {
    title: "Comfy Pocket Files",
    label: "PCに入れるComfyUI拡張ノード（任意）",
    summary:
      "ComfyUIの履歴にないファイルも、保存先のフォルダーから直接見られます。input・outputのサブフォルダーを含め、画像・動画・音声を更新日時が新しい順に表示します。",
    guide: "インストールと設定",
    repository: "GitHubで見る",
    learnMore: "拡張ノードでできること",
    supportTitle: "拡張ノードでPCのファイルを管理",
    comparison: "標準の取得方法との違い",
    standard: "ComfyUI標準",
    standardDetail:
      "PCへの追加インストールは不要です。ComfyUIの履歴にある出力と、LoadImageで選べる入力画像を表示します。PC上のファイルは削除できません。",
    extension: "Comfy Pocket拡張ノード",
    extensionDetail:
      "PCに保存されている対象ファイルを、履歴に関係なくフォルダーから直接取得します。PC側とアプリ側の両方で許可すれば、アプリから元ファイルを削除できます。",
    install: "ComfyUIが動くPCにインストール",
    manual: "PC上のComfyUIフォルダーで、次のコマンドを実行します。",
    zip: "Gitを使わない場合はZIPを解凍し、フォルダーをComfyUIの custom_nodes に入れてください。",
    zipLink: "GitHubからZIPをダウンロード",
    restart:
      "インストール後にComfyUIを再起動します。追加のPythonパッケージは不要で、ワークフローに追加するノードもありません。",
    configure: "アプリで取得方法を選ぶ",
    app: "対象サーバーを開き、右上の「…」→「ファイル管理」→「取得方法」で「Comfy Pocket拡張ノード」を選びます。「検出しました」と表示されたら、「出力」や「入力画像」の一覧を必要に応じてオンにします。",
    troubleshooting: "拡張ノードが検出されないとき",
    fallback:
      "対象サーバーの custom_nodes に拡張フォルダーがあり、その直下に __init__.py があることを確認してから、ComfyUIを再起動してください。拡張ノードが見つからない場合、アプリはComfyUI標準の取得方法で一覧を表示します。",
    deletion: "PCのファイルを削除する場合",
    deleteSetup:
      "削除は初期設定で無効です。必要な場合は、拡張ノードのフォルダー内で config.example.json を config.json にコピーし、次のように設定します。設定変更後のComfyUIの再起動は不要です。",
    deleteApp:
      "アプリの「ファイル管理」で「PCのファイルも削除」をオンにします。拡張ノード1.2以降では、通常はPCの input または output 内の .trash に移動します。既定の保持期間は7日です。整理される前ならPCで元の場所に戻せます。古い拡張ノードや trash_days が 0 の設定では即時削除されます。",
    access:
      "ComfyUIに接続できる人はファイルを一覧でき、PC側で削除を許可すると削除もできます。自宅のLANやVPNで利用し、インターネットに公開する場合は認証付きのHTTPSリバースプロキシを使ってください。",
  },
  en: {
    title: "Comfy Pocket Files",
    label: "Optional extension for your ComfyUI server",
    summary:
      "Browse saved files even when they no longer appear in ComfyUI history. The extension lists images, videos, and audio in the input and output folders and their subfolders, newest modified first.",
    guide: "Installation and setup",
    repository: "View on GitHub",
    learnMore: "What the extension adds",
    supportTitle: "Manage PC files with the extension",
    comparison: "Standard access and the extension",
    standard: "Standard ComfyUI",
    standardDetail:
      "No additional installation is needed. The app shows outputs from ComfyUI history and input images available to LoadImage. It cannot delete files from your PC.",
    extension: "Comfy Pocket Extension Node",
    extensionDetail:
      "The app reads supported files directly from the server folders, independently of ComfyUI history. To delete an original file from the app, enable deletion on both the PC and the app.",
    install: "Install on the PC running ComfyUI",
    manual: "Run these commands from the ComfyUI folder on your PC.",
    zip: "If you prefer a ZIP, extract it and place the extracted folder in ComfyUI’s custom_nodes folder.",
    zipLink: "Download the ZIP from GitHub",
    restart:
      "Restart ComfyUI after installing. No additional Python packages or workflow nodes are needed.",
    configure: "Choose the access method in the app",
    app: "Open the server, tap the ellipsis menu, then choose File Management. Under File Access, select Comfy Pocket Extension Node. When the app shows “Detected,” enable the Output or Input image lists as needed.",
    troubleshooting: "If the extension is not detected",
    fallback:
      "Check that the extension folder is inside custom_nodes on the server you added and that __init__.py is directly inside the extension folder. Restart ComfyUI. When the extension is missing, the app displays the list using standard ComfyUI access.",
    deletion: "Enable deletion if needed",
    deleteSetup:
      "Deletion is disabled by default. To enable it, copy config.example.json to config.json in the extension folder and use this setting. ComfyUI reads the change without a restart.",
    deleteApp:
      "Turn on Also Delete Files on PC in the app’s File Management settings. With extension 1.2 or later, files normally move to .trash inside input or output on the PC. The default retention period is seven days. Move the file back on the PC before the trash is cleaned up. Earlier extensions and trash_days set to 0 delete files immediately.",
    access:
      "Anyone who can reach ComfyUI can list files and, if deletion is enabled on the PC, delete them. Use your local network or a VPN. For internet access, use an HTTPS reverse proxy with authentication.",
  },
} as const;
