"use client";

import { useState } from "react";
import {
  Camera,
  Check,
  FilePenLine,
  Glasses,
  Globe,
  Headphones,
  ImagePlus,
  Images,
  Scissors,
  Shirt,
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
    id: "bulk",
    label: "まとめて登録",
    tabNote: "写真を選んで、一度に追加",
    icon: ImagePlus,
    plan: "無料（登録は合計10件まで）",
    title: "写真を選んで、\nまとめて登録。",
    description:
      "持ち物の写真を選ぶと、1枚が1件に。あとは名前を入れるだけで、一度に登録できます。はじめてのコレクションづくりも、すいすい進みます。",
    image: "iphone-13-bulk-register.jpg",
    alt: "まとめて登録の画面。選んだ写真ごとに商品名とカテゴリを入力し、5件を一度に登録するところを表示。",
    location: "コレクション → ＋ → 写真からまとめて登録",
    detail: "同じ物の写真は、あとから1件にまとめられます。",
  },
] as const;

type ReleaseFeature = (typeof releaseFeatures)[number];

const destinations = [
  { id: "wishlist", label: "欲しい物", price: "予算・目安価格" },
  { id: "owned", label: "持っている物", price: "購入価格" },
] as const;

const items = [
  { id: "shoes", name: "スニーカー", icon: Shirt },
  { id: "camera", name: "カメラ", icon: Camera },
  { id: "headphones", name: "ヘッドホン", icon: Headphones },
  { id: "glasses", name: "眼鏡", icon: Glasses },
] as const;

const improvements = [
  {
    title: "情報を読み取る",
    icon: Sparkles,
    text: "参考リンクのページから、ブランドや型番を入力。Apple Intelligence対応の端末で使えます。",
  },
  {
    title: "途中から続ける",
    icon: FilePenLine,
    text: "書きかけの登録を「あとで続ける」で残し、＋から再開できます。",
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

function BulkDemo() {
  const [selected, setSelected] = useState<string[]>([]);
  function toggle(id: string) {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  }
  return (
    <div className={styles.demo}>
      <p className={styles.demoLabel}>
        写真を選ぶ <span>サンプル</span>
      </p>
      <div className={styles.demoButtons} role="group" aria-label="写真の選択">
        {items.map(({ id, name, icon: Icon }) => (
          <button
            type="button"
            key={id}
            aria-pressed={selected.includes(id)}
            onClick={() => toggle(id)}
          >
            <Icon size={15} aria-hidden="true" />
            {name}
          </button>
        ))}
      </div>
      <p className={styles.demoResult} role="status">
        <strong>{selected.length}件</strong>
        <span>
          {selected.length
            ? "選んだ写真を一度に登録できます。"
            : "登録したい写真を選んでみてください。"}
        </span>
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
          <span>{web ? "ページから読み取り" : "写真を選ぶだけ"}</span>
          <strong>{web ? "写真・名前・価格" : "5件をまとめて登録"}</strong>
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
            商品のページから登録できる「Webから登録」と、写真を選んで一度に追加できる「まとめて登録」が加わりました。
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
                {feature.id === "web" ? <WebDemo /> : <BulkDemo />}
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
            Webから登録・まとめて登録の手順は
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
