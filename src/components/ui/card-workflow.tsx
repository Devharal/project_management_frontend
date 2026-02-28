"use client";
import { useRouter } from "next/navigation";
import { Button } from "./button";
import { Card, CardHeader } from "./card";
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip";
import { Icon } from "@iconify/react";
import { useFlowStore } from "@/stores/flow-store";
import { deleteWorkflow } from "@/services/delete-workflow";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import type { WorkflowSummary } from "@/services/get-workflows";

export const CardWorkflow = ({ workflow }: { workflow: WorkflowSummary }) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const setWorkflow = useFlowStore((s) => s.actions.setWorkflow);

  const handleOnEdit = () => {
    router.push("/workflow/" + workflow.id);
  };

  const handleDuplicate = () => {
    const newId = crypto.randomUUID();
    router.push("/workflow/" + newId);
    toast.success("Opening new board — save after editing to keep it");
  };

  const handleDelete = async () => {
    try {
      await deleteWorkflow(workflow.id);
      queryClient.invalidateQueries({ queryKey: ["workflows"] });
      toast.success("Board removed");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Could not remove board");
    }
  };

  return (
    <Card className="bg-card-foreground/10 min-h-40 p-0 flex flex-col justify-between">
      <CardHeader className="relative">
        <h1 className="text-card-foreground font-bold">{workflow.name}</h1>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="text-primary absolute right-2 top-0"
              onClick={handleOnEdit}
            >
              <Icon icon="mynaui:edit" className="size-6 text-primary" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="right">
            <p>Edit Board</p>
          </TooltipContent>
        </Tooltip>
      </CardHeader>

      <div className="inline-flex  justify-between items-center gap-2 border-t border-card-foreground/10 w-full">
        <p className="text-card-foreground/60 text-xs p-2">
          Updated:{" "}
          {workflow.updatedAt
            ? new Intl.DateTimeFormat("en-US", {
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
                hour12: false,
              }).format(new Date(workflow.updatedAt))
            : "—"}
        </p>
        <div className="flex items-center p-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" onClick={handleDuplicate}>
                <Icon
                  icon="mynaui:copy"
                  className="size-6 text-card-foreground/70"
                />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">
              <p>Duplicate Board</p>
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="xs" onClick={handleDelete}>
                <Icon icon="mynaui:trash" className="size-6 text-red-500" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">
              <p>Remove Board</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </div>
    </Card>
  );
};
