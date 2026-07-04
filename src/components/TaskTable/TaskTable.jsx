import { FiCalendar, FiMoreHorizontal } from "react-icons/fi";

const statusStyles = {
  "Not Started": "bg-violet-50 text-violet-600 ring-violet-100",
  "In Progress": "bg-orange-50 text-orange-600 ring-orange-100",
  Completed: "bg-emerald-50 text-emerald-600 ring-emerald-100",
};

const priorityStyles = {
  Low: "bg-sky-50 text-sky-600 ring-sky-100",
  Medium: "bg-amber-50 text-amber-600 ring-amber-100",
  High: "bg-rose-50 text-rose-600 ring-rose-100",
};

function Badge({ label, styles }) {
  return (
    <span
      className={[
        "inline-flex h-7 items-center rounded-md px-3 text-[13px] font-semibold ring-1",
        styles[label],
      ].join(" ")}
    >
      {label}
    </span>
  );
}

function Assignee({ assignee }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <img
        alt={assignee.name}
        className="h-9 w-9 rounded-full object-cover ring-1 ring-gray-200"
        src={assignee.avatar}
      />
      <div className="min-w-0">
        <p className="truncate text-[14px] font-semibold text-gray-800">
          {assignee.name}
        </p>
        <p className="truncate text-[13px] text-gray-400">{assignee.role}</p>
      </div>
    </div>
  );
}

function MobileTaskCard({ task }) {
  return (
    <article className="rounded-[20px] border border-gray-100 bg-white p-4 shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="truncate text-[16px] font-semibold text-gray-950">
            {task.name}
          </p>
          <div className="mt-3">
            <Assignee assignee={task.assignee} />
          </div>
        </div>

        <button
          aria-label={`More options for ${task.name}`}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-gray-100 text-gray-400 transition hover:bg-gray-50 hover:text-gray-700"
          type="button"
        >
          <FiMoreHorizontal className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Badge label={task.priority} styles={priorityStyles} />
        <Badge label={task.status} styles={statusStyles} />
      </div>

      <div className="mt-4 flex items-center gap-2 text-[14px] font-medium text-gray-500">
        <FiCalendar className="h-4 w-4" />
        <span>{task.dueDate}</span>
      </div>
    </article>
  );
}

function TaskTable({ tasks }) {
  return (
    <section className="rounded-[24px] border border-gray-200 bg-white p-4 shadow-[0_14px_35px_rgba(15,23,42,0.04)] sm:p-5">
      <div className="hidden overflow-x-auto lg:block">
        <table className="w-full min-w-[900px] border-separate border-spacing-0">
          <thead>
            <tr className="text-left">
              {["Task Name", "Assignee", "Priority", "Status", "Due Date", ""].map(
                (column) => (
                  <th
                    className="border-b border-gray-100 px-4 pb-4 text-[13px] font-semibold uppercase tracking-normal text-gray-400"
                    key={column}
                  >
                    {column}
                  </th>
                ),
              )}
            </tr>
          </thead>

          <tbody>
            {tasks.map((task) => (
              <tr className="group" key={task.id}>
                <td className="border-b border-dashed border-gray-200 px-4 py-4">
                  <div>
                    <p className="text-[15px] font-semibold text-gray-950">
                      {task.name}
                    </p>
                    <p className="mt-1 max-w-[360px] truncate text-[13px] text-gray-500">
                      {task.description}
                    </p>
                  </div>
                </td>
                <td className="border-b border-dashed border-gray-200 px-4 py-4">
                  <Assignee assignee={task.assignee} />
                </td>
                <td className="border-b border-dashed border-gray-200 px-4 py-4">
                  <Badge label={task.priority} styles={priorityStyles} />
                </td>
                <td className="border-b border-dashed border-gray-200 px-4 py-4">
                  <Badge label={task.status} styles={statusStyles} />
                </td>
                <td className="border-b border-dashed border-gray-200 px-4 py-4">
                  <span className="inline-flex items-center gap-2 text-[14px] font-medium text-gray-500">
                    <FiCalendar className="h-4 w-4" />
                    {task.dueDate}
                  </span>
                </td>
                <td className="border-b border-dashed border-gray-200 px-4 py-4 text-right">
                  <button
                    aria-label={`More options for ${task.name}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-gray-400 transition group-hover:bg-gray-50 group-hover:text-gray-700"
                    type="button"
                  >
                    <FiMoreHorizontal className="h-5 w-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:hidden">
        {tasks.map((task) => (
          <MobileTaskCard key={task.id} task={task} />
        ))}
      </div>
    </section>
  );
}

export default TaskTable;
