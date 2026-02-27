import { IssueNodeData } from "@/components/flow-builder/components/blocks/nodes/issue-node/issue.node";
import { BuilderNodeType } from "@/components/flow-builder/components/blocks/types";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type IssueNodePropertyPanelProps = Readonly<{
  id: string;
  type: BuilderNodeType;
  data: IssueNodeData;
  updateData: (data: Partial<IssueNodeData>) => void;
}>;

const SEVERITIES = ["Low", "Medium", "High", "Critical"] as const;
const ISSUE_STATUSES = ["Open", "In Progress", "Resolved", "Closed"] as const;

export default function IssueNodePropertyPanel({
  id,
  data,
  updateData,
}: IssueNodePropertyPanelProps) {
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
            placeholder="Issue title..."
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
            placeholder="Describe the issue..."
            className="min-h-20 w-full resize-none"
          />
        </div>
      </div>

      <div className="flex flex-col">
        <div className="text-xs text-card-foreground/60 font-semibold">
          Severity
        </div>
        <div className="mt-2 flex">
          <select
            value={data.severity}
            onChange={(e) =>
              updateData({
                severity: e.target.value as IssueNodeData["severity"],
              })
            }
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {SEVERITIES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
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
                status: e.target.value as IssueNodeData["status"],
              })
            }
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {ISSUE_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col">
        <div className="text-xs text-card-foreground/60 font-semibold">
          Assignee
        </div>
        <div className="mt-2 flex">
          <Input
            type="text"
            value={data.assignee}
            onChange={(e) => updateData({ assignee: e.target.value })}
            placeholder="Who is working on this..."
          />
        </div>
      </div>

      <div className="flex flex-col">
        <div className="text-xs text-card-foreground/60 font-semibold">
          Reported Date
        </div>
        <div className="mt-2 flex">
          <Input
            type="date"
            value={data.reportedDate}
            onChange={(e) => updateData({ reportedDate: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
}
