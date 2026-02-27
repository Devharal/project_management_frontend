import { type Node, type NodeProps, Position } from "@xyflow/react";
import { isEmpty } from "radash";
import { memo, useCallback, useId, useMemo } from "react";
import { BaseNodeData, BuilderNode, RegisterNodeMetadata } from "../../types";

import { getNodeDetail } from "../../utils";
import { useFlowStore } from "@/stores/flow-store";
import { useDeleteNode } from "@/hooks/use-delete-node";
import CustomHandle from "@/components/flow-builder/components/handles/custom-handler";
import UpdateNodePropertyPanel from "../../sidebar/panels/node-properties/property-panels/update-property-panel";
import { useShallow } from "zustand/shallow";
import {
  NodeCard,
  NodeCardContent,
  NodeCardDescription,
  NodeCardFooter,
  NodeCardHeader,
} from "@flow-builder-ui/node-card";

const NODE_TYPE = BuilderNode.UPDATE;

export interface UpdateNodeData extends BaseNodeData {
  title: string;
  content: string;
  date: string;
  author: string;
  updateType: "Progress Update" | "Blocker" | "Milestone" | "General";
}

type UpdateNodeProps = NodeProps<Node<UpdateNodeData, typeof NODE_TYPE>>;

const UPDATE_TYPE_COLORS: Record<string, string> = {
  "Progress Update": "bg-blue-500/10 text-blue-500",
  Blocker: "bg-red-500/10 text-red-500",
  Milestone: "bg-green-500/10 text-green-500",
  General: "bg-gray-500/10 text-gray-500",
};

export function UpdateNode({
  id,
  isConnectable,
  selected,
  data,
}: UpdateNodeProps) {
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
            Update
          </div>

          {isEmpty(data.title) ? (
            <span className="mt-2 text-sm text-card-foreground italic">
              No update title...
            </span>
          ) : (
            <div className="mt-2 space-y-1">
              <div className="text-sm font-semibold">{data.title}</div>
              {data.content && (
                <div className="line-clamp-2 text-xs text-card-foreground/70">
                  {data.content}
                </div>
              )}
              <div className="flex flex-wrap gap-1 mt-1">
                <span
                  className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${UPDATE_TYPE_COLORS[data.updateType] || ""}`}
                >
                  {data.updateType}
                </span>
              </div>
              {data.date && (
                <div className="text-[10px] text-card-foreground/50">
                  {data.date}{data.author ? ` by ${data.author}` : ""}
                </div>
              )}
            </div>
          )}
        </div>

        <NodeCardDescription description="Project update or status report" />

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

export const metadata: RegisterNodeMetadata<UpdateNodeData> = {
  type: NODE_TYPE,
  node: memo(UpdateNode),
  detail: {
    icon: "mynaui:notification-solid",
    title: "Update",
    description: "Log project updates, blockers, and milestones.",
    gradientColor: "orange",
  },
  connection: {
    inputs: 1,
    outputs: 1,
  },
  defaultData: {
    title: "",
    content: "",
    date: "",
    author: "",
    updateType: "General",
  },
  propertyPanel: UpdateNodePropertyPanel,
};
