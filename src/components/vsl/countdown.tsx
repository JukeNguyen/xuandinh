"use client";

import { useEffect, useState } from "react";

import { vslContent } from "@/content/vsl";

const UNITS = [
  { label: "Ngày", ms: 86_400_000 },
  { label: "Giờ", ms: 3_600_000 },
  { label: "Phút", ms: 60_000 },
  { label: "Giây", ms: 1_000 },
] as const;

/**
 * Đếm ngược tới hạn chót THẬT của đợt tuyển (vslContent.enrollmentDeadline).
 * Không có hạn chót → không hiển thị gì. Không tự reset.
 */
export function Countdown({ className }: { className?: string }) {
  const deadline = vslContent.enrollmentDeadline;
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    if (!deadline) return;
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [deadline]);

  if (!deadline) return null;

  const target = new Date(deadline).getTime();
  const remaining = now === null ? null : Math.max(0, target - now);

  return (
    <div className={className}>
      <p className="text-caption text-muted tracking-eyebrow text-center uppercase">
        {vslContent.countdownLabel}
      </p>
      {remaining === 0 ? (
        <p className="text-body text-foreground mt-3 text-center font-semibold">
          {vslContent.countdownEnded}
        </p>
      ) : (
        <div className="mt-3 flex justify-center gap-3" aria-live="off">
          {UNITS.map((unit, i) => {
            const value =
              remaining === null
                ? null
                : Math.floor((remaining % (i === 0 ? Infinity : UNITS[i - 1].ms)) / unit.ms);
            return (
              <div
                key={unit.label}
                className="border-accent/40 bg-surface min-w-16 rounded-md border px-3 py-2 text-center"
              >
                <div className="font-display text-accent text-h2 tabular-nums">
                  {value === null ? "--" : String(value).padStart(2, "0")}
                </div>
                <div className="text-caption text-muted">{unit.label}</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
