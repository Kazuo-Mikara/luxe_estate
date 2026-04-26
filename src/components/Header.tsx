import { Link, useLocation } from '@tanstack/react-router'
import BetterAuthHeader from '../integrations/better-auth/header-user.tsx'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  const location = useLocation();
  // console.log(location.pathname);
  const isActivePage = (path: string) => location.pathname.startsWith(path);
  return (
    <nav className="bg-surface-container-lowest/80 border-surface-container-low font-inter fixed top-0 z-50 w-full border-b tracking-tight backdrop-blur-xl transition-all duration-300 ease-in-out">
      <div className="mx-auto flex h-20 w-full max-w-screen-2xl items-center justify-between px-8">
        <div className="flex items-center gap-12">
          <Link
            className={`text-on-surface flex items-center gap-2 text-xl font-bold tracking-tighter`}
            to="/"
          >
            <span className="material-symbols-outlined text-accent-emerald text-2xl">
              account_balance
            </span>
            LuxeEstate
          </Link>
          <div className="hidden h-full items-center gap-8 md:flex">
            <Link
              className={`text-on-surface border-accent-emerald hover:bg-surface-container-low/50 flex h-20 items-center px-4  transition-all duration-300 ease-in-out ${isActivePage('/marketplace') ? 'border-b-2 font-semibold' : ''}`}
              to="/"
            >
              Marketplace
            </Link>
            <Link
              className={`text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low/50 flex h-20 items-center px-4 font-medium transition-colors duration-300 ease-in-out ${isActivePage('/agents') ? 'border-b-2' : ''}`}
              to="/"
            >
              Agents
            </Link>
            <Link
              className={`text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low/50 flex h-20 items-center px-4 font-medium transition-colors duration-300 ease-in-out ${isActivePage('/insights') ? 'border-b-2' : ''}`}
              to="/"
            >
              Insights
            </Link>
            <Link
              className={`text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low/50 flex h-20 items-center px-4 font-medium transition-colors duration-300 ease-in-out ${isActivePage('/properties') ? 'border-b-2 text-on-surface font-semibold' : ''}`}
              to="/properties"
            >
              Properties
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <button className="text-accent-gold hover:bg-surface-container-low/80 hidden rounded-lg px-5 py-2.5 font-semibold transition-all duration-300 ease-in-out md:block">
            List Property
          </button>
          <Link to='/login' className="bg-primary text-on-primary hover:bg-primary-container rounded-lg px-7 py-2.5 font-semibold shadow-sm transition-all duration-300 ease-in-out">
            Sign In
          </Link>
        </div>
      </div>
    </nav>
  )
}
