// 日本語の折り返しを「、」の直後だけに限定する。
// 文節の途中や「ん。」だけが次行に落ちるのを防ぐため、
// 「、」で区切った塊を inline-block にして、塊の内部で折り返させない。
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
      {lines.map((line, lineIndex) => (
        <span key={lineIndex} className="block">
          {line
            .split(/(?<=、)/)
            .filter(Boolean)
            .map((chunk, i) => (
              <span key={i} className="inline-block">
                {chunk}
              </span>
            ))}
        </span>
      ))}
    </span>
  );
}
