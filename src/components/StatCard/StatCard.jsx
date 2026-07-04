function StatCard({ icon: Icon, iconClassName, title, value, subtitle }) {
  return (
    <article className="flex min-h-[108px] flex-col justify-between rounded-[20px] border border-[#E5E7EB] bg-white p-4 shadow-[0_14px_35px_rgba(15,23,42,0.04)]">
      <div className="flex items-center gap-2.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-gray-500 shadow-[0_8px_20px_rgba(15,23,42,0.08)] ring-1 ring-gray-100">
          <Icon className={["h-4 w-4", iconClassName].filter(Boolean).join(" ")} />
        </div>
        <h3 className="text-base font-semibold leading-5 text-gray-950">
          {title}
        </h3>
      </div>

      <div className="mt-4 flex items-end gap-2.5">
        <p className="text-[34px] font-bold leading-none tracking-normal text-[#101828]">
          {value}
        </p>
        <p className="pb-0.5 text-sm leading-5 text-gray-500">{subtitle}</p>
      </div>
    </article>
  );
}

export default StatCard;
