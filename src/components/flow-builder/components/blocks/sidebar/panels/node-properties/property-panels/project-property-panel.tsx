import { ProjectNodeData } from "@/components/flow-builder/components/blocks/nodes/project-node/project.node";
import { BuilderNodeType } from "@/components/flow-builder/components/blocks/types";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type ProjectNodePropertyPanelProps = Readonly<{
  id: string;
  type: BuilderNodeType;
  data: ProjectNodeData;
  updateData: (data: Partial<ProjectNodeData>) => void;
}>;

const STATUSES = [
  "Not Started",
  "In Progress",
  "On Hold",
  "Completed",
] as const;

const PRIORITIES = ["Low", "Medium", "High", "Critical"] as const;

export default function ProjectNodePropertyPanel({
  id,
  data,
  updateData,
}: ProjectNodePropertyPanelProps) {
  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="text-xs text-card-foreground/20 self-end">{id}</div>

      <div className="flex flex-col">
        <div className="text-xs text-card-foreground/60 font-semibold">
          Project Name
        </div>
        <div className="mt-2 flex">
          <Input
            type="text"
            value={data.projectName}
            onChange={(e) => updateData({ projectName: e.target.value })}
            placeholder="Enter project name..."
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
            placeholder="Describe the project..."
            className="min-h-20 w-full resize-none"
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
                status: e.target.value as ProjectNodeData["status"],
              })
            }
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col">
        <div className="text-xs text-card-foreground/60 font-semibold">
          Priority
        </div>
        <div className="mt-2 flex">
          <select
            value={data.priority}
            onChange={(e) =>
              updateData({
                priority: e.target.value as ProjectNodeData["priority"],
              })
            }
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col">
          <div className="text-xs text-card-foreground/60 font-semibold">
            Start Date
          </div>
          <div className="mt-2 flex">
            <Input
              type="date"
              value={data.startDate}
              onChange={(e) => updateData({ startDate: e.target.value })}
            />
          </div>
        </div>

        <div className="flex flex-col">
          <div className="text-xs text-card-foreground/60 font-semibold">
            End Date
          </div>
          <div className="mt-2 flex">
            <Input
              type="date"
              value={data.endDate}
              onChange={(e) => updateData({ endDate: e.target.value })}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col">
        <div className="flex justify-between">
          <div className="text-xs text-card-foreground/60 font-semibold">
            Progress
          </div>
          <div className="text-xs text-card-foreground/60">{data.progress}%</div>
        </div>
        <div className="mt-2 flex">
          <input
            type="range"
            min="0"
            max="100"
            value={data.progress}
            onChange={(e) =>
              updateData({ progress: parseInt(e.target.value, 10) })
            }
            className="w-full accent-emerald-500"
          />
        </div>
      </div>
    </div>
  );
}
