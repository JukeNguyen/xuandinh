import type { Metadata } from "next";

import {
  VslChoices,
  VslFaq,
  VslFooter,
  VslForYou,
  VslHero,
  VslInside,
  VslOffer,
  VslResults,
  VslStory,
  VslValue,
} from "@/components/vsl/vsl-sections";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...buildMetadata({ title: "Tham Gia", path: "/tham-gia" }),
  // Layout gốc đã có title template "%s | The Operating System".
  title: "Tham Gia",
};

export default function ThamGiaPage() {
  return (
    <>
      <VslHero />
      <VslInside />
      <VslForYou />
      <VslValue />
      <VslChoices />
      <VslOffer />
      <VslResults />
      <VslStory />
      <VslFaq />
      <VslFooter />
    </>
  );
}
