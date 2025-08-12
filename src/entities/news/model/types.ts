export interface News {
  id: number;
  title: string;
  body: string;
  tags: string[];
  reactions: {
    likes: number;
    dislikes: number;
  };
  views: number;
  userId: number;
}

export interface NewsState {
  news: News[];
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  skip: number;
}

export interface NewsCardProps {
  news: News;
}

export interface NewsModalProps {
  open: boolean;
  onClose: () => void;
  news: News;
}
