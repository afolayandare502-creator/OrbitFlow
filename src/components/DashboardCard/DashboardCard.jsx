import { HiChevronRight } from "react-icons/hi2";

function DashboardCard({ badge, badgeTone = "blue", children, showSeeAll, title }) {
  const badgeStyles = {
    blue: "bg-blue-50 text-[#3156e7]",
    red: "bg-rose-50 text-rose-500",
  };

  return (
    <section className="flex min-h-[315px] flex-col rounded-[20px] border border-gray-200 bg-white p-4 shadow-[0_14px_35px_rgba(15,23,42,0.04)]">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <h2 className="text-base font-semibold leading-5 text-gray-950">
            {title}
          </h2>
          {badge ? (
            <span
              className={[
                "flex h-7 min-w-7 items-center justify-center rounded-full px-2 text-sm font-semibold",
                badgeStyles[badgeTone],
              ].join(" ")}
            >
              {badge}
            </span>
          ) : null}
        </div>

        {showSeeAll ? (
          <button
            className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 transition hover:text-gray-950"
            type="button"
          >
            <span>See all</span>
            <HiChevronRight className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      <div className="mt-3 flex flex-1 flex-col">{children}</div>
    </section>
  );
}

export default DashboardCard;
