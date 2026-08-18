import Link from "next/link";
import { helplines } from "@/data/scenario";

// 反転前（mono=false）は「ⓘ」だけの控えめな表示にして、作品の仕掛けを匂わせない。
// 反転後は相談窓口であることを明示する。どちらも1タップで /help に届く。
export default function ConsultLink({ mono = false }: { mono?: boolean }) {
  if (!mono) {
    return (
      <Link
        href="/help"
        aria-label="この作品について・相談窓口"
        className="fixed top-2 left-2 z-50 flex h-7 w-7 items-center justify-center rounded-full bg-white/70 text-xs text-pink-deep/70 shadow-sm backdrop-blur"
      >
        ⓘ
      </Link>
    );
  }

  const tels = helplines.map((h) => h.tel).join(" / ");
  return (
    <Link
      href="/help"
      className="fixed top-2 left-2 z-50 rounded-full border border-mono-line bg-mono-bg/80 px-3 py-1 text-[11px] text-mono-fg/70 backdrop-blur"
    >
      相談窓口 {tels}
    </Link>
  );
}
