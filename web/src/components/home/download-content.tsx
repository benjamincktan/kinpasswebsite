import Image from "next/image";

export function DownloadText() {
  return (
    <>
      <span className="mb-3 inline-block rounded-full bg-primary-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
        Start Discovering
      </span>
      <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
        Download KINPASS
      </h2>
      <p className="mt-4 max-w-md text-lg leading-relaxed text-gray-500">
        Get the app and start discovering amazing activities for your child.
        today.
      </p>
      <p className="mt-2 max-w-md text-lg leading-relaxed text-gray-500">
        Available on iOS and Android.
      </p>

      <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
        <a
          href="#"
          className="flex h-16 items-center gap-3 rounded-2xl bg-gray-900 px-7 text-white transition-all duration-200 hover:bg-gray-800 hover:shadow-lg"
          aria-label="Download on the App Store"
        >
          <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 22C7.79 22.05 6.8 20.68 5.96 19.47C4.25 16.56 2.93 11.3 4.7 7.72C5.57 5.94 7.36 4.86 9.28 4.84C10.56 4.81 11.78 5.72 12.57 5.72C13.36 5.72 14.85 4.62 16.4 4.8C17.04 4.83 18.83 5.06 19.98 6.7C19.87 6.77 17.64 8.07 17.67 10.8C17.7 14.09 20.53 15.17 20.56 15.18C20.53 15.27 20.1 16.76 19.04 18.3L18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z" />
          </svg>
          <div className="text-left">
            <div className="text-[11px] leading-none opacity-70">Download on the</div>
            <div className="mt-0.5 text-lg font-semibold leading-tight">App Store</div>
          </div>
        </a>

        <a
          href="#"
          className="flex h-16 items-center gap-3 rounded-2xl bg-gray-900 px-7 text-white transition-all duration-200 hover:bg-gray-800 hover:shadow-lg"
          aria-label="Get it on Google Play"
        >
          <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M3.18 23.08C2.92 22.82 2.78 22.4 2.78 21.84V2.16C2.78 1.6 2.92 1.18 3.18.92L3.27.84L13.77 11.34V11.66L3.27 22.16L3.18 23.08ZM17.27 15.16L13.77 11.66V11.34L17.27 7.84L17.38 7.91L21.52 10.28C22.64 10.91 22.64 11.93 21.52 12.57L17.38 14.93L17.27 15.16ZM17.38 14.93L13.77 11.5L3.27 22.16C3.71 22.63 4.43 22.69 5.24 22.23L17.38 14.93ZM17.38 8.07L5.24 .77C4.43.31 3.71.37 3.27.84L13.77 11.5L17.38 8.07Z" />
          </svg>
          <div className="text-left">
            <div className="text-[11px] leading-none opacity-70">Get it on</div>
            <div className="mt-0.5 text-lg font-semibold leading-tight">Google Play</div>
          </div>
        </a>
      </div>
    </>
  );
}

export function DownloadImage() {
  return (
    <div className="relative mx-auto max-w-md">
      <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-primary-200/40 to-secondary-100/40 blur-xl" />
      <div className="relative overflow-hidden rounded-3xl shadow-hero ring-1 ring-black/5">
        <Image
          src="/images/download-hero.jpg"
          alt="Silhouette of a child holding a balloon in a whimsical outdoor scene"
          width={800}
          height={534}
          className="h-auto w-full object-cover"
        />
      </div>
    </div>
  );
}
