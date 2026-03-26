export interface Service {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  price: number;
  rating: number;
  imageUrl: string;
}

export interface ServiceFilters {
  location?: string;
  category?: string;
  search?: string;
}