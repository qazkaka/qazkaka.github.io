"use client";

import { useState } from "react";
import {
  Check,
  FilePenLine,
  Globe,
  History,
  Images,
  Scissors,
  ShoppingBag,
  Sparkles,
  X,
  ZoomIn,
} from "lucide-react";
import { Dialog } from "radix-ui";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { asset } from "@/lib/content";
import styles from "./release-showcase.module.css";

const releaseFeatures = [
  {
    id: "web",
    label: "Webから登録",
    tabNote: "見つけた商品を、その場で残す",
    icon: Globe,
    plan: "無料",
    title: "見つけたページから、\nそのまま登録。",
    description:
      "Safariなどの共有ボタンで「ものクログ」を選ぶと、商品名・価格・写真をページから読み取ります。写真を選んで保存すれば、欲しい物リストにもすぐ追加できます。",
    image: "iphone-12-web-register.jpg",
    alt: "Webページから登録の画面。ページから読み取った写真の候補、商品名、目安価格と、「アプリで続きを入力」のボタンを表示。",
    location: "Safariなど → 共有 → ものクログ",
    detail:
      "読み取れる内容はページによって変わります。読み取れない項目は手で入力できます。",
  },
  {
    id: "drafts",
    label: "途中から再開",
    tabNote: "書きかけを残して、あとで続ける",
    icon: FilePenLine,
    plan: "無料",
    title: "書きかけは、\nあとで続ける。",
    description:
      "登録の途中で手が止まったら「あとで続ける」。入力した内容と写真を残しておき、時間のあるときに続きから始められます。",
    image: "iphone-13-drafts.jpg",
    alt: "途中のものの画面。登録の途中で残した4件を、写真・商品名・保存した日時とともに一覧で表示。",
    location: "コレクション → ＋ → 途中から始める",
    detail:
      "途中の内容はその端末だけに残り、iCloud同期やアプリのバックアップには含まれません。",
  },
] as const;

type ReleaseFeature = (typeof releaseFeatures)[number];

const destinations = [
  { id: "wishlist", label: "欲しい物", price: "予算・目安価格" },
  { id: "owned", label: "持っている物", price: "購入価格" },
] as const;

const choices = [
  {
    id: "keep",
    label: "あとで続ける",
    result: "残す",
    text: "入力した内容を残し、＋から再開できます。",
  },
  {
    id: "discard",
    label: "破棄する",
    result: "消す",
    text: "入力した内容を消して、画面を閉じます。",
  },
  {
    id: "back",
    label: "入力に戻る",
    result: "続ける",
    text: "そのまま入力を続けます。",
  },
] as const;

const improvements = [
  {
    title: "情報を読み取る",
    icon: Sparkles,
    text: "参考リンクのページから、ブランドや型番を入力。Apple Intelligence対応の端末で使えます。",
  },
  {
    title: "背景を切り抜く",
    icon: Scissors,
    text: "写真から商品だけを切り抜いて、白い背景に。処理は端末の中で行います（Pro）。",
  },
  {
    title: "共有写真を選ぶ",
    icon: Images,
    text: "買ったもの・使ったもの・使用ログに分けて、載せる写真を選べます。",
  },
  {
    title: "使用ログに写真",
    icon: History,
    text: "使用ログの詳細に商品の写真が並び、使った物がひと目でわかります。",
  },
] as const;

function WebDemo() {
  const [destination, setDestination] = useState<(typeof destinations)[number]>(
    destinations[0],
  );
  return (
    <div className={styles.demo}>
      <p className={styles.demoLabel}>
        登録先を選ぶ <span>サンプル</span>
      </p>
      <div className={styles.demoButtons} role="group" aria-label="登録先">
        {destinations.map((option) => (
          <button
            type="button"
            key={option.id}
            aria-pressed={destination.id === option.id}
            onClick={() => setDestination(option)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <p className={styles.demoResult} role="status">
        <strong>¥12,800</strong>
        <span>ページの価格を「{destination.price}」に入れます。</span>
      </p>
    </div>
  );
}

function DraftDemo() {
  const [choice, setChoice] = useState<(typeof choices)[number]>(choices[0]);
  return (
    <div className={styles.demo}>
      <p className={styles.demoLabel}>
        登録をやめるとき <span>サンプル</span>
      </p>
      <div
        className={styles.demoButtons}
        role="group"
        aria-label="登録をやめるときの選択"
      >
        {choices.map((option) => (
          <button
            type="button"
            key={option.id}
            aria-pressed={choice.id === option.id}
            onClick={() => setChoice(option)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <p className={styles.demoResult} role="status">
        <strong>{choice.result}</strong>
        <span>{choice.text}</span>
      </p>
    </div>
  );
}

function FeatureVisual({ feature }: { feature: ReleaseFeature }) {
  const web = feature.id === "web";
  const src = asset(`screens/${feature.image}`);
  return (
    <figure className={styles.visual} data-feature={feature.id}>
      <div className={styles.phone}>
        <img
          src={src}
          alt={feature.alt}
          width="640"
          height="1390"
          loading="lazy"
        />
      </div>
      <div className={styles.annotation}>
        {web ? (
          <ShoppingBag size={19} aria-hidden="true" />
        ) : (
          <Check size={19} aria-hidden="true" />
        )}
        <div>
          <span>{web ? "ページから読み取り" : "途中のもの"}</span>
          <strong>{web ? "写真・名前・価格" : "4件を続きから"}</strong>
        </div>
      </div>
      <figcaption className={styles.caption}>
        <span>アプリの画面 · サンプルデータ</span>
        <Dialog.Root>
          <Dialog.Trigger asChild>
            <button
              type="button"
              className={styles.zoom}
              aria-label={`${feature.label}の画面を拡大`}
            >
              <ZoomIn size={18} aria-hidden="true" /> 拡大
            </button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className={styles.overlay} />
            <Dialog.Content
              className={styles.dialog}
              aria-describedby={undefined}
            >
              <div className={styles.dialogBar}>
                <Dialog.Title>{feature.label}</Dialog.Title>
                <Dialog.Close asChild>
                  <button
                    type="button"
                    className={styles.dialogClose}
                    aria-label="拡大画像を閉じる"
                  >
                    <X size={22} aria-hidden="true" />
                  </button>
                </Dialog.Close>
              </div>
              <img src={src} alt={feature.alt} width="640" height="1390" />
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </figcaption>
    </figure>
  );
}

export function ReleaseShowcase() {
  return (
    <section id="new" className={styles.section} aria-labelledby="new-title">
      <div className="shell">
        <div className={styles.intro}>
          <div>
            <p className={styles.version}>バージョン 1.8</p>
            <h2 id="new-title" className="heading">
              見つけたら、
              <br />
              すぐ残せる。
            </h2>
          </div>
          <p className={styles.lead}>
            商品のページから登録できる「Webから登録」と、書きかけを残しておける「途中から再開」が加わりました。
          </p>
        </div>
        <Tabs defaultValue="web" className={styles.showcase}>
          <TabsList
            className={styles.tabs}
            aria-label="バージョン1.8で追加された機能"
          >
            {releaseFeatures.map(({ id, label, icon: Icon, tabNote }) => (
              <TabsTrigger value={id} key={id} className={styles.tab}>
                <span className={styles.tabIcon}>
                  <Icon size={21} aria-hidden="true" />
                </span>
                <span className={styles.tabCopy}>
                  <strong>{label}</strong>
                  <span>{tabNote}</span>
                </span>
              </TabsTrigger>
            ))}
          </TabsList>
          {releaseFeatures.map((feature) => (
            <TabsContent
              value={feature.id}
              key={feature.id}
              className={styles.feature}
            >
              <div className={styles.copy}>
                <p className={styles.plan}>{feature.plan}</p>
                <h3 className="heading">{feature.title}</h3>
                <p className={styles.description}>{feature.description}</p>
                {feature.id === "web" ? <WebDemo /> : <DraftDemo />}
                <p className={styles.location}>
                  {feature.location}
                  <br />
                  {feature.detail}
                </p>
                <a
                  className={styles.help}
                  href="/monoklog/support.html#faq-new"
                >
                  1.8の使い方を見る
                </a>
              </div>
              <FeatureVisual feature={feature} />
            </TabsContent>
          ))}
        </Tabs>
        <noscript>
          <p className={styles.fallback}>
            Webから登録・途中から再開の手順は
            <a href="/monoklog/support.html#faq-new">1.8のサポート</a>
            で確認できます。
          </p>
        </noscript>
        <div className={styles.more}>
          <h3>そのほかの1.8の改善</h3>
          <ul>
            {improvements.map(({ title, text, icon: Icon }) => (
              <li key={title}>
                <Icon size={23} aria-hidden="true" />
                <h4>{title}</h4>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
