import { type Node, type NodeProps, Position } from "@xyflow/react";
import { isEmpty } from "radash";
import { memo, useCallback, useId, useMemo } from "react";
import { BaseNodeData, BuilderNode, RegisterNodeMetadata } from "../../types";

import { getNodeDetail } from "../../utils";
import { useFlowStore } from "@/stores/flow-store";
import { useDeleteNode } from "@/hooks/use-delete-node";
import CustomHandle from "@/components/flow-builder/components/handles/custom-handler";
import ProjectNodePropertyPanel from "../../sidebar/panels/node-properties/property-panels/project-property-panel";
import { useShallow } from "zustand/shallow";
import {
  NodeCard,
  NodeCardContent,
  NodeCardDescription,
  NodeCardFooter,
  NodeCardHeader,
} from "@flow-builder-ui/node-card";

const NODE_TYPE = BuilderNode.PROJECT;

export interface ProjectNodeData extends BaseNodeData {
  projectName: string;
  description: string;
  status: "Not Started" | "In Progress" | "On Hold" | "Completed";
  priority: "Low" | "Medium" | "High" | "Critical";
  startDate: string;
  endDate: string;
  progress: number;
}

type ProjectNodeProps = NodeProps<Node<ProjectNodeData, typeof NODE_TYPE>>;

const STATUS_COLORS: Record<string, string> = {
  "Not Started": "bg-gray-500/10 text-gray-500",
  "In Progress": "bg-blue-500/10 text-blue-500",
  "On Hold": "bg-yellow-500/10 text-yellow-500",
  Completed: "bg-green-500/10 text-green-500",
};

const PRIORITY_COLORS: Record<string, string> = {
  Low: "bg-slate-500/10 text-slate-500",
  Medium: "bg-blue-500/10 text-blue-500",
  High: "bg-orange-500/10 text-orange-500",
  Critical: "bg-red-500/10 text-red-500",
};

export function ProjectNode({
  id,
  isConnectable,
  selected,
  data,
}: ProjectNodeProps) {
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
            Project Details
          </div>

          {isEmpty(data.projectName) ? (
            <span className="mt-2 text-sm text-card-foreground italic">
              No project name...
            </span>
          ) : (
            <div className="mt-2 space-y-2">
              <div className="text-sm font-semibold">{data.projectName}</div>
              {data.description && (
                <div className="line-clamp-2 text-xs text-card-foreground/70">
                  {data.description}
                </div>
              )}
              <div className="flex flex-wrap gap-1">
                <span
                  className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${STATUS_COLORS[data.status] || ""}`}
                >
                  {data.status}
                </span>
                <span
                  className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${PRIORITY_COLORS[data.priority] || ""}`}
                >
                  {data.priority}
                </span>
              </div>
              {data.progress > 0 && (
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] text-card-foreground/60">
                    <span>Progress</span>
                    <span>{data.progress}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-card-foreground/10">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all"
                      style={{ width: `${data.progress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <NodeCardDescription description="Track project status and progress" />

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

export const metadata: RegisterNodeMetadata<ProjectNodeData> = {
  type: NODE_TYPE,
  node: memo(ProjectNode),
  detail: {
    icon: "mynaui:folder-solid",
    title: "Project",
    description:
      "Track project details, status, priority, and progress.",
    gradientColor: "emerald",
  },
  connection: {
    inputs: 1,
    outputs: 1,
  },
  defaultData: {
    projectName: "",
    description: "",
    status: "Not Started",
    priority: "Medium",
    startDate: "",
    endDate: "",
    progress: 0,
  },
  propertyPanel: ProjectNodePropertyPanel,
};
