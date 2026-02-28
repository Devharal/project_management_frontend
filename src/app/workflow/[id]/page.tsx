import { FlowBuilderPage } from "../_components/flow-builder";

export default function Workflow({ params }: { params: { id: string } }) {
  return <FlowBuilderPage boardId={params.id} />;
}
