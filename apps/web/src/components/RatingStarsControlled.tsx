import { Star } from 'lucide-react'
import { Dispatch, SetStateAction } from 'react'

export default function RatingStarsControlled({ rating, setRating, setRatingHover, ratingHover }: { rating: number, setRating: Dispatch<SetStateAction<number>>, setRatingHover: Dispatch<SetStateAction<number>>, ratingHover: number }) {
  function handleRatingChange(e: React.MouseEvent, starValue: number) {
    const { left, width } = (e.currentTarget as HTMLElement).getBoundingClientRect()
    const x = e.clientX - left
    const isHalf = x < width / 2
    const newRating = isHalf ? starValue - 0.5 : starValue
    setRating(newRating)
  }

  function handleMouseMove(e: React.MouseEvent, starValue: number) {
    const { left, width } = (e.currentTarget as HTMLElement).getBoundingClientRect()
    const x = e.clientX - left
    const isHalf = x < width / 2
    const newHoverRating = isHalf ? starValue - 0.5 : starValue
    setRatingHover(newHoverRating)
  }

  function handleMouseLeave() {
    setRatingHover(0)
  }

  return (
    <div className="flex" onMouseLeave={handleMouseLeave}>
      {[1, 2, 3, 4, 5].map((star, index) => {
        const isFull = (ratingHover || rating) >= star
        const isHalf = (ratingHover || rating) >= star - 0.5 && (ratingHover || rating) < star

        return (
          <span
            key={index}
            onMouseMove={(e) => handleMouseMove(e, star)}
            onClick={(e) => handleRatingChange(e, star)}
            className="relative cursor-pointer transition-transform duration-200 hover:scale-105"
          >
            <Star className="md:size-10 size-6 text-[var(--border-subtle)]" />
            {isFull && (
              <Star className="md:size-10 size-6 absolute top-0 left-0 fill-[var(--rating-star)] text-[var(--rating-star)]" />
            )}
            {isHalf && (
              <Star
                className="md:size-10 size-6 absolute top-0 left-0 fill-[var(--rating-star)] text-[var(--rating-star)]"
                style={{ clipPath: 'inset(0 50% 0 0)' }}
              />
            )}
          </span>
        )
      })}
    </div>
  )
}
