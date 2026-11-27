/** Hard-coded demo reviews — no review backend in this showcase. */
interface DemoReview {
  name: string;
  rating: number;
  date: string;
  text: string;
}

export const DEMO_REVIEWS: DemoReview[] = [
  { name: 'Alexandre M.', rating: 5, date: 'March 2026',    text: 'Exceptional quality. The movement is smooth and the dial is even more beautiful in person. Packaging was impeccable.' },
  { name: 'Sophie L.',    rating: 5, date: 'February 2026', text: 'Arrived faster than expected, fully authenticated. Exactly as described. Will definitely order again.' },
  { name: 'James C.',     rating: 4, date: 'January 2026',  text: 'Great piece at a fair price. Strap is comfortable and the clasp is solid. Highly recommend.' },
];
