import { getPublishedReviews } from '@/lib/publishedReviews';
import TestimonialsClient from './TestimonialsClient';

/**
 * Real customer reviews only — the ones an admin published from the booking admin.
 * The section is hidden until at least one review is published.
 */
export default async function Testimonials() {
  const reviews = await getPublishedReviews();
  if (!reviews.length) return null;
  return <TestimonialsClient reviews={reviews} />;
}
