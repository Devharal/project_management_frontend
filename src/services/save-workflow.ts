import { api } from "@/lib/api";
import type { IFlowState } from "@/stores/flow-store";

export const saveWorkflow = async (
  workflow: IFlowState["workflow"]
): Promise<IFlowState["workflow"]> => {
  return api.put<IFlowState["workflow"]>(`/boards/${workflow.id}`, workflow);
};
