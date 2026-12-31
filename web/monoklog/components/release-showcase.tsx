"use client";

import { useState } from "react";
import {
  Archive,
  BarChart3,
  Camera,
  Check,
  Glasses,
  Headphones,
  Layers,
  ListFilter,
  NotebookPen,
  Repeat,
  Shirt,
  ShoppingBag,
  X,
  ZoomIn,
} from "lucide-react";
import { Dialog } from "radix-ui";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { asset } from "@/lib/content";
import styles from "./release-showcase.module.css";

const releaseFeatures = [
  {
    id: "unused",
    label: "未使用品の管理",
    tabNote: "買ったままの持ち物を見直す",
    icon: Archive,
    plan: "統計はPro・分類の設定は無料",
    title: "買ったままのもの、\nこれからどうする？",
    description:
      "新品のまま使っていないものを、購入からの期間やカテゴリ、ブランド別に確認。保管したいものや、手放したいものを整理できます。",
    image: "iphone-10-unused.jpg",
    alt: "未使用品の管理の実機画面。眠っている物の点数、購入額、最初に使うまでの平均日数と、購入からの期間ごとの内訳を表示。",
    location: "統計 → 未使用品の管理",
    detail: "分類は、持ち物の編集画面や長押しで設定できます。",
  },
  {
    id: "bulk",
    label: "まとめて記録",
    tabNote: "今日使ったものを一度に残す",
    icon: NotebookPen,
    plan: "今日の記録は無料・過去の日付や候補はPro",
    title: "今日の持ち物を、\nひとつの記録に。",
    description:
      "タイムラインの「＋」から使ったものを選んで、写真やコメントを添えて保存。使用回数がそれぞれ増え、記録は1つの投稿にまとまります。",
    image: "iphone-11-bulk.jpg",
    alt: "まとめて記録の実機画面。よく使う物を4点選び、前回の組み合わせと昨日と同じの候補を表示。",
    location: "タイムライン → ＋ → まとめて記録",
    detail:
      "記録した直後なら取り消せます。選んだものを並べた画像でも共有できます。",
  },
] as const;

type ReleaseFeature = (typeof releaseFeatures)[number];

const categories = [
  {
    id: "sleeping",
    label: "眠っている物",
    count: 8,
    hint: "まだ使う予定のある新品。",
  },
  {
    id: "stored",
    label: "保管用",
    count: 2,
    hint: "使う予定はなく、手元に残しておくもの。",
  },
  {
    id: "release",
    label: "手放す候補",
    count: 2,
    hint: "売る・譲るなど、手放すか検討しているもの。",
  },
] as const;

const items = [
  { id: "shoes", name: "スニーカー", icon: Shirt },
  { id: "camera", name: "カメラ", icon: Camera },
  { id: "headphones", name: "ヘッドホン", icon: Headphones },
  { id: "glasses", name: "眼鏡", icon: Glasses },
] as const;

const improvements = [
  {
    title: "日数で振り返る",
    icon: Repeat,
    text: "毎日使うものは、使い始めてからの日数と1日あたりの費用で振り返れます。",
  },
  {
    title: "細かく絞り込む",
    icon: ListFilter,
    text: "価格帯、購入時期、購入先、使用回数、未登録の項目から探せます。",
  },
  {
    title: "持ち物の変化も残す",
    icon: Layers,
    text: "カラーを複数登録でき、手放したものには「譲渡済み」を選べます。",
  },
  {
    title: "写真で振り返る",
    icon: BarChart3,
    text: "統計のランキングに写真を表示。タイムラインもひとつにまとめました。",
  },
] as const;

function UnusedDemo() {
  const [category, setCategory] = useState<(typeof categories)[number]>(
    categories[0],
  );
  return (
    <div className={styles.demo}>
      <p className={styles.demoLabel}>
        分類プレビュー <span>サンプル</span>
      </p>
      <div
        className={styles.demoButtons}
        role="group"
        aria-label="未使用品の分類"
      >
        {categories.map((option) => (
          <button
            type="button"
            key={option.id}
            aria-pressed={category.id === option.id}
            onClick={() => setCategory(option)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <p className={styles.demoResult} role="status">
        <strong>{category.count}点</strong>
        <span>{category.hint}</span>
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
        使ったものを選ぶ <span>サンプル</span>
      </p>
      <div
        className={styles.demoButtons}
        role="group"
        aria-label="使ったものの選択"
      >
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
        <strong>{selected.length}点</strong>
        <span>
          {selected.length
            ? "選んだものを1件の記録にまとめられます。"
            : "使ったものを選んでみてください。"}
        </span>
      </p>
    </div>
  );
}

function FeatureVisual({ feature }: { feature: ReleaseFeature }) {
  const unused = feature.id === "unused";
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
        {unused ? (
          <ShoppingBag size={19} aria-hidden="true" />
        ) : (
          <Check size={19} aria-hidden="true" />
        )}
        <div>
          <span>{unused ? "眠っている物の購入額" : "今日使ったもの"}</span>
          <strong>{unused ? "¥63,900" : "4点を1つの投稿に"}</strong>
        </div>
      </div>
      <figcaption className={styles.caption}>
        <span>アプリの実際の画面 · サンプルデータ</span>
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
            <p className={styles.version}>バージョン 1.7</p>
            <h2 id="new-title" className="heading">
              持ち物を見直す。
              <br />
              使った日を残す。
            </h2>
          </div>
          <p className={styles.lead}>
            買ったままのものを見つける「未使用品の管理」と、今日の持ち物を一度に残せる「まとめて記録」を追加しました。
          </p>
        </div>
        <Tabs defaultValue="unused" className={styles.showcase}>
          <TabsList
            className={styles.tabs}
            aria-label="バージョン1.7で追加された機能"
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
                {feature.id === "unused" ? <UnusedDemo /> : <BulkDemo />}
                <p className={styles.location}>
                  {feature.location}
                  <br />
                  {feature.detail}
                </p>
                <a
                  className={styles.help}
                  href="/monoklog/support.html#faq-new"
                >
                  1.7の使い方を見る
                </a>
              </div>
              <FeatureVisual feature={feature} />
            </TabsContent>
          ))}
        </Tabs>
        <noscript>
          <p className={styles.fallback}>
            まとめて記録の手順は
            <a href="/monoklog/support.html#faq-new">1.7のサポート</a>
            で確認できます。
          </p>
        </noscript>
        <div className={styles.more}>
          <h3>そのほかの1.7の改善</h3>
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
