import { Suspense } from "react";
import GiftCardReady from "./GiftCardReady";

export const metadata = { title: "Your gift card", robots: { index: false, follow: false } };

export default function GiftSuccessPage() {
  return (
    <Suspense>
      <GiftCardReady />
    </Suspense>
  );
}
