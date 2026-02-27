import { PersonNodeData } from "@/components/flow-builder/components/blocks/nodes/person-node/person.node";
import { BuilderNodeType } from "@/components/flow-builder/components/blocks/types";

import { Input } from "@/components/ui/input";

type PersonNodePropertyPanelProps = Readonly<{
  id: string;
  type: BuilderNodeType;
  data: PersonNodeData;
  updateData: (data: Partial<PersonNodeData>) => void;
}>;

const DEPARTMENTS = [
  "Engineering",
  "Design",
  "Product",
  "Marketing",
  "Sales",
  "HR",
  "Other",
] as const;

export default function PersonNodePropertyPanel({
  id,
  data,
  updateData,
}: PersonNodePropertyPanelProps) {
  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="text-xs text-card-foreground/20 self-end">{id}</div>

      <div className="flex flex-col">
        <div className="text-xs text-card-foreground/60 font-semibold">
          Name
        </div>
        <div className="mt-2 flex">
          <Input
            type="text"
            value={data.name}
            onChange={(e) => updateData({ name: e.target.value })}
            placeholder="Enter name..."
          />
        </div>
      </div>

      <div className="flex flex-col">
        <div className="text-xs text-card-foreground/60 font-semibold">
          Role / Title
        </div>
        <div className="mt-2 flex">
          <Input
            type="text"
            value={data.role}
            onChange={(e) => updateData({ role: e.target.value })}
            placeholder="e.g. Tech Lead, Designer..."
          />
        </div>
      </div>

      <div className="flex flex-col">
        <div className="text-xs text-card-foreground/60 font-semibold">
          Email
        </div>
        <div className="mt-2 flex">
          <Input
            type="email"
            value={data.email}
            onChange={(e) => updateData({ email: e.target.value })}
            placeholder="email@example.com"
          />
        </div>
      </div>

      <div className="flex flex-col">
        <div className="text-xs text-card-foreground/60 font-semibold">
          Department
        </div>
        <div className="mt-2 flex">
          <select
            value={data.department}
            onChange={(e) =>
              updateData({
                department: e.target.value as PersonNodeData["department"],
              })
            }
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
