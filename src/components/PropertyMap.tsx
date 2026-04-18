import { MapContainer, TileLayer, Marker } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { useState } from 'react'
import { Link } from '@tanstack/react-router'
const icon = "/public/location.png"
// Fix for default marker icons in Leaflet when using build tools
// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    icon,
  iconUrl:
    icon,
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

interface Property {
  id: number
  Address: string
  Township: string
  Latitude: any
  Longitude: any
  Price: string
  PriceUnit: string
  Image: string
  Bedrooms: number
  Bathrooms: number
  Area: string
}

export default function PropertyMap({ properties }: { properties: Property[] }) {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null)

  return (
    <div className="relative h-[600px] w-full overflow-hidden rounded-2xl border bg-surface-container-low shadow-xl">
      <MapContainer
        center={[16.8409, 96.1735]}
        zoom={12}
        scrollWheelZoom={true}
        className="z-10 h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {properties.map((property) => (
          <Marker
            key={property.id}
            position={[
              Number(property.Latitude) || 16.8409,
              Number(property.Longitude) || 96.1735,
            ]}
            eventHandlers={{
              click: () => {
                setSelectedProperty(property)
              },
            }}
          ></Marker>
        ))}
      </MapContainer>

      {/* Premium Bottom Card overlay */}
      {selectedProperty && (
        <div className="animate-in slide-in-from-bottom-95 duration-500 absolute inset-x-0 bottom-6 z-20 flex justify-center px-6">
          <div className="bg-surface-container-lowest/95 border-surface-container-highest relative flex w-full max-w-xl flex-row items-center gap-6 overflow-hidden rounded-3xl border p-4 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] backdrop-blur-xl">
            {/* Close Button */}
            <button
              onClick={() => setSelectedProperty(null)}
              className="bg-surface-container-highest text-on-surface absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-surface-container-low"
            >
              <span className="material-symbols-outlined text-sm">close</span>
            </button>

            {/* Property details */}
            <div className="h-32 w-32 flex-shrink-0 overflow-hidden rounded-2xl">
              <img
                src={
                  selectedProperty.Image ||
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuBvi9rQY_pI1ns8oGW8qjLBISGMJWwjUTMy7u0qRViODTQm4LiPYM3XAzPVy7hB_VJYFbJW8z4Pw0EKj9jSkAzB56HRjubLHe1WStH9wgG2_4kndQ-R3LvaGLv-kIwb2tfdIHkwT_GcqoScH7C3uSNfx6B976jN7jbTp2kfTPrxBpaeGG31fkq3Z6XtyaT_DT95VTjjZobfiTAwXkyrzugccDA1D0Hc1RbnLG-37fzthx0443dOwsnkf3jfezEw62LJd2bbhaU_2s26'
                }
                alt={selectedProperty.Address}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col pr-6">
              <div className="font-headline text-on-surface mb-1 text-2xl font-extrabold tracking-tight">
                {Number(selectedProperty.Price).toLocaleString()} {selectedProperty.PriceUnit}
              </div>
              <div className="text-on-surface-variant line-clamp-1 text-sm font-medium">
                {selectedProperty.Address}, {selectedProperty.Township}
              </div>

              <div className="border-surface-container-low mt-3 flex items-center gap-4 border-t pt-3">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-on-surface-variant text-base">
                    bed
                  </span>
                  <span className="text-on-surface text-sm font-bold">
                    {selectedProperty.Bedrooms}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 border-l px-3">
                  <span className="material-symbols-outlined text-on-surface-variant text-base">
                    bathtub
                  </span>
                  <span className="text-on-surface text-sm font-bold">
                    {selectedProperty.Bathrooms}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 border-l pl-3">
                  <span className="material-symbols-outlined text-on-surface-variant text-base">
                    square_foot
                  </span>
                  <span className="text-on-surface text-sm font-bold">
                    {selectedProperty.Area}
                  </span>
                </div>
              </div>

              <div className="mt-4">
                <Link
                  to={`/properties/${selectedProperty.id}`}
                  className="bg-primary text-on-primary hover:bg-primary-container flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition-all"
                >
                  View Full Asset
                  <span className="material-symbols-outlined text-sm">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
