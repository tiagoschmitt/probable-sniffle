export interface Task {
  id: string;
  userId: string;
  title?: string;
  description?: string;
  status: "pending" | "in-progress" | "completed";
  createdAt: number;
  updatedAt: number;
}
