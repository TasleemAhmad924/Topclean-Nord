/**
 * Google reviews via the Places API (New) – Place Details.
 *
 * Needs two server-side environment variables (Vercel → Settings → Environment Variables):
 *   GOOGLE_PLACES_API_KEY  API key with "Places API (New)" enabled, restricted to that API
 *   GOOGLE_PLACE_ID        Place ID of the Google Business Profile (starts with "ChIJ…")
 *
 * Without them, or when Google does not answer, `getGoogleReviews()` returns `null`
 * and the homepage shows the fallback quote from `lib/reviews.ts`.
 *
 * The response is fetched at most once a day (`revalidate`), which keeps the
 * request count far below Google's free monthly quota. Google returns up to five
 * reviews ("most relevant"); we never change their text. Each card shows the author's
 * name with a link to their profile and Google's report link, as the Places API policies require.
 */

const ENDPOINT = "https://places.googleapis.com/v1/places/";
const FIELDS = ["rating", "userRatingCount", "googleMapsUri", "googleMapsLinks", "reviews"].join(",");
const ONE_DAY = 60 * 60 * 24;

export type GoogleReview = {
  id: string;
  rating: number;
  text: string;
  relativeTime: string;
  publishTime: string;
  /** Google's "report this review" link – must be shown with each review (Places API policies). */
  flagUri?: string;
  author: { name: string; uri?: string };
};

export type GoogleReviewData = {
  rating: number;
  count: number;
  reviewsUrl: string;
  writeReviewUrl?: string;
  reviews: GoogleReview[];
};

type PlacesReview = {
  name?: string;
  rating?: number;
  text?: { text?: string };
  originalText?: { text?: string };
  relativePublishTimeDescription?: string;
  publishTime?: string;
  flagContentUri?: string;
  authorAttribution?: { displayName?: string; uri?: string };
};

type PlacesResponse = {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  googleMapsLinks?: { reviewsUri?: string; writeAReviewUri?: string; placeUri?: string };
  reviews?: PlacesReview[];
};

export async function getGoogleReviews(): Promise<GoogleReviewData | null> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  // Google-Unternehmensprofil „Top Clean Gebäudeservice GmbH“; the Place ID is not secret.
  const placeId = process.env.GOOGLE_PLACE_ID || "ChIJ-YCOFQ6b4iMRV00EQaZ1sTc";
  if (!key || !placeId) return null;

  try {
    const response = await fetch(`${ENDPOINT}${encodeURIComponent(placeId)}?languageCode=de&regionCode=DE`, {
      headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": FIELDS },
      next: { revalidate: ONE_DAY, tags: ["google-reviews"] },
    });
    if (!response.ok) {
      console.error(`Google Places: ${response.status} ${response.statusText}`);
      return null;
    }

    const data = (await response.json()) as PlacesResponse;
    const reviewsUrl = data.googleMapsLinks?.reviewsUri ?? data.googleMapsUri;
    if (!data.rating || !data.userRatingCount || !reviewsUrl) return null;

    const reviews = (data.reviews ?? [])
      .map((review, index): GoogleReview | null => {
        const text = (review.originalText?.text ?? review.text?.text ?? "").trim();
        const name = review.authorAttribution?.displayName;
        if (!text || !name || !review.rating) return null;
        return {
          id: review.name ?? `review-${index}`,
          rating: review.rating,
          text,
          relativeTime: review.relativePublishTimeDescription ?? "",
          publishTime: review.publishTime ?? "",
          flagUri: review.flagContentUri,
          // Author photos are left out on purpose: loading them from Google in the visitor's
          // browser would send the visitor's IP address to Google without consent.
          author: { name, uri: review.authorAttribution?.uri },
        };
      })
      .filter((review): review is GoogleReview => review !== null);

    return {
      rating: data.rating,
      count: data.userRatingCount,
      reviewsUrl,
      writeReviewUrl: data.googleMapsLinks?.writeAReviewUri,
      reviews,
    };
  } catch (error) {
    console.error("Google Places: request failed", error);
    return null;
  }
}

export function formatRating(rating: number) {
  return new Intl.NumberFormat("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(rating);
}
