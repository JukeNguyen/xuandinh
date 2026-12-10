import { ApplicationModalProvider } from "@/components/providers/application-modal-provider";

/** Layout trang bán hàng dạng VSL: không có thanh điều hướng, để người xem chỉ tập trung vào một hành động. */
export default function VslLayout({ children }: { children: React.ReactNode }) {
  return (
    <ApplicationModalProvider>
      <main id="main-content" className="flex-1">
        {children}
      </main>
    </ApplicationModalProvider>
  );
}
