export type Asset = {
  id: string;
  name: string;
  mime: string;
  size: number;
  isImage: boolean;
  thumbKey?: string | null;
  status: "ACTIVE" | "EXPIRED" | "DELETED";
  createdAt: string;
  _count?: { shares: number }; // 👈
};
