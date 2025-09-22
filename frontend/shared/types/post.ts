export interface Post {
  _id: string;
  title: string;
  content: string;
  author: {
    _id: string;
    username: string;
  };
  published: boolean;
  createdAt: string;
  updatedAt: string;
}
