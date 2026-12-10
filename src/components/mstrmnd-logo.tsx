import { cn } from "@/lib/cn";

export const MSTRMND_MARK_PATH =
  "M0 100V0h23l34.5 46L92 0h23v100H92V38L57.5 84 23 38v62z";

export function MstrmndMark({
  className,
  height = 18,
}: {
  className?: string;
  height?: number;
}) {
  const width = Math.round((height * 115) / 100);
  return (
    <svg
      viewBox="0 0 115 100"
      height={height}
      width={width}
      aria-hidden
      className={cn("fill-current", className)}
    >
      <path d={MSTRMND_MARK_PATH} />
    </svg>
  );
}

export function MstrmndLogo({
  className,
  height = 18,
  wordmark = false,
}: {
  className?: string;
  height?: number;
  wordmark?: boolean;
}) {
  if (!wordmark) {
    return <MstrmndMark height={height} className={className} />;
  }
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <MstrmndMark height={height} />
      <span
        className="font-semibold tracking-tight lowercase"
        style={{ fontSize: Math.round(height * 1.1) }}
      >
        mstrmnd
      </span>
    </span>
  );
}
