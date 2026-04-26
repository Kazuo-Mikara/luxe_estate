import { createFileRoute } from '@tanstack/react-router'
import { Link } from '@tanstack/react-router'
export const Route = createFileRoute('/login/')({
  component: RouteComponent,
})

function RouteComponent() {
    return (
        <main className="flex-grow flex mx-5 px-2">
            {/* <!-- Left Side: Architectural Vault Imagery (Editorial Asymmetry) --> */}
            <div className="hidden lg:flex w-1/2 relative bg-surface-container-low overflow-hidden items-end p-16">
                {/* <!-- Background Image --> */}
                <div className="absolute inset-0 z-0">
                    <img alt="Architectural Vault" className="w-full h-full object-cover grayscale opacity-90 mix-blend-multiply" data-alt="abstract minimalist concrete architecture with dramatic shadows and sharp lines, monolithic geometric forms, professional real estate development style" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6rnZPzZnY3nLFUv2QBn1pEUoTnoi0-5Tz3_PKZZJQjH2U_OhzuKRxdb2TK7MpCrhlYKQh_htg9Fh6gCN5iA3Qv3pEh1yILHhn5a16WAs5-gKRIozTkid6lu-uTd-hQu0e3axSDhlK3vnF2_8mgVQKhl3dzH8tcoq6Myez6bhwoH1LyMCfBFR2VasNtJWvTGLr3ojY3oqOCH8i9ivU3Neb9oFnKnSpQkLtusvY-omA9wDzwY3K8UJHdmcmxcF2L58_Y6FUqG4JYGc-" />
                </div>
                {/* <!-- Tonal Overlay for depth --> */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent z-10"></div>
                {/* <!-- Editorial Typography Overlay --> */}
                <div className="relative z-20 text-on-primary max-w-lg">
                    <p className="text-label uppercase tracking-[0.2em] text-secondary-fixed-dim font-semibold mb-4">Secure Access</p>
                    <h1 className="font-headline text-display-lg leading-tight font-black tracking-tighter mb-6">
                        Architectural precision in management.
                    </h1>
                    <p className="text-primary-fixed-dim text-lg leading-relaxed font-light">
                        Enter the vault. Oversee your global real estate portfolio with immutable stability and unmatched analytical depth.
                    </p>
                </div>
            </div>
            {/* <!-- Right Side: Login Form Canvas --> */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 bg-surface relative">
                <div className="w-full max-w-md relative z-10">
                    {/* <!-- Mobile Logo (Visible only on small screens if TopNav is pushed out or just for context) --> */}
                    <div className="lg:hidden mb-10 flex items-center gap-2">
                        <span aria-hidden="true" className="material-symbols-outlined text-primary-container text-3xl">architecture</span>
                        <span className="text-2xl font-bold tracking-tighter text-on-surface">Forge Protocol</span>
                    </div>
                    <div className="mb-10">
                        <h2 className="font-headline text-headline-sm font-bold text-on-surface tracking-tight mb-2">Sign in to your account</h2>
                        <p className="text-on-surface-variant text-sm">Access your immutable property records and management tools.</p>
                    </div>
                    <form action="#" className="space-y-6" method="POST">
                        {/* <!-- Email Input --> */}
                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-on-surface" for="email">Email Address</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <span aria-hidden="true" className="material-symbols-outlined text-on-surface-variant text-lg">mail</span>
                                </div>
                                {/* <!-- Styling: surface_container_highest with md radius, focus shifts to surface_container_lowest with Emerald ghost border --> */}
                                <input autocomplete="email" className="block w-full pl-10 pr-3 py-3 border-0 bg-surface-container-highest rounded-lg text-on-surface shadow-sm ring-1 ring-inset ring-outline-variant/30 placeholder:text-on-surface-variant/60 focus:ring-2 focus:ring-inset focus:ring-tertiary-fixed focus:bg-surface-container-lowest sm:text-sm sm:leading-6 transition-all duration-200" id="email" name="email" placeholder="administrator@forge.io" required="" type="email" />
                            </div>
                        </div>
                        {/* <!-- Password Input --> */}
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <label className="block text-sm font-semibold text-on-surface" for="password">Password</label>
                                <a className="text-sm font-semibold text-on-surface-variant hover:text-on-surface transition-colors" href="#">Forgot Password?</a>
                            </div>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <span aria-hidden="true" className="material-symbols-outlined text-on-surface-variant text-lg">lock</span>
                                </div>
                                <input autocomplete="current-password" className="block w-full pl-10 pr-3 py-3 border-0 bg-surface-container-highest rounded-lg text-on-surface shadow-sm ring-1 ring-inset ring-outline-variant/30 placeholder:text-on-surface-variant/60 focus:ring-2 focus:ring-inset focus:ring-tertiary-fixed focus:bg-surface-container-lowest sm:text-sm sm:leading-6 transition-all duration-200" id="password" name="password" placeholder="••••••••••••" required="" type="password" />
                            </div>
                        </div>
                        {/* <!-- Remember Me --> */}
                        <div className="flex items-center">
                            <input className="h-4 w-4 rounded-DEFAULT border-outline-variant/50 text-primary focus:ring-tertiary-fixed bg-surface-container-highest" id="remember-me" name="remember-me" type="checkbox" />
                            <label className="ml-2 block text-sm text-on-surface-variant" for="remember-me">Remember Me</label>
                        </div>
                        {/* <!-- Primary Action Button --> */}
                        <div>
                            {/* <!-- Styling: Primary Button - primary_container bg, on_primary text, xl roundedness, subtle gradient --> */}
                            <button className="flex w-full justify-center items-center gap-2 rounded-xl bg-gradient-to-br from-primary to-primary-container px-4 py-3.5 text-sm font-bold text-on-primary shadow-[0_12px_40px_rgba(26,32,44,0.15)] hover:shadow-[0_16px_50px_rgba(26,32,44,0.2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all duration-300 active:scale-[0.98]" type="submit">
                                Enter Vault
                                <span aria-hidden="true" className="material-symbols-outlined text-sm">login</span>
                            </button>
                        </div>
                    </form>
                    {/* <!-- Social Login Separator (No Line Rule applied: using vertical space and subtle text instead of lines) --> */}
                    <div className="mt-10 mb-8 flex items-center justify-center">
                        <span className="text-xs uppercase tracking-widest font-semibold text-on-surface-variant bg-surface px-4">Or authenticate with</span>
                    </div>
                    {/* <!-- Social Login Buttons --> */}
                    <div className="grid grid-cols-2 gap-4">
                        {/* <!-- Secondary Button Style: surface_container_high background, "carved" look --> */}
                        <button className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-surface-container-high text-on-surface text-sm font-semibold hover:bg-surface-container transition-colors duration-200">
                            <svg aria-hidden="true" className="h-5 w-5" viewbox="0 0 24 24">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                            </svg>
                            Google
                        </button>
                        <button className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-surface-container-high text-on-surface text-sm font-semibold hover:bg-surface-container transition-colors duration-200">
                            <svg aria-hidden="true" className="h-5 w-5 fill-current" viewbox="0 0 24 24">
                                <path d="M16.365 14.363c0-1.637.667-3.085 1.705-4.103-1.096-1.558-2.843-2.583-4.846-2.654-2.046-.073-4.004 1.341-5.042 1.341-1.056 0-2.662-1.155-4.337-1.12-2.193.033-4.216 1.272-5.342 3.238-2.278 3.94-.582 9.775 1.637 12.986 1.096 1.583 2.392 3.336 4.104 3.275 1.654-.066 2.278-1.076 4.281-1.076 1.986 0 2.569 1.076 4.303 1.042 1.768-.033 2.906-1.617 3.984-3.194 1.242-1.815 1.753-3.57 1.776-3.662-.038-.016-3.444-1.32-3.444-5.344"></path>
                                <path d="M14.862 5.093c.915-1.107 1.534-2.646 1.365-4.184-1.332.054-2.936.886-3.878 1.986-.84.97-1.577 2.535-1.378 4.043 1.488.115 2.977-.738 3.891-1.845"></path>
                            </svg>
                            Apple
                        </button>
                    </div>
                    <div className="mt-8 text-center">
                        <p className="text-sm text-on-surface-variant">
                            Don't have an account? <Link to="/register" className="font-bold text-on-surface hover:text-on-tertiary-container transition-colors" href="#">Register </Link>
                        </p>
                    </div>
                </div>
            </div>
        </main>
    )
}
