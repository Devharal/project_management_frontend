import { type Node, type NodeProps, Position } from "@xyflow/react";
import { isEmpty } from "radash";
import { memo, useCallback, useId, useMemo } from "react";
import { BaseNodeData, BuilderNode, RegisterNodeMetadata } from "../../types";

import { getNodeDetail } from "../../utils";
import { useFlowStore } from "@/stores/flow-store";
import { useDeleteNode } from "@/hooks/use-delete-node";
import CustomHandle from "@/components/flow-builder/components/handles/custom-handler";
import IssueNodePropertyPanel from "../../sidebar/panels/node-properties/property-panels/issue-property-panel";
import { useShallow } from "zustand/shallow";
import {
  NodeCard,
  NodeCardContent,
  NodeCardDescription,
  NodeCardFooter,
  NodeCardHeader,
} from "@flow-builder-ui/node-card";

const NODE_TYPE = BuilderNode.ISSUE;

export interface IssueNodeData extends BaseNodeData {
  title: string;
  description: string;
  severity: "Low" | "Medium" | "High" | "Critical";
  status: "Open" | "In Progress" | "Resolved" | "Closed";
  assignee: string;
  reportedDate: string;
}

type IssueNodeProps = NodeProps<Node<IssueNodeData, typeof NODE_TYPE>>;

const SEVERITY_COLORS: Record<string, string> = {
  Low: "bg-slate-500/10 text-slate-500",
  Medium: "bg-yellow-500/10 text-yellow-500",
  High: "bg-orange-500/10 text-orange-500",
  Critical: "bg-red-500/10 text-red-500",
};

const ISSUE_STATUS_COLORS: Record<string, string> = {
  Open: "bg-blue-500/10 text-blue-500",
  "In Progress": "bg-yellow-500/10 text-yellow-500",
  Resolved: "bg-green-500/10 text-green-500",
  Closed: "bg-gray-500/10 text-gray-500",
};

export function IssueNode({
  id,
  isConnectable,
  selected,
  data,
}: IssueNodeProps) {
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
            Issue
          </div>

          {isEmpty(data.title) ? (
            <span className="mt-2 text-sm text-card-foreground italic">
              No issue title...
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
                  className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${SEVERITY_COLORS[data.severity] || ""}`}
                >
                  {data.severity}
                </span>
                <span
                  className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${ISSUE_STATUS_COLORS[data.status] || ""}`}
                >
                  {data.status}
                </span>
              </div>
              {data.assignee && (
                <div className="text-[10px] text-card-foreground/50">
                  Assigned to: {data.assignee}
                </div>
              )}
            </div>
          )}
        </div>

        <NodeCardDescription description="Track bugs, issues, and blockers" />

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

export const metadata: RegisterNodeMetadata<IssueNodeData> = {
  type: NODE_TYPE,
  node: memo(IssueNode),
  detail: {
    icon: "mynaui:danger-triangle-solid",
    title: "Issue",
    description: "Track bugs, issues, and blockers with severity levels.",
    gradientColor: "red",
  },
  connection: {
    inputs: 1,
    outputs: 1,
  },
  defaultData: {
    title: "",
    description: "",
    severity: "Medium",
    status: "Open",
    assignee: "",
    reportedDate: "",
  },
  propertyPanel: IssueNodePropertyPanel,
};
