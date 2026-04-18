import { prisma } from '#/db'
import { createFileRoute, Link } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'

const getPropertyById = createServerFn({ method: 'GET' })
    .inputValidator((data: { id: string }) => data)
    .handler(({ data }) => {
        return prisma.property.findUnique({
            where: {
                id: parseInt(data.id),
            },
        })
    })

export const Route = createFileRoute('/properties/$id/')({
    component: RouteComponent,
    loader: ({ params }) => {
        return getPropertyById({ data: { id: params.id } })
    },
})

function RouteComponent() {
    const property = Route.useLoaderData()

    if (!property) {
        return (
            <div className="flex h-96 items-center justify-center">
                <div className="text-on-surface-variant text-center">
                    <h2 className="text-2xl font-bold">Property Not Found</h2>
                    <p className="mt-2 text-sm">
                        The architectural asset you are looking for does not exist in our
                        current portfolio.
                    </p>
                </div>
            </div>
        )
    }

    return (
        <>
            <main className="max-w-screen-2xl mx-auto flex w-full flex-col gap-12 px-4 pb-24 sm:px-8 lg:flex-row">
                {/* <!-- Left Column: Property Canvas --> */}
                <div className="flex-grow w-full lg:w-2/3 flex flex-col gap-12">
                    {/* <!-- Hero Header --> */}

                    <header className="flex flex-col gap-4">
                        <div className="flex items-center gap-3">
                            <Link to='/properties' className='flex items-center gap-2'>
                                <span className="material-symbols-outlined text-on-surface-variant">arrow_back</span>
                                {/* <span className="text-on-surface text-lg font-semibold">Back to Properties</span> */}
                            </Link>
                            <span className="bg-tertiary-container text-on-tertiary-fixed-variant rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider">
                                Active Listing
                            </span>
                            <span className="text-on-surface-variant text-sm font-medium">
                                Ref: SE-{property.id.toString().padStart(4, '0')}
                            </span>
                        </div>
                        <h1 className="text-on-surface text-5xl font-bold leading-tight tracking-tighter md:text-6xl">
                            {property.PropertyType} at {property.Township}
                        </h1>
                        <p className="text-on-surface-variant max-w-2xl text-xl">
                            {property.Address}, {property.Township}, {property.City},{' '}
                            {property.Country}
                        </p>
                        <div className="border-surface-container-low mt-2 flex items-center gap-6 border-b pb-6">
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-on-surface-variant">
                                    bed
                                </span>
                                <span className="text-on-surface text-lg font-semibold">
                                    {property.Bedrooms}
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-on-surface-variant">
                                    bathtub
                                </span>
                                <span className="text-on-surface text-lg font-semibold">
                                    {property.Bathrooms}
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-on-surface-variant">
                                    square_foot
                                </span>
                                <span className="text-on-surface text-lg font-semibold">
                                    {property.Area}
                                </span>
                            </div>
                        </div>
                    </header>
                    {/* <!-- Image Gallery Bento Grid --> */}
                    <section className="grid h-[600px] grid-cols-1 gap-4 md:grid-cols-4 md:grid-rows-2">
                        <div className="bg-surface-container-low relative overflow-hidden rounded-xl md:col-span-3 md:row-span-2">
                            <img
                                alt="Luxurious modern home exterior"
                                className="h-full w-full object-cover"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCk-y6M72jekjedxV_oyIol0_ZzE3_gozbDaBDkmuj9p5FMFFzK90lmuzFQrlRpkeFSre_5YvXNt5ndNLhOgw-KVFIO3GQYcitRrpNfopY7ypo4j1FMVcbmvNKogc_7vgEj-vIuWURGDOizMmWMymhlyKooHloqWeNgu0YbsfJ7CKqvdsBu4hIjMTVcZpWbSsPzIet7JQdD45T8AfqaS_JPimoy4JAOypGum60r8-4VEv17Jrp02hTlFPikmF6jNwCUHcZbwmHFYrWT"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                        </div>
                        <div className="bg-surface-container-low hidden overflow-hidden rounded-xl md:block">
                            <img
                                alt="Modern interior"
                                className="h-full w-full object-cover"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC54Bs_OItrpEzjdKZ9oxFjw0_6wMw-oSHiYenxKU72KybilpMEOdr5Qyc4utkd3ka08oAYpJ_7f-2mqyRb-2ifWHbTT6slQcsdfXXMRGwhtFYyUVj_gT_LiMFWTsPe3Cu2R-3uxcxax6q0X4xjvYIK-ig8bU_HXj4m_Cef4m332U2QQOnNLj8X0mjykLrN9f_hATElCKkhFLQ8gzynNnoer3NPyLlH15t-YkEHVew17uqvlgaEwy6SQGCQ16ZvW44r-3as-eX1vSty"
                            />
                        </div>
                        <div className="bg-surface-container-low relative hidden overflow-hidden rounded-xl md:block">
                            <img
                                alt="Bedroom view"
                                className="h-full w-full object-cover"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAC1el91dZ8Pm7-88lZEVPiB3MAxNvk-9-iJBPd7aWi8OlRAGuHRQ7zohJgfDkJFiVQ8UmMS6-qHFU8Us2zugG7hyTJ_Kl0aq0PBz8kLTaxFMZ1nc8gQkxS2RSZH_eo-qs-YjiWpSzW30vE0Nx6veGAb5-dKJVuczGRZBI4-aI94gvaaWIxMVJyYhHm8iMV2CA8zhhhwEBMWG6_LZfUQlv6FY2a4guaj0XyMifeo6p_VjGYJrbyI0ZehcjwEBPnt6o08zhHVir70wgv"
                            />
                            <div className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/20 transition-colors hover:bg-black/10">
                                <div className="bg-surface-container-lowest/90 flex items-center gap-2 rounded-full px-4 py-2 backdrop-blur-sm">
                                    <span className="material-symbols-outlined text-on-surface text-sm">
                                        photo_library
                                    </span>
                                    <span className="text-on-surface text-sm font-medium">
                                        +24 Photos
                                    </span>
                                </div>
                            </div>
                        </div>
                    </section>
                    {/* <!-- Detailed Description --> */}
                    <section className="flex flex-col gap-6 pt-8">
                        <h2 className="text-on-surface text-2xl font-bold tracking-tight">
                            Architectural Narrative
                        </h2>
                        <div className="prose text-on-surface-variant max-w-none space-y-6 text-lg ">
                            <p>{property.Description}</p>
                            <div className="bg-surface-container-low border-outline-variant/10 rounded-xl border p-6">
                                <h4 className="text-on-surface mb-2 font-bold uppercase tracking-wider">
                                    Special Features
                                </h4>
                                <p>{property.SpecialFeatures}</p>
                            </div>
                        </div>
                    </section>
                    {/* <!-- Features Grid --> */}
                    <section className="flex flex-col gap-8">
                        <h2 className="text-on-surface text-2xl font-bold tracking-tight">
                            Amenities & Specifications
                        </h2>
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                            <div className="bg-surface-container-low flex items-start gap-4 rounded-xl p-6">
                                <span className="material-symbols-outlined text-primary mt-1 text-2xl">
                                    verified_user
                                </span>
                                <div>
                                    <h3 className="text-on-surface mb-1 font-bold">Ownership</h3>
                                    <p className="text-on-surface-variant text-sm">
                                        {property.Ownership}
                                    </p>
                                </div>
                            </div>
                            <div className="bg-surface-container-low flex items-start gap-4 rounded-xl p-6">
                                <span className="material-symbols-outlined text-primary mt-1 text-2xl">
                                    layers
                                </span>
                                <div>
                                    <h3 className="text-on-surface mb-1 font-bold">Floor Type</h3>
                                    <p className="text-on-surface-variant text-sm">
                                        {property.FloorType}
                                    </p>
                                </div>
                            </div>
                            <div className="bg-surface-container-low flex items-start gap-4 rounded-xl p-6">
                                <span className="material-symbols-outlined text-primary mt-1 text-2xl">
                                    chair
                                </span>
                                <div>
                                    <h3 className="text-on-surface mb-1 font-bold">Furnishing</h3>
                                    <p className="text-on-surface-variant text-sm">
                                        {property.FurnishingType}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>
                    {/* <!-- Map View --> */}
                    <section className="flex flex-col gap-6 pt-8 pb-12">
                        <h2 className="text-on-surface text-2xl font-bold tracking-tight">
                            Location Context
                        </h2>
                        <div className="bg-surface-container-low border-outline-variant/15 relative h-[400px] w-full overflow-hidden rounded-xl border">
                            <img
                                alt="Map view"
                                className="h-full w-full object-cover opacity-80"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAifWtZp1KuJL1ZsjCtcStQ48b9iPHr65-hJQzom1BAdm-ADQMpnY8zTraajQMJMS7A3iTI0N6QSD8_6N75QK8Gy1IkptsQ-oZbsiC9HrvlOtDCJGrcK0kdnA16w8XHjkxkloerLcMrlV5ZSSlnaWIFBwapFcrHzLuASqS2lVZLerGiPnXGHp_BE0uwhzZ7hwRQjtqOncWkOqUyFjp2B8suTrMpX7ckni_ns3wxTsRYtipUkF37oBqvBvEhwweTbT9IiquI7gLQCV4w"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="bg-primary text-on-primary shadow-ambient flex h-12 w-12 items-center justify-center rounded-full">
                                    <span className="material-symbols-outlined">location_on</span>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
                {/* <!-- Right Column: Sticky Action Rail --> */}
                <aside className="w-full relative lg:w-1/3">
                    <div className="sticky top-24 flex flex-col gap-6">
                        {/* <!-- Pricing & Action Card --> */}
                        <div className="bg-surface-container-lowest border-outline-variant/15 shadow-ambient rounded-xl border p-8">
                            <div className="mb-8">
                                <p className="text-on-surface-variant mb-2 text-sm font-bold uppercase tracking-widest">
                                    Offered At
                                </p>
                                <h2 className="text-on-surface text-5xl font-bold tracking-tighter">
                                    {property.Price.toLocaleString()} {property.PriceUnit}
                                </h2>
                                <p className="text-on-surface-variant mt-2 text-sm">
                                    Verified Architectural Asset
                                </p>
                            </div>
                            <div className="flex flex-col gap-4">
                                <button className="bg-primary hover:bg-primary-container text-on-primary flex w-full items-center justify-center gap-2 rounded-xl py-4 font-bold tracking-wide transition-all">
                                    <span className="material-symbols-outlined text-lg">
                                        calendar_month
                                    </span>
                                    Schedule Private Tour
                                </button>
                                <button className="bg-surface-container-high text-on-surface flex w-full items-center justify-center gap-2 rounded-xl py-4 font-bold tracking-wide transition-colors hover:bg-surface-container-highest">
                                    <span className="material-symbols-outlined text-lg">
                                        mail
                                    </span>
                                    Contact Agent
                                </button>
                            </div>
                        </div>
                        {/* <!-- Agent Profile Card --> */}
                        <div className="bg-surface-container-low flex flex-col gap-6 rounded-xl p-6">
                            <div className="flex items-center gap-4">
                                <img
                                    alt="Agent"
                                    className="border-surface-container-lowest h-16 w-16 rounded-full border-2 object-cover"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbZ9Aflcwt805BjoQjKfjRrNCGjf2-6ur9vU1yCaxcxj-7F8do3mh8JV_4JmItcjqEmCMqU2IGmEk5uBG92JmyXIbuzneFPfbskf5ATcgoBJJQocQLWU5LnJve8s5-awCvVljRQtiOywhDc1HnI_OrWCoE27UV_J8isdDC6IOscem85l82BIyCTMi7u3h1zWseQVpCBIfsQNQg8BcQrlg3QwFxXI2gIjxZWpcVwvW07lLhwQBhwDh3ulBTazd6ykVXflneTTYlwK1Z"
                                />
                                <div>
                                    <h3 className="text-on-surface text-lg font-bold">
                                        Julian Vance
                                    </h3>
                                    <p className="text-on-surface-variant text-sm">
                                        Senior Partner, Luxe Estate
                                    </p>
                                </div>
                            </div>
                            <div className="space-y-3">
                                <div className="text-on-surface-variant flex items-center gap-3">
                                    <span className="material-symbols-outlined text-sm">
                                        phone_iphone
                                    </span>
                                    <span className="text-sm font-medium">+1 (310) 555-0198</span>
                                </div>
                                <div className="text-on-surface-variant flex items-center gap-3">
                                    <span className="material-symbols-outlined text-sm">
                                        email
                                    </span>
                                    <span className="text-sm font-medium">
                                        j.vance@luxeestate.com
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </aside>
            </main>
        </>
    )
}
