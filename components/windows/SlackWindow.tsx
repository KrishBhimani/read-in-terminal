import type { SlackBlock, WindowSpec } from "@/lib/story";
import styles from "./windows.module.css";

function Block({ b }: { b: SlackBlock }) {
  switch (b.kind) {
    case "paragraph":
      return <p>{b.text}</p>;
    case "bullets":
      return <ul>{b.items.map((t, i) => <li key={i}>{t}</li>)}</ul>;
    case "numbered":
      return <ol>{b.items.map((t, i) => <li key={i}>{t}</li>)}</ol>;
    case "link":
      return <p><a className={styles.slackLink} href={b.href} target="_blank" rel="noreferrer">{b.label}</a></p>;
    case "video":
      return <div className={styles.slackVideo}>▶ 0:00 / 8:54</div>;
    case "reactions":
      return (
        <div className={styles.reactions}>
          {b.reactions.map((r, i) => (
            <span key={i} className={styles.reaction}>{r.emoji} {r.count}</span>
          ))}
        </div>
      );
  }
}

export default function SlackWindow({ spec }: { spec: Extract<WindowSpec, { kind: "slack" }> }) {
  return (
    <div className={styles.slackBody}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.slackAvatar} src={spec.avatar} alt="" />
      <div>
        <span className={styles.slackAuthor}>{spec.author}</span>
        <span className={styles.slackTime}>{spec.time}</span>
        {spec.body.map((b, i) => <Block key={i} b={b} />)}
      </div>
    </div>
  );
}
