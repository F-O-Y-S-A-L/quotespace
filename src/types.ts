export type Quote = {
  id: string;
  text: string;
  author: string;
  category: string;
  isFavorite: boolean;
  createdAt: number;
  creatorId?: string;
};
