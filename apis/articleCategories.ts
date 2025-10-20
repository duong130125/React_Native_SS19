import { ApiResponse, ArticleCategory } from "../types/article-category";
import axiosInstance from "../utils/axiosInstance";

export async function getAllArticleCategories() {
  const response = await axiosInstance.get<ApiResponse<ArticleCategory[]>>(
    "article-categories/all"
  );
  return response.data.data;
}
