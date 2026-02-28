import { api } from "@/lib/api";

export interface WorkflowSummary {
  id: string;
  name: string;
  updatedAt?: string;
  createdAt?: string;
}

export const getWorkflows = async (): Promise<WorkflowSummary[]> => {
  return api.get<WorkflowSummary[]>("/boards");
};
