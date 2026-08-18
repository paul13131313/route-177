export default function ConsultLink({ mono = false }: { mono?: boolean }) {
  return (
    <a
      href="tel:%238891"
      className={
        mono
          ? "fixed top-2 left-2 z-50 rounded-full border border-mono-line bg-mono-bg/80 px-3 py-1 text-[11px] text-mono-fg/70 backdrop-blur"
          : "fixed top-2 left-2 z-50 rounded-full bg-white/80 px-3 py-1 text-[11px] text-pink-deep shadow-sm backdrop-blur"
      }
    >
      相談窓口 #8891 / #9110
    </a>
  );
}
