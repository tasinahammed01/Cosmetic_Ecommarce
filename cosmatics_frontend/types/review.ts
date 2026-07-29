export type ProductReview = {
  id: string;
  productSlug: string;
  reviewer: string;
  date: string;
  rating: number;
  title: string;
  body: string;
  verified: boolean;
  variant?: string;
};
