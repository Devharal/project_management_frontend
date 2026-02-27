import { metadata as PersonNodeMetadata } from "./nodes/person-node/person.node";
import { metadata as ProjectNodeMetadata } from "./nodes/project-node/project.node";
import { metadata as MeetingNodeMetadata } from "./nodes/meeting-node/meeting.node";
import { metadata as UpdateNodeMetadata } from "./nodes/update-node/update.node";
import { metadata as TechDevNodeMetadata } from "./nodes/tech-dev-node/tech-dev.node";
import { metadata as IssueNodeMetadata } from "./nodes/issue-node/issue.node";

import { BuilderNodeType, RegisterNodeMetadata } from "./types";

export const NODES: RegisterNodeMetadata[] = [
  PersonNodeMetadata,
  ProjectNodeMetadata,
  MeetingNodeMetadata,
  UpdateNodeMetadata,
  TechDevNodeMetadata,
  IssueNodeMetadata,
];

export const NODE_TYPES = NODES.reduce((acc, { type, node }) => {
  acc[type] = node;
  return acc;
}, {} as Record<string, any>);

export const NODES_METADATA = NODES.reduce((acc, current) => {
  acc[current.type] = {
    ...current,
    __details: { type: current.type, ...current.detail },
  };
  return acc;
}, {} as Record<BuilderNodeType, RegisterNodeMetadata & { __details: { type: RegisterNodeMetadata["type"] } & RegisterNodeMetadata["detail"] }>);

export const AVAILABLE_NODES = NODES.filter(
  (node) => node.available === undefined || node.available
).map((node) => ({
  type: node.type,
  icon: node.detail.icon,
  title: node.detail.title,
  description: node.detail.description,
  gradientColor: node.detail.gradientColor,
}));
