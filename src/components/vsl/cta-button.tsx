"use client";

import { useApplicationModal } from "@/components/providers/application-modal-provider";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/** Nút CTA lớn hai dòng (nhãn + dòng phụ), mở form đăng ký dùng chung. */
export function CtaButton({
  label,
  sub,
  ctaLocation,
  variant = "gold",
  className,
}: {
  label: string;
  sub?: string;
  ctaLocation: string;
  variant?: "gold" | "danger";
  className?: string;
}) {
  const { openModal } = useApplicationModal();

  return (
    <button
      type="button"
      data-cta-location={ctaLocation}
      onClick={() => {
        track("vsl_cta_click", { cta_location: ctaLocation });
        openModal(ctaLocation);
      }}
      className={cn(
        "group ease-standard focus-visible:outline-accent mx-auto flex w-full max-w-xl flex-col items-center rounded-md px-6 py-4 text-center transition-all duration-(--duration-fast) hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-100",
        variant === "gold"
          ? "bg-accent text-accent-foreground hover:shadow-glow-accent"
          : "bg-error text-foreground",
        className,
      )}
    >
      <span className="font-display text-h3 uppercase">{label}</span>
      {sub ? (
        <span className="text-caption mt-1 font-semibold uppercase opacity-80">{sub}</span>
      ) : null}
    </button>
  );
}

/** Nút "Tiếp tục cuộn": cuộn xuống phần tiếp theo, không mở form. */
export function ScrollOnButton({
  label,
  sub,
  targetId,
}: {
  label: string;
  sub: string;
  targetId: string;
}) {
  return (
    <a
      href={`#${targetId}`}
      className="bg-error/90 text-foreground mx-auto flex w-full max-w-xs flex-col items-center rounded-md px-4 py-3 text-center transition-opacity hover:opacity-90"
    >
      <span className="font-display text-body-lg uppercase">{label}</span>
      <span className="text-caption opacity-80">{sub}</span>
    </a>
  );
}
