import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Khung đánh dấu thông tin THẬT còn thiếu (giá, cảm nhận, câu chuyện…).
 * Cố ý dễ thấy để không ai vô tình đưa trang lên khi chưa điền.
 */
export function Placeholder({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "border-accent/60 bg-accent/5 text-accent text-caption inline-block rounded-sm border border-dashed px-2 py-0.5 font-semibold",
        className,
      )}
    >
      [CẦN ĐIỀN] {children}
    </span>
  );
}
