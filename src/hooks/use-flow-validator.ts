import {
  getConnectedEdges,
  useReactFlow,
} from "@xyflow/react";
import { useCallback, useState } from "react";

export function useFlowValidator(
  onValidate?: (isValid: boolean) => void | Promise<void>
): [boolean, () => void] {
  const [isValidating, setIsValidating] = useState(false);
  const { getNodes, getEdges } = useReactFlow();

  const validate = useCallback(async () => {
    setIsValidating(true);

    await new Promise((resolve) => setTimeout(resolve, 300));

    const nodes = getNodes();
    const edges = getEdges();
    const connectedEdges = getConnectedEdges(nodes, edges);

    // Check for lone nodes (nodes with no connections at all)
    const loneNodes = nodes.filter((node) => {
      const nodeEdges = connectedEdges.filter(
        (e) => e.source === node.id || e.target === node.id
      );
      return nodeEdges.length === 0;
    });

    const isValid = nodes.length === 0 || loneNodes.length === 0;

    onValidate?.(isValid);

    setIsValidating(false);
  }, [getNodes, getEdges, onValidate]);

  return [isValidating, validate];
}
