export type Comment = {
  id: number | string;
  userName: string;
  userAvatar: string | null;
  content: string;
  createdAt: string;
  likes?: number;
  replies?: Comment[];
};
