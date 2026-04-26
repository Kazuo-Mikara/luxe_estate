export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-primary font-inter border-primary-container w-full border-t py-16 text-xs tracking-wider uppercase mt-20">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-8 md:flex-row">
        <div className="flex items-center gap-2 text-sm font-bold tracking-[0.2em] text-white">
          <span className="material-symbols-outlined text-accent-gold">
            account_balance
          </span>
          LuxeEstate
        </div>
        <div className="flex flex-wrap justify-center gap-8">
          <a
            className="text-on-primary-container opacity-80 transition-colors hover:text-white hover:opacity-100"
            href="#"
          >
            Privacy Policy
          </a>
          <a
            className="text-on-primary-container opacity-80 transition-colors hover:text-white hover:opacity-100"
            href="#"
          >
            Terms of Service
          </a>
          <a
            className="text-on-primary-container opacity-80 transition-colors hover:text-white hover:opacity-100"
            href="#"
          >
            Cookie Settings
          </a>
          <a
            className="text-on-primary-container opacity-80 transition-colors hover:text-white hover:opacity-100"
            href="#"
          >
            Global Partners
          </a>
        </div>
        <div className="text-on-primary-container/60 text-center tracking-widest md:text-right">
          © 2024 Sovereign Exchange.
          <br className="hidden md:block" /> Architectural Excellence.
        </div>
      </div>
    </footer>
  )
}
