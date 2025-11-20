/* eslint-disable @next/next/no-html-link-for-pages */
/* eslint-disable @next/next/no-img-element */
export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-neutral-950 text-gray-300">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 sm:px-6 md:grid-cols-4">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <img
              src="/drive-logo.png"
              alt="Drive App Logo"
              className="h-8 w-8"
            />
            <span className="text-lg font-bold tracking-tight text-white">
              Drive App
            </span>
          </div>
          <p className="text-sm text-gray-400">
            Upload and share images & files. Direct links, expiring shares,
          </p>
        </div>

        <div>
          <ul className="space-y-2 text-sm">
            <li>
              <a className="hover:text-white" href="/">
                Home
              </a>
            </li>
            <li>
              <a className="hover:text-white" href="/sharex">
                ShareX
              </a>
            </li>
            <li>
              <a className="hover:text-white" href="/pricing">
                Pricing
              </a>
            </li>
            <li>
              <a className="hover:text-white" href="donate">
                Donate
              </a>
            </li>
          </ul>
        </div>

        <div>
          <ul className="space-y-2 text-sm">
            <li>
              <a className="hover:text-white" href="/terms">
                Terms of Service
              </a>
            </li>
            <li>
              <a className="hover:text-white" href="/privacy">
                Privacy
              </a>
            </li>
            <li>
              <a className="hover:text-white" href="/contact">
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div className="md:justify-self-end max-w-xs">
          <h3 className="flex items-center text-sm font-semibold text-white">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="mr-2 h-4 w-4 text-gray-400"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11.25 3.75a8.25 8.25 0 100 16.5 8.25 8.25 0 000-16.5zm.75 4.5v3.75l2.25 2.25"
              />
            </svg>
            How it works
          </h3>

          <p className="mt-2 text-xs text-gray-400 leading-relaxed">
            We encrypt your files and images during upload and sharing. Each
            link is private and self-destructs after it expires or is deleted.
            No re-access. No lingering data.
          </p>
        </div>
      </div>
    </footer>
  );
}
