import { useEffect, useRef, useState } from 'react'

export default function ReviewSection() {
  const trackRef = useRef(null)
  const pausedRef = useRef(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [reviews, setReviews] = useState([])
  const [liveAverage, setLiveAverage] = useState(null)
  const [liveRatingCount, setLiveRatingCount] = useState(null)
  const trackReviews = [...reviews, ...reviews]

  useEffect(() => {
    const controller = new AbortController()
    const loadReviews = async () => {
      try {
        const apiBaseUrl = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')
        const response = await fetch(`${apiBaseUrl}/api/reviews?limit=20`, {
          signal: controller.signal,
        })
        if (!response.ok) return
        const data = await response.json()
        if (Array.isArray(data.reviews) && data.reviews.length > 0) {
          setReviews(
            data.reviews.map((review) => ({
              id: review.id,
              name: review.name,
              photoUrl: review.photoUrl,
              rating: Number(review.rating || 5),
              comment: review.comment || '',
            })),
          )
          setLiveAverage(Number(data.averageRating || 0))
          setLiveRatingCount(Number(data.ratingCount || data.reviews.length))
        }
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return
      }
    }
    loadReviews()
    return () => controller.abort()
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track || reviews.length === 0) return undefined

    const scrollReviews = () => {
      if (pausedRef.current) return
      const card = track.firstElementChild
      const cardWidth = card ? card.getBoundingClientRect().width : 320
      const gap = 16
      const resetPoint = (cardWidth + gap) * reviews.length

      if (track.scrollLeft >= resetPoint - 8) {
        track.scrollTo({ left: 0, behavior: 'smooth' })
      } else {
        track.scrollBy({ left: cardWidth + gap, behavior: 'smooth' })
      }
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const interval = reducedMotion ? null : window.setInterval(scrollReviews, 2200)
    return () => {
      if (interval) window.clearInterval(interval)
    }
  }, [reviews.length])

  const average =
    liveAverage && liveAverage > 0
      ? liveAverage.toFixed(1)
      : reviews.length
        ? (reviews.reduce((total, review) => total + review.rating, 0) / reviews.length).toFixed(1)
        : '0.0'
  const ratingCount =
    liveRatingCount && liveRatingCount > 0
      ? liveRatingCount
      : reviews.length

  if (reviews.length === 0) return null

  return (
    <section
      id="reviews"
      className="scroll-mt-[74px] bg-[#e9eddf] py-20 sm:py-24 lg:py-28"
      aria-labelledby="reviews-title"
    >
      <div className="mx-auto w-[min(1180px,calc(100%-48px))] max-[780px]:w-[calc(100%-32px)]">
        <div className="grid items-end gap-6 lg:grid-cols-[1fr_420px]">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#71806a]">
              Patient experiences
            </span>
            <h2
              id="reviews-title"
              className="mt-4 font-serif text-[clamp(32px,5vw,58px)] leading-[1.05] tracking-[-0.035em] text-[#17372f]"
            >
              Reviews from
              <span className="block italic text-[#728168]">our community</span>
            </h2>
          </div>
          <div className="flex items-center gap-4 border-l border-[#17372f]/15 pl-5">
            <span className="font-serif text-[52px] leading-none text-[#17372f]">
              {average}
            </span>
            <div>
              <div className="text-[16px] tracking-[0.08em] text-[#9a8660]" aria-label={`${average} out of 5`}>
                ★★★★★
              </div>
              <p className="mt-1 mb-0 text-[12.5px] text-[#526158]">
                Based on {ratingCount} reviews
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 min-w-0">
          <div
            className="min-w-0 overflow-hidden"
            onMouseEnter={() => { pausedRef.current = true }}
            onMouseLeave={() => { pausedRef.current = false }}
            onTouchStart={() => { pausedRef.current = true }}
            onTouchEnd={() => { pausedRef.current = false }}
            onFocus={() => { pausedRef.current = true }}
            onBlur={() => { pausedRef.current = false }}
          >
            <div
              ref={trackRef}
              onScroll={(event) => {
                const track = event.currentTarget
                const card = track.firstElementChild
                const cardWidth = card ? card.getBoundingClientRect().width : 320
                const cycleWidth = (cardWidth + 16) * reviews.length
                const position = cycleWidth > 0 ? track.scrollLeft % cycleWidth : 0
                setScrollProgress(cycleWidth > 0 ? position / cycleWidth : 0)
              }}
              className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              aria-label="Customer reviews"
            >
            {trackReviews.map((review, index) => (
              <article
                key={`${review.id}-${index}`}
                className="flex min-h-[260px] w-[min(340px,82vw)] shrink-0 snap-start flex-col border border-[#17372f]/10 bg-[#fffdf7] p-6 sm:min-h-[280px] sm:p-7"
              >
                <div
                  className="text-[14px] tracking-[0.08em] text-[#9a8660]"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {'★'.repeat(review.rating)}
                  <span className="text-[#17372f]/15">{'★'.repeat(5 - review.rating)}</span>
                </div>
                <blockquote className="mt-5 mb-0 flex-1 font-serif text-[19px] leading-[1.35] text-[#17372f] sm:text-[22px]">
                  “{review.comment}”
                </blockquote>
                <div className="mt-6 flex items-center gap-3">
                  {review.photoUrl ? (
                    <img
                      src={review.photoUrl}
                      alt=""
                      className="h-10 w-10 shrink-0 rounded-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#17372f]/10 bg-[#e9eddf] text-[12px] font-bold text-[#17372f]"
                      aria-hidden="true"
                    >
                      {review.name
                        .split(' ')
                        .filter(Boolean)
                        .slice(0, 2)
                        .map((part) => part[0])
                        .join('')
                        .toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="m-0 truncate text-[12.5px] font-bold text-[#17372f]">
                      {review.name}
                    </p>
                    <p className="mt-0.5 mb-0 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#71806a]">
                      Google review
                    </p>
                  </div>
                </div>
              </article>
            ))}
            </div>

            <div
              className="relative mt-1 h-[3px] overflow-hidden bg-[#17372f]/10"
              aria-hidden="true"
            >
              <span
                className="absolute top-0 h-full w-[34%] bg-[#17372f] transition-[left] duration-300"
                style={{ left: `${scrollProgress * 66}%` }}
              />
            </div>

            <div className="mt-3 flex items-center justify-between">
              <p className="m-0 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#71806a]">
                Customer feedback
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
