import { api } from "@/lib/api";

export const deleteWorkflow = async (id: string): Promise<void> => {
  await api.delete(`/boards/${id}`);
};
