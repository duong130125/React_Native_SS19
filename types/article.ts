export type Article = {
  id: number | string;
  title: string;
  content?: string;
  image: string | null;
  categoryId?: number;
  authorId?: number;
  authorName?: string | null;
  authorAvatar?: string | null;
  createdAt: string;
  updatedAt?: string;
};
