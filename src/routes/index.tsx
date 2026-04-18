import { createFileRoute } from '@tanstack/react-router'
import { prisma } from '#/db'
import { createServerFn, useServerFn } from '@tanstack/react-start'
import { useQuery } from '@tanstack/react-query'


const getPropertiesForHome = createServerFn({ method: "GET" }).handler(() => {
  return prisma.property.findMany({take:3});
})
// const getPropertiesFn = useServerFn(getProperties);

export const Route = createFileRoute('/')({
  component: App,
  loader: () => {
    return getPropertiesForHome()  

  },
})

function App() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['properties'],
    queryFn: () => getPropertiesForHome(),
  })
  // console.log(data);
  const properties = data?.flatMap((item) => item)
  // console.log(properties);
  return (
    <div className="bg-surface text-on-surface font-body selection:bg-accent-gold antialiased selection:text-white">
      <header className="relative flex min-h-[921px] flex-col justify-center pt-20">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            alt="hero background"
            className="h-full w-full scale-100 transform object-fill"
            data-alt="ultra high end modern architectural villa at dusk, vast glass panels, sharp geometric lines, infinity edge pool reflecting subtle dramatic lighting, cinematic, 8k resolution, photorealistic"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEupR2D5wGJrBqdT_CDDUOEY6Pa3pNcVPUiVx7gLOIaQ3YbQnyfpolIl0ncsOyLCkjkONXDccTTJlzhWy13TGhowEDk5Ksh-qDG2u_UyygALiMmRW061dn9-wIPVtOb61_PqVS_6AkNjlsdiUtds40zpVIODEFmWl1n4u08y95jfOKqTu5vGt9yFFRg-4XFtt-NDXbsXU8iO-8-FNdhwUpUVIi1T3rFpO2CCgcGzS5tLEnzP02qeS1yWgORDQFNVi_f-IaZyHP0p6x"
          />
          <div className="from-primary/95 via-primary/60 absolute inset-0 bg-linear-to-t to-transparent"></div>
          <div className="from-primary/80 absolute inset-0 bg-linear-to-r to-transparent"></div>
        </div>
        <div className="relative z-10 mx-auto w-full max-w-screen-2xl px-8 pb-32">
          <div className="max-w-4xl">
            <h1 className="font-headline text-on-primary mb-8 text-6xl leading-[1.05] font-extrabold tracking-tighter md:text-8xl">
              Curated. Stable.
              <br />
              <span className="bg-linear-to-r from-[#C5A059] to-[#F4EBD0] bg-clip-text text-transparent">
                Undeniable.
              </span>
            </h1>
            <p className="text-on-primary-container font-body mb-16 max-w-2xl text-xl leading-relaxed font-light md:text-3xl">
              Enter the vault of exclusive architectural assets.
              Precision-vetted for the discerning collector.
            </p>
          </div>
        </div>
      </header>
      <section className="relative z-20 mx-auto -mt-32 max-w-screen-2xl px-8">
        <div className="bg-surface-container-lowest/90 border-surface-container/30 relative flex flex-col items-end gap-5 overflow-hidden rounded-2xl border p-6 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.2)] backdrop-blur-2xl transition-all duration-500 hover:shadow-[0_25px_65px_-15px_rgba(0,0,0,0.25)] md:flex-row md:p-8">
          <div className="w-full flex-1">
            <label className="font-label text-on-surface-variant mb-2 ml-1 block text-[10px] font-bold tracking-[0.2em] uppercase">
              Location
            </label>
            <div className="group relative">
              <span className="material-symbols-outlined text-on-surface-variant group-focus-within:text-accent-gold absolute top-1/2 left-4 -translate-y-1/2 transition-colors">
                location_on
              </span>
              <input
                className="bg-surface/80 border-surface-container-highest text-on-surface focus:ring-accent-gold/20 focus:border-accent-gold focus:bg-surface-container-lowest placeholder:text-on-surface-variant/60 w-full rounded-xl border py-4 pr-4 pl-12 font-medium transition-all focus:ring-2"
                placeholder="City, Neighborhood, or Zip"
                type="text"
              />
            </div>
          </div>
          <div className="w-full md:w-64">
            <label className="font-label text-on-surface-variant mb-2 ml-1 block text-[10px] font-bold tracking-[0.2em] uppercase">
              Price Range
            </label>
            <div className="group relative">
              <span className="material-symbols-outlined text-on-surface-variant group-focus-within:text-accent-gold absolute top-1/2 left-4 -translate-y-1/2 transition-colors">
                payments
              </span>
              <select className="bg-surface/80 border-surface-container-highest text-on-surface focus:ring-accent-gold/20 focus:border-accent-gold focus:bg-surface-container-lowest w-full cursor-pointer appearance-none rounded-xl border py-4 pr-4 pl-12 font-medium transition-all focus:ring-2">
                <option>Any Price</option>
                <option>$1M - $5M</option>
                <option>$5M - $10M</option>
                <option>$10M+</option>
              </select>
              <span className="material-symbols-outlined text-on-surface-variant pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-sm">
                expand_more
              </span>
            </div>
          </div>
          <div className="w-full md:w-64">
            <label className="font-label text-on-surface-variant mb-2 ml-1 block text-[10px] font-bold tracking-[0.2em] uppercase">
              Property Type
            </label>
            <div className="group relative">
              <span className="material-symbols-outlined text-on-surface-variant group-focus-within:text-accent-gold absolute top-1/2 left-4 -translate-y-1/2 transition-colors">
                domain
              </span>
              <select className="bg-surface/80 border-surface-container-highest text-on-surface focus:ring-accent-gold/20 focus:border-accent-gold focus:bg-surface-container-lowest w-full cursor-pointer appearance-none rounded-xl border py-4 pr-4 pl-12 font-medium transition-all focus:ring-2">
                <option>All Types</option>
                <option>Estate</option>
                <option>Penthouse</option>
                <option>Villa</option>
              </select>
              <span className="material-symbols-outlined text-on-surface-variant pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-sm">
                expand_more
              </span>
            </div>
          </div>
          <button className="bg-primary text-on-primary hover:bg-primary-container group flex w-full items-center justify-center gap-2 rounded-xl border border-transparent px-10 py-4 font-semibold transition-all duration-300 hover:shadow-lg md:w-auto">
            <span className="material-symbols-outlined text-[20px] transition-transform duration-300 group-hover:rotate-12">
              search
            </span>
            <span>Explore</span>
          </button>
        </div>
      </section>
      <section className="bg-surface px-8 pt-32 pb-40">
        <div className="mx-auto max-w-screen-2xl">
          <div className="border-surface-container-highest mb-20 flex flex-col items-end justify-between gap-8 border-b pb-8 md:flex-row">
            <div>
              <h2 className="font-label text-accent-gold mb-4 flex items-center gap-2 text-xs font-bold tracking-[0.25em] uppercase">
                <div className="bg-accent-gold h-px w-8"></div>
                Featured Assets
              </h2>
              <h3 className="font-headline text-on-surface text-5xl font-extrabold tracking-tight">
                The Architectural Collection 
              </h3>
            </div>
            <a
              className="text-on-surface-variant hover:text-accent-gold group flex items-center gap-2 font-semibold transition-colors"
              href="#"
            >
              View All Listings
              <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">
                arrow_forward
              </span>
            </a>
          </div>
           
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {isLoading ? (
              <div className="col-span-12 py-20 text-center text-on-surface-variant italic">
                Curation of architectural assets in progress...
              </div>
            ) : (
              <>
                {/* Large Featured Property */}
                {data?.[0] && (
                  <article className="bg-surface-container-lowest border-surface-container-low group relative col-span-1 flex cursor-pointer flex-col overflow-hidden rounded-2xl border shadow-sm transition-all duration-500 hover:shadow-xl md:col-span-8">
                    <div className="relative h-[32rem] overflow-hidden">
                      <div className="bg-primary/10 pointer-events-none absolute inset-0 z-10 transition-colors duration-500 group-hover:bg-transparent"></div>
                      <img
                        alt={data[0].Address}
                        className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvi9rQY_pI1ns8oGW8qjLBISGMJWwjUTMy7u0qRViODTQm4LiPYM3XAzPVy7hB_VJYFbJW8z4Pw0EKj9jSkAzB56HRjubLHe1WStH9wgG2_4kndQ-R3LvaGLv-kIwb2tfdIHkwT_GcqoScH7C3uSNfx6B976jN7jbTp2kfTPrxBpaeGG31fkq3Z6XtyaT_DT95VTjjZobfiTAwXkyrzugccDA1D0Hc1RbnLG-37fzthx0443dOwsnkf3jfezEw62LJd2bbhaU_2s26"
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
                          <div className="font-headline text-on-surface mb-3 text-5xl font-extrabold tracking-tighter">
                            {data[0].Price} {data[0].PriceUnit}
                          </div>
                          <div className="text-on-surface-variant text-xl font-medium">
                            {data[0].Address}, {data[0].Township}
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <button className="border-surface-container-highest text-on-surface-variant hover:bg-surface-container hover:text-on-surface flex h-12 w-12 items-center justify-center rounded-full border transition-colors">
                            <span className="material-symbols-outlined italic">
                              favorite
                            </span>
                          </button>
                          <button className="bg-primary text-on-primary hover:bg-primary-container flex h-12 w-12 items-center justify-center rounded-full transition-colors">
                            <span className="material-symbols-outlined">
                              arrow_forward
                            </span>
                          </button>
                        </div>
                      </div>
                      <div className="border-surface-container grid grid-cols-3 gap-6 border-t pt-8">
                        <div className="flex flex-col gap-1">
                          <span className="text-on-surface-variant font-label text-sm tracking-wider uppercase">
                            Bedrooms
                          </span>
                          <span className="font-headline text-on-surface flex items-center gap-2 text-2xl font-bold">
                            {data[0].Bedrooms}
                          </span>
                        </div>
                        <div className="border-surface-container flex flex-col gap-1 border-l pl-6">
                          <span className="text-on-surface-variant font-label text-sm tracking-wider uppercase">
                            Bathrooms
                          </span>
                          <span className="font-headline text-on-surface flex items-center gap-2 text-2xl font-bold">
                            {data[0].Bathrooms}
                          </span>
                        </div>
                        <div className="border-surface-container flex flex-col gap-1 border-l pl-6">
                          <span className="text-on-surface-variant font-label text-sm tracking-wider uppercase">
                            Square Feet
                          </span>
                          <span className="font-headline text-on-surface flex items-center gap-2 text-2xl font-bold">
                            {data[0].Area}
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                )}

                {/* Sidebar Small Properties */}
                <div className="col-span-1 flex flex-col gap-10 md:col-span-4">
                  {properties?.slice(1, 3).map((property, idx) => (
                    <article
                      key={property.id}
                      className="bg-surface-container-lowest border-surface-container-low group flex flex-1 cursor-pointer flex-col overflow-hidden rounded-2xl border shadow-sm transition-all duration-500 hover:shadow-xl"
                    >
                      <div className="relative h-56 overflow-hidden">
                        <img
                          alt={property.Address}
                          className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                          src={
                            idx === 0
                              ? 'https://lh3.googleusercontent.com/aida-public/AB6AXuAVeSVqsxzYMA_GkL5czYCZOvecOCrKKQgn18flaiMWp91BSIYMb8mHEX_x53zUtMOsRF2RRuMoSZj99i8PeGrFDdshEV9AnR1g93TthRQa8ZI1WGSXXOh-hwoTaP-K_FmjaKrSMIFF3RX5YNz-gPFOVPW6phAPp7bz2DnpYJmEFh76pklUFqIO7RZlJDrXUqwknQY9RBFmUDACkCNWiklfN3Rc0Bw_B04JW3YMnZwXRm77qENz_3_twSzawQvR1jy2an3XOx4Tz1Jc'
                              : 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvvPC4ngHz_enJYhYZdTErbc-dmq9Dhg2WapP8dCUWxC97oini2jawM3kx0iCdIz_hLhKMwbnUvDIcDfpNssrrlooaohY7iwmyA1-02YPHzCvkcumVXVZGjZOm9HenDE5e514OTqrjjvlnNxWb0F7Mh5CJPpqXzx2uDYtcs195hsQdlMA2QFlOahKIh7n6O5GrTMyaSHx4BETKKUkm5ax5wABzYwDdEL35LFQJUhwLXyg2LrxTjlLuuSx-eDCfwS5apNbiwRPPcRsM'
                          }
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between p-8">
                        <div className="mb-8">
                          <div className="font-headline text-on-surface mb-2 text-3xl font-extrabold tracking-tighter">
                            {property.Price.toLocaleString()} {property.PriceUnit}
                          </div>
                          <div className="text-on-surface-variant font-medium">
                            {property.Address}
                          </div>
                        </div>
                        <div className="text-on-surface-variant border-surface-container flex items-center justify-between border-t pt-6 text-sm font-medium">
                          <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-lg">
                              bed
                            </span>{' '}
                            {property.Bedrooms}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-lg">
                              bathtub
                            </span>{' '}
                            {property.Bathrooms}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-lg">
                              square_foot
                            </span>{' '}
                            {property.Area}
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                  {(!properties || properties.length < 2) && !isLoading && (
                    <div className="flex-1 rounded-2xl border border-dashed border-surface-container flex items-center justify-center text-on-surface-variant/40 italic p-10 text-center">
                      Additional listings being appraised...
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        
        </div>
      </section>
    </div>
  )
}
