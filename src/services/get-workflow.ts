import { api } from "@/lib/api";
import type { IFlowState } from "@/stores/flow-store";

export const getWorkflow = async (
  id: string
): Promise<IFlowState["workflow"]> => {
  return api.get<IFlowState["workflow"]>(`/boards/${id}`);
};
