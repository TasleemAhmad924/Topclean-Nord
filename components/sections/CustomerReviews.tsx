import type { CSSProperties } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { formatRating, getGoogleReviews, type GoogleReview } from "@/lib/googleReviews";
import { reviews as fallbackReviews } from "@/lib/reviews";

/** Cards show reviews from this rating up; the score above always shows the full Google average. */
const MIN_RATING = 4;
const MAX_CARDS = 3;

function Stars({ rating, label }: { rating: number; label: string }) {
  const row = (className: string) => (
    <span className={className} aria-hidden>
      {[0, 1, 2, 3, 4].map((index) => (
        <Star key={index} size={16} strokeWidth={0} fill="currentColor" />
      ))}
    </span>
  );
  return (
    <span className="stars" role="img" aria-label={label} style={{ "--rating": rating } as CSSProperties}>
      {row("stars-base")}
      {row("stars-fill")}
    </span>
  );
}

function ReviewCard({ review }: { review: GoogleReview }) {
  const { author } = review;
  return (
    <figure className="review-card">
      <Stars rating={review.rating} label={`${review.rating} von 5 Sternen`} />
      <blockquote>
        <p>{review.text}</p>
      </blockquote>
      <figcaption>
        <span className="review-card-initial" aria-hidden>
          {author.name.charAt(0)}
        </span>
        <span>
          {author.uri ? (
            <a href={author.uri} target="_blank" rel="noopener noreferrer">
              {author.name}
            </a>
          ) : (
            author.name
          )}
          {review.relativeTime && <small>{review.relativeTime} auf Google</small>}
        </span>
        {review.flagUri && (
          <a className="review-card-flag" href={review.flagUri} target="_blank" rel="noopener noreferrer nofollow">
            Melden
          </a>
        )}
      </figcaption>
    </figure>
  );
}

/** Static quote from lib/reviews.ts until the Google Places API is connected. */
function FallbackReview() {
  const review = fallbackReviews[0];
  if (!review) return null;
  return (
    <section className="review" aria-labelledby="review-title">
      <div className="page-width review-layout">
        <div className="review-label">
          <h2 id="review-title" data-reveal="head">Was Kunden sagen</h2>
          <p className="review-rating">
            <Stars rating={review.rating} label={`${review.rating} von 5 Sternen`} />
            {review.service}
          </p>
        </div>
        <figure className="review-quote" data-reveal="rise">
          <blockquote>„{review.quote}“</blockquote>
          <figcaption>
            {review.author} <span aria-hidden>·</span> {review.location}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export async function CustomerReviews() {
  const google = await getGoogleReviews();
  if (!google) return <FallbackReview />;

  const shown = google.reviews.filter((review) => review.rating >= MIN_RATING).slice(0, MAX_CARDS);
  const rating = formatRating(google.rating);
  const count = `${google.count.toLocaleString("de-DE")} ${google.count === 1 ? "Bewertung" : "Bewertungen"}`;

  return (
    <section className="reviews" aria-labelledby="review-title">
      <div className="page-width">
        <div className="reviews-head">
          <h2 id="review-title" data-reveal="head">
            Was Kunden sagen
          </h2>
          <a className="reviews-score" href={google.reviewsUrl} target="_blank" rel="noopener noreferrer">
            <strong>{rating}</strong>
            <span>
              <Stars rating={google.rating} label={`${rating} von 5 Sternen`} />
              <span>{count} auf Google</span>
            </span>
          </a>
        </div>

        {shown.length > 0 && (
          <ul className="reviews-grid" data-reveal="stagger">
            {shown.map((review) => (
              <li key={review.id}>
                <ReviewCard review={review} />
              </li>
            ))}
          </ul>
        )}

        <p className="reviews-foot">
          <a className="action-link action-link-primary" href={google.reviewsUrl} target="_blank" rel="noopener noreferrer">
            Alle Bewertungen auf Google <ArrowUpRight aria-hidden size={18} strokeWidth={1.75} />
          </a>
          {google.writeReviewUrl && (
            <a className="reviews-write" href={google.writeReviewUrl} target="_blank" rel="noopener noreferrer">
              Bewertung schreiben
            </a>
          )}
          <span className="reviews-source">Quelle: Google Maps</span>
        </p>
      </div>
    </section>
  );
}
