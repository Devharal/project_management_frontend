"use client";
import { SidebarModule } from "@/components/flow-builder/components/blocks/sidebar/sidebar-module";
import { FlowBuilder } from "@/components/flow-builder/flow-builder";
import { useFlowStore } from "@/stores/flow-store";
import { getWorkflow } from "@/services/get-workflow";
import { ReactFlowProvider } from "@xyflow/react";
import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

export const FlowBuilderPage = ({ boardId }: { boardId: string }) => {
  const setWorkflow = useFlowStore((s) => s.actions.setWorkflow);

  const { data: workflow, isLoading } = useQuery({
    queryKey: ["workflow", boardId],
    queryFn: () => getWorkflow(boardId),
    staleTime: 0,
  });

  useEffect(() => {
    if (workflow) setWorkflow(workflow);
  }, [workflow, setWorkflow]);

  if (isLoading) {
    return (
      <div className="h-dvh w-full flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <ReactFlowProvider>
      <div className="flex flex-col h-dvh">
        <div className="flex grow divide-x divide-card-foreground/10">
          <div className="grow bg-card md:bg-transparent">
            <FlowBuilder />
          </div>
          <SidebarModule />
        </div>
      </div>
    </ReactFlowProvider>
  );
};
