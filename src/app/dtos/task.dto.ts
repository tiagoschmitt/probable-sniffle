export interface TaskDTO {
  id?: string;
  userId: string;
  title: string;
  description: string;
  status: "pending" | "in-progress" | "completed";
  createdAt: Date;
  updatedAt: Date;
}
