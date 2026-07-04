import { HiOutlineCalendarDays } from "react-icons/hi2";

const badgeStyles = {
  converted: "bg-pink-500 text-white",
  inProgress: "bg-orange-500 text-white",
  new: "bg-sky-400 text-white",
  notStarted: "bg-violet-500 text-white",
};

function AvatarStack({ avatars = [] }) {
  if (!avatars.length) {
    return null;
  }

  return (
    <div className="flex shrink-0 -space-x-2">
      {avatars.map((avatar) => (
        <img
          alt={avatar.alt}
          className="h-7 w-7 rounded-full border-2 border-white object-cover"
          key={avatar.src}
          src={avatar.src}
        />
      ))}
    </div>
  );
}

function StatusBadge({ label, tone }) {
  return (
    <span
      className={[
        "inline-flex h-6 items-center rounded-md px-2.5 text-xs font-semibold",
        badgeStyles[tone],
      ].join(" ")}
    >
      {label}
    </span>
  );
}

function TaskCard({ compact = false, item }) {
  const Icon = item.icon;

  if (compact) {
    return (
      <article className="flex gap-2.5 py-2.5">
        <div
          className={[
            "mt-1 h-10 w-1 shrink-0 rounded-full",
            item.accentClassName || "bg-transparent",
          ].join(" ")}
        />
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-50 text-gray-500">
          <Icon className="h-4 w-4" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <h3 className="truncate text-sm font-semibold leading-5 text-gray-950">
              {item.title}
            </h3>
            <AvatarStack avatars={item.avatars} />
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-gray-500">
              <HiOutlineCalendarDays className="h-4 w-4" />
              {item.time}
            </span>
            <StatusBadge label={item.status} tone={item.statusTone} />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="flex gap-2.5 py-3">
      <div
        className={[
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
          item.iconWrapperClassName || "bg-gray-50",
        ].join(" ")}
      >
        <Icon className={["h-4 w-4", item.iconClassName].filter(Boolean).join(" ")} />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-semibold leading-5 text-gray-950">
          {item.title}
        </h3>
        <p className="mt-1 truncate text-xs leading-5 text-gray-500">
          {item.description}
        </p>

        <div className="mt-2.5 flex items-center justify-between gap-3">
          <StatusBadge label={item.status} tone={item.statusTone} />
          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-gray-600">
            <HiOutlineCalendarDays className="h-4 w-4" />
            {item.time}
          </span>
        </div>
      </div>
    </article>
  );
}

export default TaskCard;
