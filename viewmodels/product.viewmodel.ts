export interface ProductViewModel {
  id: number;
  title: string;
  shortTitle: string;
  formattedPrice: string;
  category: string;
  imageUrl?: string;
  ratingStars?: string;
}
