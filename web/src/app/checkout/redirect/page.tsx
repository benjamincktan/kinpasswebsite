import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Payment — KINPASS",
  robots: { index: false, follow: false },
};

export default async function CheckoutRedirectPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const isSuccess = status === "success";

  return (
    <div className="flex min-h-dvh flex-col items-center bg-white px-6 py-16">
      {/* Logo at top */}
      <Image
        src="/images/logo/Kin Pass_Logo.png"
        alt="KINPASS"
        width={120}
        height={20}
        className="mb-auto"
      />

      {/* Main content */}
      <div className="my-auto w-full max-w-sm text-center">
        {/* Icon */}
        <div
          className={`mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full ${
            isSuccess
              ? "bg-emerald-50 text-emerald-500"
              : "bg-red-50 text-red-500"
          }`}
        >
          {isSuccess ? (
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          ) : (
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          )}
        </div>

        {/* Heading */}
        <h1 className="mb-3 text-2xl font-bold tracking-tight text-gray-900">
          {isSuccess ? "Payment Successful" : "Payment Cancelled"}
        </h1>

        {/* Body */}
        <p className="text-[15px] leading-relaxed text-gray-500">
          {isSuccess
            ? "Your credits will be added to your account shortly."
            : "No charges were made to your account."}
        </p>

        <p className="mt-6 text-sm text-gray-400">
          You can close this window and return to the app.
        </p>
      </div>

      {/* Spacer bottom */}
      <div />
    </div>
  );
}
