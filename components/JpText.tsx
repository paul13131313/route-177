// 日本語の折り返しが不自然な位置で起きるのを防ぐ。
// - 改行(\n)は明示的な行区切りとしてそのまま使う
// - 各行には .jp-wrap（text-wrap: balance + word-break: auto-phrase）を適用し、
//   「す。」だけが次行に孤立するような折り返しを避ける
export default function JpText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const lines = text.split("\n");

  return (
    <span className={className}>
      {lines.map((line, i) => (
        <span key={i} className="jp-wrap block">
          {line}
        </span>
      ))}
    </span>
  );
}
