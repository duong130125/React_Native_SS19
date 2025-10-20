export type ArticleCategory = {
  id: number;
  name: string;
  description: string | null;
  image: string;
  articleCount: number;
  createdAt: string;
  updatedAt: string;
};

export type ApiResponse<T> = {
  data: T;
};
