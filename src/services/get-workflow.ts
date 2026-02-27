import type { IFlowState } from "@/stores/flow-store";

const MOCK_BOARD_IDS = ["1"];

export const getWorkflow = async (
  id: string
): Promise<IFlowState["workflow"]> => {
  // TODO: Get data from API

  // Return empty board for new/unknown IDs
  if (!MOCK_BOARD_IDS.includes(id)) {
    return {
      id,
      name: "New Board",
      edges: [],
      nodes: [],
      sidebar: {
        active: "available-nodes",
        panels: {
          nodeProperties: {
            selectedNode: null,
          },
        },
      },
    };
  }

  return {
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
        source: "person-2",
        target: "project-2",
        type: "deletable",
      },
      {
        id: "e4",
        source: "person-2",
        target: "project-3",
        type: "deletable",
      },
      {
        id: "e5",
        source: "project-1",
        target: "meeting-1",
        type: "deletable",
      },
      {
        id: "e6",
        source: "project-2",
        target: "meeting-2",
        type: "deletable",
      },
    ],
    nodes: [
      {
        id: "person-1",
        type: "person",
        position: {
          x: 0,
          y: 0,
        },
        data: {
          name: "Alice Johnson",
          role: "Tech Lead",
          email: "alice@example.com",
          department: "Engineering",
        },
        measured: {
          width: 288,
          height: 220,
        },
      },
      {
        id: "person-2",
        type: "person",
        position: {
          x: 0,
          y: 300,
        },
        data: {
          name: "Bob Smith",
          role: "Product Manager",
          email: "bob@example.com",
          department: "Product",
        },
        measured: {
          width: 288,
          height: 220,
        },
      },
      {
        id: "project-1",
        type: "project",
        position: {
          x: 400,
          y: -50,
        },
        data: {
          projectName: "Project Alpha",
          description: "Main product redesign with new UI components",
          status: "In Progress",
          priority: "High",
          startDate: "2026-01-15",
          endDate: "2026-06-30",
          progress: 45,
        },
        measured: {
          width: 288,
          height: 280,
        },
      },
      {
        id: "project-2",
        type: "project",
        position: {
          x: 400,
          y: 250,
        },
        data: {
          projectName: "Project Beta",
          description: "API migration to v2",
          status: "Not Started",
          priority: "Medium",
          startDate: "2026-03-01",
          endDate: "2026-09-01",
          progress: 0,
        },
        measured: {
          width: 288,
          height: 280,
        },
      },
      {
        id: "project-3",
        type: "project",
        position: {
          x: 400,
          y: 550,
        },
        data: {
          projectName: "Project Gamma",
          description: "Infrastructure monitoring dashboard",
          status: "In Progress",
          priority: "Critical",
          startDate: "2026-02-01",
          endDate: "2026-05-15",
          progress: 70,
        },
        measured: {
          width: 288,
          height: 280,
        },
      },
      {
        id: "meeting-1",
        type: "meeting",
        position: {
          x: 800,
          y: -50,
        },
        data: {
          title: "Sprint Planning - Alpha",
          date: "2026-03-01",
          time: "10:00",
          location: "Conference Room A",
          agenda: "Review backlog, assign sprint tasks, discuss blockers",
          minutes: "",
          status: "Scheduled",
        },
        measured: {
          width: 288,
          height: 220,
        },
      },
      {
        id: "meeting-2",
        type: "meeting",
        position: {
          x: 800,
          y: 250,
        },
        data: {
          title: "Beta Kickoff",
          date: "2026-03-05",
          time: "14:00",
          location: "Zoom",
          agenda: "Project scope review, timeline, team assignments",
          minutes:
            "Agreed on 6-month timeline. Bob to lead. Alice provides tech guidance.",
          status: "Completed",
        },
        measured: {
          width: 288,
          height: 220,
        },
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
  };
};
