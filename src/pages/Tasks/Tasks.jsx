import { useMemo, useState } from "react";
import { FiPlus, FiSearch } from "react-icons/fi";

import TaskTable from "../../components/TaskTable/TaskTable";
import Modal from "../../components/ui/Modal";
import { useToast } from "../../components/ui/ToastProvider";
import DashboardLayout from "../../layouts/DashboardLayout";

const initialTasks = [
  {
    id: "task-001",
    name: "Enterprise onboarding checklist",
    description: "Finalize implementation steps for the Acme rollout.",
    priority: "High",
    status: "In Progress",
    dueDate: "Jun 18, 2026",
    assignee: {
      name: "Darrell Steward",
      role: "Product Lead",
      avatar: "https://i.pravatar.cc/80?img=3",
    },
  },
  {
    id: "task-002",
    name: "Review mobile responsiveness",
    description: "Audit sidebar, tables, and dashboard cards on tablet views.",
    priority: "Medium",
    status: "Not Started",
    dueDate: "Jun 20, 2026",
    assignee: {
      name: "Annette Black",
      role: "UI Engineer",
      avatar: "https://i.pravatar.cc/80?img=11",
    },
  },
  {
    id: "task-003",
    name: "Slack webhook retry handling",
    description: "Add retry messaging for failed integration events.",
    priority: "High",
    status: "In Progress",
    dueDate: "Jun 21, 2026",
    assignee: {
      name: "Guy Hawkins",
      role: "Backend Engineer",
      avatar: "https://i.pravatar.cc/80?img=8",
    },
  },
  {
    id: "task-004",
    name: "Billing failure follow-up",
    description: "Coordinate with finance on invoice INV-2891.",
    priority: "Low",
    status: "Completed",
    dueDate: "Jun 14, 2026",
    assignee: {
      name: "Leslie Alexander",
      role: "Account Manager",
      avatar: "https://i.pravatar.cc/80?img=5",
    },
  },
  {
    id: "task-005",
    name: "Team member permissions matrix",
    description: "Document admin, member, and guest access rules.",
    priority: "Medium",
    status: "Not Started",
    dueDate: "Jun 24, 2026",
    assignee: {
      name: "Jacob Jones",
      role: "Ops Manager",
      avatar: "https://i.pravatar.cc/80?img=14",
    },
  },
  {
    id: "task-006",
    name: "Prepare strategy document upload",
    description: "Attach supporting context and notify stakeholders.",
    priority: "Low",
    status: "Completed",
    dueDate: "Jun 12, 2026",
    assignee: {
      name: "Ronald Richards",
      role: "Strategy",
      avatar: "https://i.pravatar.cc/80?img=18",
    },
  },
];

function Tasks() {
  const { showToast } = useToast();
  const [tasks, setTasks] = useState(initialTasks);
  const [search, setSearch] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: "",
    assignee: "Tailor Davis",
    dueDate: "Jun 30, 2026",
    priority: "Medium",
    status: "Not Started",
  });
  const [error, setError] = useState("");

  const filteredTasks = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) {
      return tasks;
    }
    return tasks.filter((task) =>
      [task.name, task.assignee.name, task.priority, task.status, task.dueDate]
        .join(" ")
        .toLowerCase()
        .includes(query),
    );
  }, [search, tasks]);

  const createTask = () => {
    if (!form.name.trim()) {
      setError("Task name is required.");
      showToast("Please add a task name.", "error");
      return;
    }

    setError("");
    setSaving(true);
    window.setTimeout(() => {
      setTasks((current) => [
        {
          id: `task-${Date.now()}`,
          name: form.name,
          description: "Created locally from the OrbitFlow task modal.",
          priority: form.priority,
          status: form.status,
          dueDate: form.dueDate,
          assignee: {
            name: form.assignee,
            role: "Team Member",
            avatar: "https://i.pravatar.cc/80?img=12",
          },
        },
        ...current,
      ]);
      setSaving(false);
      setCreateOpen(false);
      setForm({
        name: "",
        assignee: "Tailor Davis",
        dueDate: "Jun 30, 2026",
        priority: "Medium",
        status: "Not Started",
      });
      showToast("Task created successfully.");
    }, 700);
  };

  return (
    <DashboardLayout>
      <div className="mx-auto min-h-screen max-w-[1400px] px-4 py-4 sm:px-4">
        <section className="rounded-[22px] border border-gray-200 bg-white px-4 py-4 shadow-[0_18px_45px_rgba(15,23,42,0.06)] sm:px-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-2xl font-semibold leading-8 text-gray-950">
                Tasks
              </h1>
              <p className="mt-2 text-[14px] leading-5 text-gray-500">
                Manage priorities, owners, statuses, and due dates in one place.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <label className="flex h-10 min-w-0 items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-3.5 text-gray-400 transition focus-within:border-blue-300 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-50 sm:w-[280px]">
                <FiSearch className="h-5 w-5 shrink-0" />
                <input
                  aria-label="Search tasks"
                  className="h-full w-full bg-transparent text-[14px] text-gray-700 placeholder:text-gray-400 outline-none"
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search tasks..."
                  type="search"
                  value={search}
                />
              </label>

              <button
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#3156e7] px-4 text-[14px] font-medium text-white shadow-sm shadow-blue-200 transition hover:bg-[#284bd4] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus:ring-4 focus:ring-blue-100"
                onClick={() => setCreateOpen(true)}
                type="button"
              >
                <FiPlus className="h-5 w-5" />
                <span>Create Task</span>
              </button>
            </div>
          </div>
        </section>

        <div className="mt-4">
          <TaskTable tasks={filteredTasks} />
        </div>
      </div>

      <Modal
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Create Task"
      >
        <div className="space-y-4">
          <label className="block">
            <span className="text-[13px] font-semibold uppercase tracking-normal text-gray-400">
              Task name
            </span>
            <input
              className="mt-2 h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-[14px] text-gray-700 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-4 focus:ring-blue-50"
              onChange={(event) =>
                setForm((current) => ({ ...current, name: event.target.value }))
              }
              placeholder="Add task name"
              value={form.name}
            />
            {error ? <p className="mt-2 text-[13px] font-medium text-rose-500">{error}</p> : null}
          </label>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {["assignee", "dueDate", "priority", "status"].map((field) => (
              <label className="block" key={field}>
                <span className="text-[13px] font-semibold uppercase tracking-normal text-gray-400">
                  {field === "dueDate" ? "Due date" : field}
                </span>
                <input
                  className="mt-2 h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-[14px] text-gray-700 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-4 focus:ring-blue-50"
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      [field]: event.target.value,
                    }))
                  }
                  value={form[field]}
                />
              </label>
            ))}
          </div>

          <button
            className="inline-flex h-10 w-full items-center justify-center rounded-xl bg-[#3156e7] px-4 text-[14px] font-medium text-white shadow-sm shadow-blue-200 transition hover:bg-[#284bd4] active:scale-95 disabled:cursor-wait disabled:opacity-70 focus:outline-none focus:ring-4 focus:ring-blue-100"
            disabled={saving}
            onClick={createTask}
            type="button"
          >
            {saving ? "Creating..." : "Create Task"}
          </button>
        </div>
      </Modal>
    </DashboardLayout>
  );
}

export default Tasks;
