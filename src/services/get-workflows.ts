import type { IFlowState } from "@/stores/flow-store";

export const getWorkflows = async (): Promise<IFlowState["workflow"][]> => {
  // TODO: replace with actual data
  return [
    {
      id: "1",
      name: "My Project Board",
      edges: [
        {
          id: "e1",
          source: "person-1",
          target: "project-1",
          type: "deletable",
        },
        {
          id: "e2",
          source: "person-1",
          target: "project-2",
          type: "deletable",
        },
        {
          id: "e3",
          source: "project-1",
          target: "meeting-1",
          type: "deletable",
        },
      ],
      nodes: [
        {
          id: "person-1",
          type: "person",
          position: { x: 0, y: 100 },
          data: {
            name: "Alice Johnson",
            role: "Tech Lead",
            email: "alice@example.com",
            department: "Engineering",
          },
          measured: { width: 288, height: 220 },
        },
        {
          id: "project-1",
          type: "project",
          position: { x: 400, y: 0 },
          data: {
            projectName: "Project Alpha",
            description: "Main product redesign",
            status: "In Progress",
            priority: "High",
            startDate: "2026-01-15",
            endDate: "2026-06-30",
            progress: 45,
          },
          measured: { width: 288, height: 280 },
        },
        {
          id: "project-2",
          type: "project",
          position: { x: 400, y: 300 },
          data: {
            projectName: "Project Beta",
            description: "API migration",
            status: "Not Started",
            priority: "Medium",
            startDate: "2026-03-01",
            endDate: "2026-09-01",
            progress: 0,
          },
          measured: { width: 288, height: 280 },
        },
        {
          id: "meeting-1",
          type: "meeting",
          position: { x: 800, y: 0 },
          data: {
            title: "Sprint Planning",
            date: "2026-03-01",
            time: "10:00",
            location: "Room A",
            agenda: "Review backlog, assign tasks",
            minutes: "",
            status: "Scheduled",
          },
          measured: { width: 288, height: 220 },
        },
      ],
      sidebar: {
        active: "available-nodes",
        panels: {
          nodeProperties: {
            selectedNode: null,
          },
        },
      },
    },
  ];
};
