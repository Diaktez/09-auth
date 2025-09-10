export type RegisterRequest = {
  email: string;
  password: string;
};

export type User = {
  avatar: string;
  id: string;
  email: string;
  username?: string;
  createdAt: Date;
  updatedAt: Date;
};
