import { type Node, type NodeProps, Position } from "@xyflow/react";
import { isEmpty } from "radash";
import { memo, useCallback, useId, useMemo } from "react";
import { BaseNodeData, BuilderNode, RegisterNodeMetadata } from "../../types";

import { getNodeDetail } from "../../utils";
import { useFlowStore } from "@/stores/flow-store";
import { useDeleteNode } from "@/hooks/use-delete-node";
import CustomHandle from "@/components/flow-builder/components/handles/custom-handler";
import MeetingNodePropertyPanel from "../../sidebar/panels/node-properties/property-panels/meeting-property-panel";
import { useShallow } from "zustand/shallow";
import {
  NodeCard,
  NodeCardContent,
  NodeCardDescription,
  NodeCardFooter,
  NodeCardHeader,
} from "@flow-builder-ui/node-card";

const NODE_TYPE = BuilderNode.MEETING;

export interface MeetingNodeData extends BaseNodeData {
  title: string;
  date: string;
  time: string;
  location: string;
  agenda: string;
  minutes: string;
  status: "Scheduled" | "In Progress" | "Completed" | "Cancelled";
}

type MeetingNodeProps = NodeProps<Node<MeetingNodeData, typeof NODE_TYPE>>;

const MEETING_STATUS_COLORS: Record<string, string> = {
  Scheduled: "bg-blue-500/10 text-blue-500",
  "In Progress": "bg-yellow-500/10 text-yellow-500",
  Completed: "bg-green-500/10 text-green-500",
  Cancelled: "bg-red-500/10 text-red-500",
};

export function MeetingNode({
  id,
  isConnectable,
  selected,
  data,
}: MeetingNodeProps) {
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
            Meeting Details
          </div>

          {isEmpty(data.title) ? (
            <span className="mt-2 text-sm text-card-foreground italic">
              No meeting title...
            </span>
          ) : (
            <div className="mt-2 space-y-1">
              <div className="text-sm font-semibold">{data.title}</div>
              {(data.date || data.time) && (
                <div className="text-xs text-card-foreground/70">
                  {data.date}
                  {data.date && data.time && " at "}
                  {data.time}
                </div>
              )}
              {data.location && (
                <div className="text-xs text-card-foreground/60">
                  {data.location}
                </div>
              )}
              <span
                className={`inline-block mt-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${MEETING_STATUS_COLORS[data.status] || ""}`}
              >
                {data.status}
              </span>
            </div>
          )}
        </div>

        <NodeCardDescription description="Meeting with agenda and minutes" />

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

export const metadata: RegisterNodeMetadata<MeetingNodeData> = {
  type: NODE_TYPE,
  node: memo(MeetingNode),
  detail: {
    icon: "mynaui:calendar-solid",
    title: "Meeting",
    description:
      "Schedule meetings with agenda, location, and minutes of meeting.",
    gradientColor: "purple",
  },
  connection: {
    inputs: 1,
    outputs: 1,
  },
  defaultData: {
    title: "",
    date: "",
    time: "",
    location: "",
    agenda: "",
    minutes: "",
    status: "Scheduled",
  },
  propertyPanel: MeetingNodePropertyPanel,
};
