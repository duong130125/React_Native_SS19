import { ApiResponse } from "../types/article-category";
import { Comment } from "../types/comment";
import axiosInstance from "../utils/axiosInstance";

export async function getCommentsByArticleId(articleId: string | number) {
  const response = await axiosInstance.get<ApiResponse<Comment[]>>(
    `articles/comments/${articleId}`
  );
  return response.data.data || [];
}
