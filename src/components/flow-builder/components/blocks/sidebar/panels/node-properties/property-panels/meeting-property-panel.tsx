import { MeetingNodeData } from "@/components/flow-builder/components/blocks/nodes/meeting-node/meeting.node";
import { BuilderNodeType } from "@/components/flow-builder/components/blocks/types";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type MeetingNodePropertyPanelProps = Readonly<{
  id: string;
  type: BuilderNodeType;
  data: MeetingNodeData;
  updateData: (data: Partial<MeetingNodeData>) => void;
}>;

const MEETING_STATUSES = [
  "Scheduled",
  "In Progress",
  "Completed",
  "Cancelled",
] as const;

export default function MeetingNodePropertyPanel({
  id,
  data,
  updateData,
}: MeetingNodePropertyPanelProps) {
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
            placeholder="Meeting title..."
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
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
            Time
          </div>
          <div className="mt-2 flex">
            <Input
              type="time"
              value={data.time}
              onChange={(e) => updateData({ time: e.target.value })}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col">
        <div className="text-xs text-card-foreground/60 font-semibold">
          Location / Link
        </div>
        <div className="mt-2 flex">
          <Input
            type="text"
            value={data.location}
            onChange={(e) => updateData({ location: e.target.value })}
            placeholder="Room name or meeting link..."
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
                status: e.target.value as MeetingNodeData["status"],
              })
            }
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {MEETING_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col">
        <div className="text-xs text-card-foreground/60 font-semibold">
          Agenda
        </div>
        <div className="mt-2 flex">
          <Textarea
            value={data.agenda}
            onChange={(e) => updateData({ agenda: e.target.value })}
            placeholder="Meeting agenda..."
            className="min-h-20 w-full resize-none"
          />
        </div>
      </div>

      <div className="flex flex-col">
        <div className="text-xs text-card-foreground/60 font-semibold">
          Minutes of Meeting (MOM)
        </div>
        <div className="mt-2 flex">
          <Textarea
            value={data.minutes}
            onChange={(e) => updateData({ minutes: e.target.value })}
            placeholder="Record meeting notes and decisions..."
            className="min-h-24 w-full resize-none"
          />
        </div>
      </div>
    </div>
  );
}
