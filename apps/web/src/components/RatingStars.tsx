import { Star } from 'lucide-react'

export default function RatingStars({ rating }: { rating: number }) {
  return (
    <div className="flex">
      {[1, 2, 3, 4, 5].map((star, index) => {
        const isFull = rating >= star
        const isHalf = rating >= star - 0.5 && rating < star

        return (
          <span key={index} className="relative cursor-pointer">
            <Star className="size-3.5 text-[var(--border-subtle)]" />
            {isFull && (
              <Star className="absolute top-0 left-0 size-3.5 fill-[var(--rating-star)] text-[var(--rating-star)]" />
            )}
            {isHalf && (
              <Star
                className="absolute top-0 left-0 size-3.5 fill-[var(--rating-star)] text-[var(--rating-star)]"
                style={{ clipPath: 'inset(0 50% 0 0)' }}
              />
            )}
          </span>
        )
      })}
    </div>
  )
}
