import { HiChevronDown } from "react-icons/hi2";

const chartSegments = [
  { label: "24%", value: 24, color: "#4f7df3", labelClassName: "left-[32%] top-[22%]" },
  { label: "24%", value: 24, color: "#f7bb32", labelClassName: "left-[17%] top-[56%]" },
  { label: "24%", value: 24, color: "#fb3f55", labelClassName: "left-[42%] bottom-[14%]" },
  { label: "16%", value: 16, color: "#34c572", labelClassName: "right-[18%] top-[58%]" },
  { label: "16%", value: 16, color: "#7857e9", labelClassName: "right-[17%] top-[30%]" },
  { label: "4%", value: 4, color: "#49c2ee", labelClassName: "right-[37%] top-[19%]" },
];

const members = [
  {
    name: "Darrell Steward",
    tasks: "12 tasks",
    dotClassName: "bg-emerald-500",
    avatar: "https://i.pravatar.cc/64?img=3",
  },
  {
    name: "Guy Hawkins",
    tasks: "19 tasks",
    dotClassName: "bg-rose-500",
    avatar: "https://i.pravatar.cc/64?img=8",
  },
  {
    name: "Leslie Alexander",
    tasks: "6 tasks",
    dotClassName: "bg-amber-400",
    avatar: "https://i.pravatar.cc/64?img=5",
  },
  {
    name: "Annette Black",
    tasks: "14 tasks",
    dotClassName: "bg-[#4f7df3]",
    avatar: "https://i.pravatar.cc/64?img=11",
  },
  {
    name: "Jacob Jones",
    tasks: "6 tasks",
    dotClassName: "bg-[#7857e9]",
    avatar: "https://i.pravatar.cc/64?img=14",
  },
  {
    name: "Ronald Richards",
    tasks: "9 tasks",
    dotClassName: "bg-[#49c2ee]",
    avatar: "https://i.pravatar.cc/64?img=18",
  },
];

function DonutChart() {
  const radius = 78;
  const circumference = 2 * Math.PI * radius;
  const total = chartSegments.reduce((sum, segment) => sum + segment.value, 0);
  const gap = 5;
  const segments = chartSegments.map((segment, index) => {
    const previousValue = chartSegments
      .slice(0, index)
      .reduce((sum, item) => sum + item.value, 0);
    const offset = (previousValue / total) * circumference;
    const length = (segment.value / total) * circumference - gap;

    return { ...segment, dashOffset: -offset, index, length };
  });

  return (
    <div className="relative mx-auto h-[270px] w-[270px] shrink-0">
      <svg
        aria-label="Team workload donut chart"
        className="h-full w-full -rotate-90"
        viewBox="0 0 220 220"
      >
        <circle
          cx="110"
          cy="110"
          fill="none"
          r={radius}
          stroke="#f3f4f6"
          strokeWidth="34"
        />
        {segments.map((segment) => (
          <circle
            cx="110"
            cy="110"
            fill="none"
            key={`${segment.color}-${segment.index}`}
            r={radius}
            stroke={segment.color}
            strokeDasharray={`${segment.length} ${circumference - segment.length}`}
            strokeDashoffset={segment.dashOffset}
            strokeLinecap="round"
            strokeWidth="34"
          />
        ))}
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <p className="text-[24px] font-bold leading-none text-gray-950">66</p>
        <p className="mt-1 text-[14px] font-medium leading-none text-gray-400">
          Tasks
        </p>
      </div>

      {chartSegments.map((segment, index) => (
        <span
          className={[
            "absolute text-[13px] font-semibold leading-none text-white",
            segment.labelClassName,
          ].join(" ")}
          key={`${segment.label}-${index}`}
        >
          {segment.label}
        </span>
      ))}
    </div>
  );
}

function TeamWorkload() {
  return (
    <section className="rounded-[24px] border border-gray-200 bg-white p-5 shadow-[0_14px_35px_rgba(15,23,42,0.04)]">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold leading-6 text-gray-950">
          Team Workload
        </h2>

        <button
          className="inline-flex h-10 items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 text-[15px] font-medium text-gray-600 shadow-sm transition hover:bg-gray-50 hover:text-gray-950"
          type="button"
        >
          <span>This Week</span>
          <HiChevronDown className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-6 grid min-h-[320px] items-center gap-5 rounded-[20px] border border-gray-100 bg-white p-4 lg:grid-cols-[minmax(260px,0.9fr)_minmax(300px,1.1fr)]">
        <DonutChart />

        <div className="flex flex-col gap-3">
          {members.map((member) => (
            <div
              className="flex h-10 items-center gap-3 rounded-xl border border-gray-100 bg-white px-3 shadow-[0_8px_18px_rgba(15,23,42,0.03)]"
              key={member.name}
            >
              <img
                alt={member.name}
                className="h-7 w-7 rounded-full object-cover ring-1 ring-gray-200"
                src={member.avatar}
              />
              <p className="min-w-0 flex-1 truncate text-[15px] font-semibold text-gray-700">
                {member.name}
              </p>
              <span
                className={[
                  "h-3 w-3 shrink-0 rounded-full",
                  member.dotClassName,
                ].join(" ")}
              />
              <span className="whitespace-nowrap text-[14px] font-medium text-gray-500">
                {member.tasks}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TeamWorkload;
