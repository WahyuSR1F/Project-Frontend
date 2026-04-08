'use client'

export default function ProductCard({ product }) {
  const { title, price, category, images } = product

  // API kadang return URL dalam format ["url"] sebagai string, sanitize dulu
  const rawImage = images?.[0] || 'https://placehold.co/600x400'
  const cleanImage = rawImage.replace(/[\[\]"]/g, '').split(',')[0].trim()

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-200 flex flex-col">

      {/* Image */}
      <div className="aspect-video overflow-hidden bg-gray-50">
        <img
          src={cleanImage}
          alt={title}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = 'https://placehold.co/600x400'
          }}
        />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        {/* Category badge */}
        <span className="inline-block text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded-full mb-2 font-medium w-fit">
          {category?.name || 'Uncategorized'}
        </span>

        {/* Title */}
        <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 mb-auto">
          {title}
        </h3>

        {/* Price */}
        <p className="text-lg font-bold text-gray-900 mt-3">
          ${price.toLocaleString()}
        </p>
      </div>

    </div>
  )
}