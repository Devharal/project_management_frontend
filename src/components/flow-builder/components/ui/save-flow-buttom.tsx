import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useFlowValidator } from "@/hooks/use-flow-validator";
import { useFlowStore } from "@/stores/flow-store";
import { saveWorkflow } from "@/services/save-workflow";
import { Icon } from "@iconify/react/dist/iconify.js";
import { toast } from "sonner";
import { useShallow } from "zustand/shallow";

export const SaveFlowButton = () => {
  const [workflow] = useFlowStore(useShallow((s) => [s.workflow]));
  const [isSaving, setIsSaving] = useState(false);

  const [isValidating, validateFlow] = useFlowValidator(async (isValid) => {
    if (!isValid) {
      toast.error("Board has issues", {
        description: "Some nodes are not connected. Please check your board.",
      });
      return;
    }

    setIsSaving(true);
    try {
      await saveWorkflow(workflow);
      toast.success("Board saved", {
        description: "Your project board has been saved successfully",
        dismissible: true,
      });
    } catch (err: unknown) {
      toast.error("Save failed", {
        description: err instanceof Error ? err.message : "Could not save board",
      });
    } finally {
      setIsSaving(false);
    }
  });

  return (
    <Button
      onClick={validateFlow}
      disabled={isValidating || isSaving}
      variant={"outline"}
      size={"sm"}
      className=" flex gap-4"
    >
      {isSaving ? (
        <Icon icon="mynaui:loading" className="animate-spin" />
      ) : (
        <Icon icon="fluent:save-28-filled" />
      )}
      Save Board
    </Button>
  );
};
