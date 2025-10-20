import { Article } from "../types/article";
import { ApiResponse } from "../types/article-category";
import axiosInstance from "../utils/axiosInstance";

export async function getAllArticles() {
  const response = await axiosInstance.get<ApiResponse<Article[]>>(
    "articles/all"
  );
  return response.data.data;
}

export async function getLatestArticles(limit: number = 5) {
  const all = await getAllArticles();
  return (all || [])
    .slice()
    .sort(
      (a, b) =>
        new Date(b.createdAt || 0).getTime() -
        new Date(a.createdAt || 0).getTime()
    )
    .slice(0, limit);
}

export async function getArticleDetail(id: string | number) {
  try {
    const response = await axiosInstance.get<ApiResponse<Article>>(
      `articles/${id}`
    );
    return response.data.data;
  } catch (e) {
    const alt = await axiosInstance.get<ApiResponse<Article>>(
      `articles/detail/${id}`
    );
    return alt.data.data;
  }
}
