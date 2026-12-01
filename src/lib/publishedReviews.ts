/**
 * Customer reviews that an admin chose to publish in the booking admin
 * (booking.thedivinetarotonline.com/admin → Feedback → "Website par dikhayein").
 * Fetched on the server only, so the browser never calls another domain.
 */
export type PublishedReview = {
  name: string;
  rating: number;
  comment: string;
  reading: string;
  at: number | null;
};

const REVIEWS_URL =
  process.env.REVIEWS_API_URL || 'https://booking.thedivinetarotonline.com/api/reviews';

export async function getPublishedReviews(): Promise<PublishedReview[]> {
  const building = process.env.NEXT_PHASE === 'phase-production-build';
  try {
    const res = await fetch(REVIEWS_URL, {
      next: { revalidate: 300 },
      // The booking app sleeps on the free plan and can take ~a minute to wake up.
      signal: AbortSignal.timeout(building ? 15_000 : 40_000),
    });
    if (!res.ok) throw new Error(`reviews API returned ${res.status}`);
    const data = (await res.json()) as { reviews?: PublishedReview[] };
    return Array.isArray(data.reviews) ? data.reviews : [];
  } catch (err) {
    // During the build, show no reviews rather than failing the deploy.
    // At runtime, throw so Next.js keeps serving the last good page instead of
    // replacing it with one that has no reviews.
    if (building) {
      console.warn('[reviews] could not load published reviews during build:', err);
      return [];
    }
    throw err;
  }
}
