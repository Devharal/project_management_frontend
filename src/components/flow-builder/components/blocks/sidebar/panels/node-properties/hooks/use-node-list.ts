import { useMemo } from "react";

import type { Node } from "@xyflow/react";
import { getNodeDetail } from "@components/flow-builder/components/blocks/utils";

export function useNodeList(nodes: Node[]) {
  return useMemo(() => {
    return nodes.map((n) => ({
      ...n,
      detail: getNodeDetail(n.type),
    }));
  }, [nodes]);
}
