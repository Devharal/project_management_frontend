import { Button } from "@/components/ui/button";
import { useFlowValidator } from "@/hooks/use-flow-validator";
import { useFlowStore } from "@/stores/flow-store";
import { Icon } from "@iconify/react/dist/iconify.js";
import { toast } from "sonner";
import { useShallow } from "zustand/shallow";

export const SaveFlowButton = () => {
  const [saveWorkflow] = useFlowStore(
    useShallow((s) => [s.actions.saveWorkflow])
  );

  const [isValidating, validateFlow] = useFlowValidator((isValid) => {
    if (isValid) {
      const workflow = saveWorkflow();
      console.log(workflow);
      toast.success("Board saved", {
        description: "Your project board has been saved successfully",
        dismissible: true,
      });
    } else
      toast.error("Board has issues", {
        description:
          "Some nodes are not connected. Please check your board.",
      });
  });

  return (
    <Button
      onClick={validateFlow}
      disabled={isValidating}
      variant={"outline"}
      size={"sm"}
      className=" flex gap-4"
    >
      <Icon icon="fluent:save-28-filled" /> Save Board
    </Button>
  );
};
