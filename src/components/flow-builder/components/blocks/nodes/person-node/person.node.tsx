import { type Node, type NodeProps, Position } from "@xyflow/react";
import { isEmpty } from "radash";
import { memo, useCallback, useId, useMemo } from "react";
import { BaseNodeData, BuilderNode, RegisterNodeMetadata } from "../../types";

import { getNodeDetail } from "../../utils";
import { useFlowStore } from "@/stores/flow-store";
import { useDeleteNode } from "@/hooks/use-delete-node";
import CustomHandle from "@/components/flow-builder/components/handles/custom-handler";
import PersonNodePropertyPanel from "../../sidebar/panels/node-properties/property-panels/person-property-panel";
import { useShallow } from "zustand/shallow";
import {
  NodeCard,
  NodeCardContent,
  NodeCardDescription,
  NodeCardFooter,
  NodeCardHeader,
} from "@flow-builder-ui/node-card";

const NODE_TYPE = BuilderNode.PERSON;

export interface PersonNodeData extends BaseNodeData {
  name: string;
  role: string;
  email: string;
  department:
    | "Engineering"
    | "Design"
    | "Product"
    | "Marketing"
    | "Sales"
    | "HR"
    | "Other";
}

type PersonNodeProps = NodeProps<Node<PersonNodeData, typeof NODE_TYPE>>;

export function PersonNode({
  id,
  isConnectable,
  selected,
  data,
}: PersonNodeProps) {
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
            Team Member
          </div>

          {isEmpty(data.name) ? (
            <span className="mt-2 text-sm text-card-foreground italic">
              No name set...
            </span>
          ) : (
            <div className="mt-2 space-y-1">
              <div className="text-sm font-semibold">{data.name}</div>
              {data.role && (
                <div className="text-xs text-card-foreground/70">
                  {data.role}
                </div>
              )}
              {data.department && (
                <span className="inline-block mt-1 rounded-full bg-blue-500/10 px-2 py-0.5 text-[10px] font-medium text-blue-500">
                  {data.department}
                </span>
              )}
            </div>
          )}
        </div>

        <NodeCardDescription description="A team member assigned to projects" />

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

export const metadata: RegisterNodeMetadata<PersonNodeData> = {
  type: NODE_TYPE,
  node: memo(PersonNode),
  detail: {
    icon: "mynaui:user-solid",
    title: "Person",
    description: "A team member with role, email, and department info.",
    gradientColor: "blue",
  },
  connection: {
    inputs: 1,
    outputs: 1,
  },
  defaultData: {
    name: "",
    role: "",
    email: "",
    department: "Engineering",
  },
  propertyPanel: PersonNodePropertyPanel,
};
