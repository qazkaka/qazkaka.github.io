import { HelpPage, type HelpSection } from "@/components/help-page";
import { metadataFor } from "@/lib/metadata";

export const metadata = metadataFor("en", "PrivacyPolicy.html");

const sections: HelpSection[] = [
  {
    id: "collection",
    title: "Data we collect",
    body: (
      <>
        <p>
          The developer of Comfy Pocket (“the app”) does not collect any
          personal information or usage data. The app has no accounts, ads,
          analytics or tracking.
        </p>
      </>
    ),
  },
  {
    id: "servers",
    title: "Data sent to the servers you add",
    body: (
      <>
        <p>
          The app sends the following directly to the ComfyUI servers you add.
          Nothing passes through the developer's servers.
        </p>
        <ul>
          <li>Workflows, prompts, numbers and other inputs</li>
          <li>Images you choose</li>
          <li>Your authentication token (only if you set one)</li>
        </ul>
        <p>
          How that data is handled is up to the operator of each server, usually
          you.
        </p>
      </>
    ),
  },
  {
    id: "storage",
    title: "Data stored on your device",
    body: (
      <>
        <p>
          Server addresses, workflows, input drafts, run history and results you
          save stay on your device only. Authentication tokens are stored in the
          Keychain on iPhone and iPad, and encrypted with an Android Keystore
          key on Android. App lock passcodes are stored only in a form that
          can't be reversed (a hash). Deleting the app removes this data.
        </p>
        <p>
          To show them faster, images and files fetched from your servers are
          kept on the device temporarily while the app is running. These
          temporary files are deleted when the app starts again.
        </p>
      </>
    ),
  },
  {
    id: "permissions",
    title: "Photos, files and local network",
    body: (
      <>
        <p>
          On iPhone and iPad, Photo Library access is used only to add results
          when you save them, and Local Network access is used to connect to
          ComfyUI on your network. On Android, the app reads only the photos and
          files you choose, and saves results to the “Comfy Pocket” folders in
          Pictures, Movies or Music when you choose to save them.
        </p>
      </>
    ),
  },
  {
    id: "notifications",
    title: "Notifications",
    body: (
      <>
        <p>
          Progress and completion notifications, including Live Activities on
          iPhone, are created by the app on your device. No push notification
          service or other outside server is used. On Android, the app uses a
          foreground service to keep checking active runs and shows a
          notification while it does. You can turn notifications off in the
          app's settings at any time.
        </p>
      </>
    ),
  },
  {
    id: "third-parties",
    title: "Sharing with third parties",
    body: (
      <>
        <p>
          Because the developer collects no data, none is shared with third
          parties.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <>
        <p>
          <a href="mailto:qazappinfo@gmail.com?subject=Comfy%20Pocket">
            qazappinfo@gmail.com
          </a>
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes",
    body: (
      <>
        <p>If this policy changes, the update will be posted on this page.</p>
      </>
    ),
  },
];

export default function Page() {
  return (
    <HelpPage
      locale="en"
      file="PrivacyPolicy.html"
      lead="Comfy Pocket (iPhone, iPad and Android) · Effective: November 26, 2026 · Updated: November 27, 2026"
      sections={sections}
    />
  );
}
