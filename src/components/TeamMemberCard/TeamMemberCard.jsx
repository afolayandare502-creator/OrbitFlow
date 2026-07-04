const statusStyles = {
  Online: "bg-emerald-50 text-emerald-600 ring-emerald-100",
  Offline: "bg-gray-50 text-gray-500 ring-gray-100",
};

function TeamMemberCard({ member }) {
  return (
    <article className="rounded-[24px] border border-gray-200 bg-white p-5 shadow-[0_14px_35px_rgba(15,23,42,0.04)]">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-4">
          <div className="relative shrink-0">
            <img
              alt={member.name}
              className="h-14 w-14 rounded-full object-cover ring-1 ring-gray-200"
              src={member.avatar}
            />
            <span
              className={[
                "absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white",
                member.status === "Online" ? "bg-emerald-500" : "bg-gray-300",
              ].join(" ")}
            />
          </div>

          <div className="min-w-0">
            <h2 className="truncate text-[18px] font-semibold leading-6 text-gray-950">
              {member.name}
            </h2>
            <p className="mt-1 truncate text-[14px] font-medium text-gray-500">
              {member.title}
            </p>
          </div>
        </div>

        <span
          className={[
            "inline-flex h-7 shrink-0 items-center rounded-md px-3 text-[13px] font-semibold ring-1",
            statusStyles[member.status],
          ].join(" ")}
        >
          {member.status}
        </span>
      </div>

      <div className="mt-5 rounded-2xl border border-gray-100 bg-gray-50/70 p-4">
        <div className="flex items-center justify-between gap-4">
          <p className="text-[13px] font-semibold uppercase tracking-normal text-gray-400">
            Department
          </p>
          <p className="text-[14px] font-semibold text-gray-800">
            {member.department}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-white p-3 ring-1 ring-gray-100">
            <p className="text-lg font-bold leading-none text-gray-950">
              {member.activeTasks}
            </p>
            <p className="mt-1 text-[13px] text-gray-500">Active tasks</p>
          </div>
          <div className="rounded-xl bg-white p-3 ring-1 ring-gray-100">
            <p className="text-lg font-bold leading-none text-gray-950">
              {member.completedTasks}
            </p>
            <p className="mt-1 text-[13px] text-gray-500">Completed</p>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-center justify-between gap-4">
            <p className="text-[14px] font-medium text-gray-600">Workload</p>
            <p className="text-[14px] font-semibold text-gray-950">
              {member.workload}%
            </p>
          </div>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-gray-200">
            <div
              className={[
                "h-full rounded-full",
                member.workload >= 80
                  ? "bg-rose-500"
                  : member.workload >= 60
                    ? "bg-amber-400"
                    : "bg-[#3156e7]",
              ].join(" ")}
              style={{ width: `${member.workload}%` }}
            />
          </div>
        </div>
      </div>
    </article>
  );
}

export default TeamMemberCard;
