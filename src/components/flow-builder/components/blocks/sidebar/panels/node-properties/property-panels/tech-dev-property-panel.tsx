import { TechDevNodeData } from "@/components/flow-builder/components/blocks/nodes/tech-dev-node/tech-dev.node";
import { BuilderNodeType } from "@/components/flow-builder/components/blocks/types";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type TechDevNodePropertyPanelProps = Readonly<{
  id: string;
  type: BuilderNodeType;
  data: TechDevNodeData;
  updateData: (data: Partial<TechDevNodeData>) => void;
}>;

const DEV_STATUSES = [
  "Planning",
  "Development",
  "Testing",
  "Deployed",
] as const;

export default function TechDevNodePropertyPanel({
  id,
  data,
  updateData,
}: TechDevNodePropertyPanelProps) {
  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="text-xs text-card-foreground/20 self-end">{id}</div>

      <div className="flex flex-col">
        <div className="text-xs text-card-foreground/60 font-semibold">
          Title
        </div>
        <div className="mt-2 flex">
          <Input
            type="text"
            value={data.title}
            onChange={(e) => updateData({ title: e.target.value })}
            placeholder="Feature or task name..."
          />
        </div>
      </div>

      <div className="flex flex-col">
        <div className="text-xs text-card-foreground/60 font-semibold">
          Description
        </div>
        <div className="mt-2 flex">
          <Textarea
            value={data.description}
            onChange={(e) => updateData({ description: e.target.value })}
            placeholder="Technical details..."
            className="min-h-20 w-full resize-none"
          />
        </div>
      </div>

      <div className="flex flex-col">
        <div className="text-xs text-card-foreground/60 font-semibold">
          Tech Stack
        </div>
        <div className="mt-2 flex">
          <Input
            type="text"
            value={data.techStack}
            onChange={(e) => updateData({ techStack: e.target.value })}
            placeholder="e.g. React, Node.js, PostgreSQL..."
          />
        </div>
      </div>

      <div className="flex flex-col">
        <div className="text-xs text-card-foreground/60 font-semibold">
          Status
        </div>
        <div className="mt-2 flex">
          <select
            value={data.status}
            onChange={(e) =>
              updateData({
                status: e.target.value as TechDevNodeData["status"],
              })
            }
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {DEV_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col">
        <div className="text-xs text-card-foreground/60 font-semibold">
          Branch
        </div>
        <div className="mt-2 flex">
          <Input
            type="text"
            value={data.branch}
            onChange={(e) => updateData({ branch: e.target.value })}
            placeholder="e.g. feature/auth-module"
          />
        </div>
      </div>

      <div className="flex flex-col">
        <div className="text-xs text-card-foreground/60 font-semibold">
          Repository
        </div>
        <div className="mt-2 flex">
          <Input
            type="text"
            value={data.repository}
            onChange={(e) => updateData({ repository: e.target.value })}
            placeholder="e.g. github.com/org/repo"
          />
        </div>
      </div>
    </div>
  );
}
