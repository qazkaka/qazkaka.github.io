import { HelpPage, type HelpSection } from "@/components/help-page";
import { metadataFor } from "@/lib/metadata";
import { ExtensionGuide } from "@/components/extension-guide";
import { extensionCopy } from "@/lib/extension";

export const metadata = metadataFor("en", "support.html");

const sections: HelpSection[] = [
  {
    id: "contact",
    title: "Contact",
    body: (
      <>
        <p>
          <a
            className="help-contact"
            href="mailto:qazappinfo@gmail.com?subject=Comfy%20Pocket%20support"
          >
            Email us
          </a>
        </p>
        <p className="help-note">
          When reporting a bug, please include your device model, iOS or Android
          version, app version, and how you connect to ComfyUI (same Wi-Fi, VPN,
          etc.).
        </p>
      </>
    ),
  },
  {
    id: "getting-started",
    title: "Getting started",
    body: (
      <>
        <ol>
          <li>
            Start ComfyUI on your PC and make it reachable from your phone. On
            the same Wi-Fi, start ComfyUI with <code>--listen 0.0.0.0</code> and
            allow its port (usually 8188) in your PC's firewall.
          </li>
          <li>
            In the app, add a server, enter <code>http://YOUR-PC-IP:8188</code>,
            and test the connection.
          </li>
          <li>
            Import a workflow JSON exported with ComfyUI's “Export (API)”, or
            add one from the samples.
          </li>
          <li>Open the workflow, fill in the fields, and tap Run.</li>
        </ol>
      </>
    ),
  },
  {
    id: "faq",
    title: "FAQ",
    body: (
      <>
        <h3>I can't connect</h3>
        <p>
          Make sure your phone and PC are on the same network. Guest Wi-Fi often
          blocks devices from talking to each other. On iPhone and iPad, allow
          Comfy Pocket in Settings → Privacy &amp; Security → Local Network.
        </p>
        <h3>I want to use it away from home</h3>
        <p>
          Use a VPN such as Tailscale, or an HTTPS reverse proxy. If you expose
          ComfyUI to the internet, always set up authentication. The app
          supports Bearer token authentication.
        </p>
        <p className="help-note">
          On iPhone and iPad, plain HTTP works only with IP addresses (including
          Tailscale IPs) and local names such as <code>.local</code>. For domain
          names, including Tailscale’s <code>…ts.net</code> names, use HTTPS
          (with Tailscale, <code>tailscale serve</code> provides HTTPS).
        </p>
        <h3>The app says the server is missing required nodes</h3>
        <p>
          The workflow uses custom nodes or models that aren't installed in the
          ComfyUI you're connected to. Install them in ComfyUI and run again.
        </p>
        <h3>Does the app generate images with AI?</h3>
        <p>
          No. All generation happens on the ComfyUI servers you add. Install the
          models and custom nodes you need in ComfyUI.
        </p>
        <h3>Is the app available in English?</h3>
        <p>
          Yes. The app is available in English and Japanese and follows your
          device language. Workflows, prompts and results work in any language.
        </p>
      </>
    ),
  },
  {
    id: "notifications",
    title: "Run notifications",
    body: (
      <>
        <p>
          ComfyUI can't send notifications to your phone, so the app checks on
          your runs itself. It asks for permission the first time you run a
          workflow. To change it later, use Settings → Run Notifications on
          iPhone and iPad, or Settings → Generation notifications on Android.
        </p>
        <h3>iPhone and iPad</h3>
        <p>
          While a run is in progress, a Live Activity shows its progress on the
          Lock Screen and in the Dynamic Island, and you get a notification when
          it ends. On iOS 26 and later, the app keeps checking until the run
          finishes even after you leave it (it stops under heavy load or if you
          swipe the app away). On earlier versions, checking stops about 30
          seconds after you leave the app and resumes when you open it again.
        </p>
        <h3>Android</h3>
        <p>
          While a run is in progress, a notification shows its progress, also on
          the lock screen, and you are told when a run finishes or fails while
          the app is in the background. When the run produced an image, the
          notification shows it. While this is on, the app keeps checking in the
          background until runs finish.
        </p>
        <p className="help-note">
          For servers with an app lock, notifications don't show workflow names,
          server names or images.
        </p>
      </>
    ),
  },
  {
    id: "extension",
    title: extensionCopy.en.supportTitle,
    body: <ExtensionGuide locale="en" />,
  },
];

export default function Page() {
  return (
    <HelpPage
      locale="en"
      file="support.html"
      lead="Questions about using the app and bug reports are welcome. Please check the FAQ below first."
      sections={sections}
    />
  );
}
