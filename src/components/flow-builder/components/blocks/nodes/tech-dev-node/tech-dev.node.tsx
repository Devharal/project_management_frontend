import { type Node, type NodeProps, Position } from "@xyflow/react";
import { isEmpty } from "radash";
import { memo, useCallback, useId, useMemo } from "react";
import { BaseNodeData, BuilderNode, RegisterNodeMetadata } from "../../types";

import { getNodeDetail } from "../../utils";
import { useFlowStore } from "@/stores/flow-store";
import { useDeleteNode } from "@/hooks/use-delete-node";
import CustomHandle from "@/components/flow-builder/components/handles/custom-handler";
import TechDevNodePropertyPanel from "../../sidebar/panels/node-properties/property-panels/tech-dev-property-panel";
import { useShallow } from "zustand/shallow";
import {
  NodeCard,
  NodeCardContent,
  NodeCardDescription,
  NodeCardFooter,
  NodeCardHeader,
} from "@flow-builder-ui/node-card";

const NODE_TYPE = BuilderNode.TECH_DEV;

export interface TechDevNodeData extends BaseNodeData {
  title: string;
  description: string;
  techStack: string;
  status: "Planning" | "Development" | "Testing" | "Deployed";
  branch: string;
  repository: string;
}

type TechDevNodeProps = NodeProps<Node<TechDevNodeData, typeof NODE_TYPE>>;

const DEV_STATUS_COLORS: Record<string, string> = {
  Planning: "bg-gray-500/10 text-gray-500",
  Development: "bg-blue-500/10 text-blue-500",
  Testing: "bg-yellow-500/10 text-yellow-500",
  Deployed: "bg-green-500/10 text-green-500",
};

export function TechDevNode({
  id,
  isConnectable,
  selected,
  data,
}: TechDevNodeProps) {
  const meta = useMemo(() => getNodeDetail(NODE_TYPE), []);

  const [showNodePropertiesOf] = useFlowStore(
    useShallow((s) => [s.actions.sidebar.showNodePropertiesOf])
  );
  const sourceHandleId = useId();

  const deleteNode = useDeleteNode();

  const handleDeleteNode = () => {
    deleteNode(id);
  };

  const handleShowNodeProperties = useCallback(() => {
    showNodePropertiesOf({ id, type: NODE_TYPE });
  }, [id, showNodePropertiesOf]);

  return (
    <NodeCard data-selected={selected} onDoubleClick={handleShowNodeProperties}>
      <NodeCardHeader
        icon={meta.icon}
        title={meta.title}
        handleDeleteNode={handleDeleteNode}
        handleShowNodeProperties={handleShowNodeProperties}
        gradientColor={meta.gradientColor}
      />

      <NodeCardContent>
        <div className="flex flex-col p-4">
          <div className="text-xs font-medium text-card-foreground">
            Technical Development
          </div>

          {isEmpty(data.title) ? (
            <span className="mt-2 text-sm text-card-foreground italic">
              No title set...
            </span>
          ) : (
            <div className="mt-2 space-y-1">
              <div className="text-sm font-semibold">{data.title}</div>
              {data.description && (
                <div className="line-clamp-2 text-xs text-card-foreground/70">
                  {data.description}
                </div>
              )}
              <div className="flex flex-wrap gap-1 mt-1">
                <span
                  className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${DEV_STATUS_COLORS[data.status] || ""}`}
                >
                  {data.status}
                </span>
                {data.techStack && (
                  <span className="inline-block rounded-full bg-cyan-500/10 px-2 py-0.5 text-[10px] font-medium text-cyan-500">
                    {data.techStack}
                  </span>
                )}
              </div>
              {data.branch && (
                <div className="text-[10px] text-card-foreground/50 font-mono">
                  {data.branch}
                </div>
              )}
            </div>
          )}
        </div>

        <NodeCardDescription description="Technical development details" />

        <NodeCardFooter nodeId={id} />
      </NodeCardContent>
      <CustomHandle
        type="target"
        id={sourceHandleId}
        position={Position.Left}
        isConnectable={isConnectable}
      />

      <CustomHandle
        type="source"
        id={sourceHandleId}
        position={Position.Right}
        isConnectable={isConnectable}
      />
    </NodeCard>
  );
}

export const metadata: RegisterNodeMetadata<TechDevNodeData> = {
  type: NODE_TYPE,
  node: memo(TechDevNode),
  detail: {
    icon: "mynaui:code",
    title: "Tech Dev",
    description: "Track technical development, branches, and deployments.",
    gradientColor: "cyan",
  },
  connection: {
    inputs: 1,
    outputs: 1,
  },
  defaultData: {
    title: "",
    description: "",
    techStack: "",
    status: "Planning",
    branch: "",
    repository: "",
  },
  propertyPanel: TechDevNodePropertyPanel,
};
