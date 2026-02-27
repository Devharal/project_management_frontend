import type { KeyCode } from "@xyflow/react";

export function useDeleteKeyCode(): KeyCode | null {
  return ["Backspace", "Delete", "Del"];
}
