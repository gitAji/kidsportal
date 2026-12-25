import { Suspense } from "react";
import RedeemForm from "./RedeemForm";

export const metadata = { title: "Claim a gift card", robots: { index: false, follow: true } };

export default function RedeemPage() {
  return (
    <Suspense>
      <RedeemForm />
    </Suspense>
  );
}
