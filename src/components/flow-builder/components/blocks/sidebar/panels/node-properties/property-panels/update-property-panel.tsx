import { UpdateNodeData } from "@/components/flow-builder/components/blocks/nodes/update-node/update.node";
import { BuilderNodeType } from "@/components/flow-builder/components/blocks/types";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type UpdateNodePropertyPanelProps = Readonly<{
  id: string;
  type: BuilderNodeType;
  data: UpdateNodeData;
  updateData: (data: Partial<UpdateNodeData>) => void;
}>;

const UPDATE_TYPES = [
  "Progress Update",
  "Blocker",
  "Milestone",
  "General",
] as const;

export default function UpdateNodePropertyPanel({
  id,
  data,
  updateData,
}: UpdateNodePropertyPanelProps) {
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
            placeholder="Update title..."
          />
        </div>
      </div>

      <div className="flex flex-col">
        <div className="text-xs text-card-foreground/60 font-semibold">
          Type
        </div>
        <div className="mt-2 flex">
          <select
            value={data.updateType}
            onChange={(e) =>
              updateData({
                updateType: e.target.value as UpdateNodeData["updateType"],
              })
            }
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {UPDATE_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col">
        <div className="text-xs text-card-foreground/60 font-semibold">
          Content
        </div>
        <div className="mt-2 flex">
          <Textarea
            value={data.content}
            onChange={(e) => updateData({ content: e.target.value })}
            placeholder="Describe the update..."
            className="min-h-24 w-full resize-none"
          />
        </div>
      </div>

      <div className="flex flex-col">
        <div className="text-xs text-card-foreground/60 font-semibold">
          Date
        </div>
        <div className="mt-2 flex">
          <Input
            type="date"
            value={data.date}
            onChange={(e) => updateData({ date: e.target.value })}
          />
        </div>
      </div>

      <div className="flex flex-col">
        <div className="text-xs text-card-foreground/60 font-semibold">
          Author
        </div>
        <div className="mt-2 flex">
          <Input
            type="text"
            value={data.author}
            onChange={(e) => updateData({ author: e.target.value })}
            placeholder="Who posted this update..."
          />
        </div>
      </div>
    </div>
  );
}
