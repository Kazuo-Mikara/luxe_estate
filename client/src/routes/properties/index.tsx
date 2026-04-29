import { createFileRoute, Link } from '@tanstack/react-router'
import { prisma } from '#/db'
import { createServerFn } from '@tanstack/react-start'
import { useQuery } from '@tanstack/react-query'
import { useState, useEffect, lazy, Suspense, useMemo } from 'react'
import formatNumber from '#/lib/formatNumber'

// Lazy load the map to avoid SSR issues with Leaflet
const PropertyMap = lazy(() => import('../../components/PropertyMap'))

const getProperties = createServerFn({ method: 'GET' }).handler(async () => {
    const properties = await prisma.property.findMany()
    // Serialize BigInt to strings for safe transport over the network
    return properties.map((p) => ({
        ...p,
        Price: p.Price.toString(),
    }))
})

export const Route = createFileRoute('/properties/')({
    component: RouteComponent,
    loader: () => {
        return getProperties()
    },
})

function RouteComponent() {
    const [view, setView] = useState<'list' | 'map'>('list')
    const [search, setSearch] = useState('')
    const [priceRange, setPriceRange] = useState('any')
    const [propertyType, setPropertyType] = useState('all')
    const [isClient, setIsClient] = useState(false)

    useEffect(() => {
        setIsClient(true)
    }, [])

    const { data, isLoading } = useQuery({
        queryKey: ['properties'],
        queryFn: () => getProperties(),
    })

    // Ensure properties is an array and filter them based on state
    const properties = data || []

    const filteredProperties = useMemo(() => {
        return properties.filter((p) => {
            // Search filter: Check address and township
            const matchesSearch = !search ||
                p.Address.toLowerCase().includes(search.toLowerCase()) ||
                p.Township.toLowerCase().includes(search.toLowerCase())

            // Property Type filter
            const matchesType = propertyType === 'all' || p.PropertyType.toLowerCase() === propertyType.toLowerCase()

            // Price Range filter (assuming MMK based on previous UI)
            // Handled as approximate millions for the demo
            const price = Number(p.Price)
            let matchesPrice = true
            if (priceRange === '1-5') matchesPrice = price >= 1000000 && price <= 5000000
            else if (priceRange === '5-10') matchesPrice = price >= 5000000 && price <= 10000000
            else if (priceRange === '10+') matchesPrice = price >= 10000000

            return matchesSearch && matchesType && matchesPrice
        })
    }, [properties, search, priceRange, propertyType])

    const handleView = () => {
        setView(view === 'list' ? 'map' : 'list')
    }

    return (
        <div className="bg-surface text-on-surface font-inter p-8">
            <h1 className="font-headline mb-8 text-4xl font-extrabold tracking-tight">
                The Global Portfolio
            </h1>
            <p className="text-on-surface-variant mb-8 text-lg">
                Discover exceptional properties across prime global markets. Structured
                acquisitions, verified provenance.
            </p>

            {/* Filter Section */}
            <section className="mx-auto mb-10 max-w-screen-2xl px-2 ">
                <div className="bg-surface-container-lowest/90 border-surface-container/30 border-surface-container/30 flex flex-col gap-5 overflow-hidden rounded-2xl border p-6 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.2)] backdrop-blur-2xl transition-all duration-500 hover:shadow-[0_25px_65px_-15px_rgba(0,0,0,0.25)] md:flex-row md:p-8">
                    <div className="w-full flex-1">
                        <label className="font-label text-on-surface-variant mb-2 ml-1 block text-[10px] font-bold uppercase tracking-[0.2em]">
                            Location
                        </label>
                        <div className="group relative">
                            <span className="material-symbols-outlined text-on-surface-variant group-focus-within:text-accent-gold absolute top-1/2 left-4 -translate-y-1/2 transition-colors">
                                location_on
                            </span>
                            <input
                                className="bg-surface/80 border-surface-container-highest text-accent-gold focus:ring-accent-gold/20 focus:border-accent-gold focus:bg-surface-container-lowest placeholder:text-on-surface-variant/60 w-full rounded-xl border py-4 pr-4 pl-12 font-medium transition-all focus:ring-2"
                                placeholder="City, Neighborhood, or Zip"
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="w-full md:w-64">
                        <label className="font-label text-on-surface-variant mb-2 ml-1 block text-[10px] font-bold uppercase tracking-[0.2em]">
                            Price Range
                        </label>
                        <div className="group relative">
                            <span className="material-symbols-outlined text-on-surface-variant group-focus-within:text-accent-gold absolute top-1/2 left-4 -translate-y-1/2 transition-colors">
                                payments
                            </span>
                            <select
                                className="bg-surface/80 border-surface-container-highest text-on-surface focus:ring-accent-gold/20 focus:border-accent-gold focus:bg-surface-container-lowest w-full cursor-pointer appearance-none rounded-xl border py-4 pr-4 pl-12 font-medium transition-all focus:ring-2"
                                value={priceRange}
                                onChange={(e) => setPriceRange(e.target.value)}
                            >
                                <option value="any">Any Price</option>
                                <option value="1-5">$1M - $5M</option>
                                <option value="5-10">$5M - $10M</option>
                                <option value="10+">$10M+</option>
                            </select>
                            <span className="material-symbols-outlined text-on-surface-variant pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-sm">
                                expand_more
                            </span>
                        </div>
                    </div>
                    <div className="w-full md:w-64">
                        <label className="font-label text-on-surface-variant mb-2 ml-1 block text-[10px] font-bold uppercase tracking-[0.2em]">
                            Property Type
                        </label>
                        <div className="group relative">
                            <span className="material-symbols-outlined text-on-surface-variant group-focus-within:text-accent-gold absolute top-1/2 left-4 -translate-y-1/2 transition-colors">
                                domain
                            </span>
                            <select
                                className="bg-surface/80 border-surface-container-highest text-on-surface focus:ring-accent-gold/20 focus:border-accent-gold focus:bg-surface-container-lowest w-full cursor-pointer appearance-none rounded-xl border py-4 pr-4 pl-12 font-medium transition-all focus:ring-2"
                                value={propertyType}
                                onChange={(e) => setPropertyType(e.target.value)}
                            >
                                <option value="all">All Types</option>
                                <option value="Estate">Estate</option>
                                <option value="Penthouse">Penthouse</option>
                                <option value="Villa">Villa</option>
                            </select>
                            <span className="material-symbols-outlined text-on-surface-variant pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-sm">
                                expand_more
                            </span>
                        </div>
                    </div>
                    {/* View Switcher */}

                </div>

            </section>
            <div className="mb-10 flex justify-end ">
                <div
                    className="bg-gray-500 animate-in flex gap-2 rounded-full p-2 duration-300"
                    onClick={() => handleView()}
                >
                    <span
                        className={`material-symbols-outlined text-surface cursor-pointer rounded-full p-2 transition-all duration-300 ${view === 'list' ? 'bg-primary' : ''}`}
                    >
                        list
                    </span>
                    <span
                        className={`material-symbols-outlined text-surface cursor-pointer rounded-full p-2 transition-all duration-300 ${view === 'map' ? 'bg-primary' : ''}`}
                    >
                        map
                    </span>
                </div>
            </div>


            {isLoading && (
                <div className="text-on-surface-variant col-span-12 py-20 text-center italic">
                    Curation of architectural assets in progress...
                </div>
            )}

            {!isLoading && filteredProperties.length === 0 && (
                <div className="text-on-surface-variant col-span-12 py-20 text-center italic">
                    No architectural assets match your criteria.
                </div>
            )}

            {view === 'list' ? (
                <div className="grid grid-cols-2 gap-10">
                    {filteredProperties.map((property) => (
                        <article
                            key={property.id}
                            className="bg-surface-container-lowest border-surface-container-low group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border shadow-sm transition-all duration-500 hover:shadow-xl"
                        >
                            <div className="relative h-[24rem] overflow-hidden">
                                <div className="bg-primary/10 pointer-events-none absolute inset-0 z-10 transition-colors duration-500 group-hover:bg-transparent "></div>
                                <img
                                    alt={property.Address}
                                    className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                                    src={
                                        property.Image ||
                                        'https://lh3.googleusercontent.com/aida-public/AB6AXuBvi9rQY_pI1ns8oGW8qjLBISGMJWwjUTMy7u0qRViODTQm4LiPYM3XAzPVy7hB_VJYFbJW8z4Pw0EKj9jSkAzB56HRjubLHe1WStH9wgG2_4kndQ-R3LvaGLv-kIwb2tfdIHkwT_GcqoScH7C3uSNfx6B976jN7jbTp2kfTPrxBpaeGG31fkq3Z6XtyaT_DT95VTjjZobfiTAwXkyrzugccDA1D0Hc1RbnLG-37fzthx0443dOwsnkf3jfezEw62LJd2bbhaU_2s26'
                                    }
                                />
                                <div className="bg-surface-container-lowest/90 text-on-surface border-surface-container-low absolute top-6 left-6 z-20 flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold shadow-sm backdrop-blur-md">
                                    <span className="relative flex h-2 w-2">
                                        <span className="bg-accent-gold absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"></span>
                                        <span className="bg-accent-gold relative inline-flex h-2 w-2 rounded-full"></span>
                                    </span>
                                    Verified Listing
                                </div>
                            </div>
                            <div className="bg-surface-container-lowest relative z-20 flex flex-col justify-between p-8 md:p-10">
                                <div className="mb-8 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
                                    <div>
                                        <div className="font-headline text-on-surface mb-2 flex items-baseline text-4xl font-extrabold tracking-tighter">
                                            {formatNumber(Number(property.Price))}
                                            <span className="ml-4 text-on-surface-variant text-2xl font-medium">
                                                {property.PriceUnit}
                                            </span>
                                        </div>
                                        <div className="text-on-surface-variant text-xl line-clamp-1 font-medium">
                                            {property.Address}, {property.Township}
                                        </div>
                                    </div>
                                    <div className="flex gap-3">
                                        <button className="border-surface-container-highest text-on-surface-variant hover:bg-surface-container hover:text-on-surface flex h-12 w-12 items-center justify-center rounded-full border transition-colors">
                                            <span className="material-symbols-outlined italic">
                                                favorite
                                            </span>
                                        </button>
                                        <Link
                                            to={`/properties/${property.id}`}
                                            className="bg-primary text-on-primary hover:bg-primary-container flex h-12 w-12 items-center justify-center rounded-full transition-colors"
                                        >
                                            <span className="material-symbols-outlined">
                                                arrow_forward
                                            </span>
                                        </Link>
                                    </div>
                                </div>
                                <div className="border-surface-container grid grid-cols-3 gap-6 border-t pt-8">
                                    <div className="flex flex-col gap-1">
                                        <span className="text-on-surface-variant font-label text-sm tracking-wider uppercase">
                                            Bedrooms
                                        </span>
                                        <span className="font-headline text-on-surface flex items-center gap-2 text-2xl font-bold">
                                            {property.Bedrooms}
                                        </span>
                                    </div>
                                    <div className="border-surface-container flex flex-col gap-1 border-l pl-6">
                                        <span className="text-on-surface-variant font-label text-sm tracking-wider uppercase">
                                            Bathrooms
                                        </span>
                                        <span className="font-headline text-on-surface flex items-center gap-2 text-2xl font-bold">
                                            {property.Bathrooms}
                                        </span>
                                    </div>
                                    <div className="border-surface-container flex flex-col gap-1 border-l pl-6">
                                        <span className="text-on-surface-variant font-label text-sm tracking-wider uppercase">
                                            Area
                                        </span>
                                        <span className="font-headline text-on-surface flex items-center gap-2 text-2xl font-bold">
                                            {property.Area}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            ) : (
                <div className="overflow-hidden rounded-2xl border shadow-xl">
                    {isClient && (
                        <Suspense
                            fallback={
                                <div className="bg-surface-container-low flex h-[600px] items-center justify-center">
                                    Loading Map...
                                </div>
                            }
                        >
                            <PropertyMap properties={filteredProperties as any} />
                        </Suspense>
                    )}
                </div>
            )}
        </div>
    )
}
