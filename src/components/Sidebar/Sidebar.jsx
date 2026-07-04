import {
  HiChevronDown,
  HiCog6Tooth,
  HiInbox,
  HiLifebuoy,
  HiMagnifyingGlass,
  HiMiniSquares2X2,
  HiOutlineCalendarDays,
  HiOutlinePuzzlePiece,
  HiOutlineUsers,
  HiRectangleStack,
} from "react-icons/hi2";

const navItems = [
  { label: "Dashboard", icon: HiMiniSquares2X2, href: "/dashboard" },
  { label: "Inbox", icon: HiInbox, href: "/inbox" },
  { label: "Tasks", icon: HiRectangleStack, href: "/tasks" },
  { label: "Timeline", icon: HiOutlineCalendarDays, href: "/timeline" },
  { label: "Integrations", icon: HiOutlinePuzzlePiece, href: "/integrations" },
  { label: "Team Members", icon: HiOutlineUsers, href: "/team-members" },
  { label: "Help & Support", icon: HiLifebuoy, href: "/support" },
  { label: "Settings", icon: HiCog6Tooth, href: "/settings" },
];

function Sidebar() {
  const currentPath = window.location.pathname;

  return (
    <aside className="fixed left-0 top-0 flex h-screen w-[280px] shrink-0 flex-col rounded-r-[22px] border border-l-0 border-gray-200 bg-white px-3 py-3 text-gray-500 shadow-[0_18px_45px_rgba(15,23,42,0.04)]">
      <div className="flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#3156e7] text-white shadow-sm shadow-blue-200">
          <span className="relative block h-3.5 w-3.5">
            <span className="absolute left-0 top-0 h-3.5 w-1.5 rounded-sm bg-white" />
            <span className="absolute right-0 top-0 h-1.5 w-1.5 rounded-sm bg-white" />
          </span>
        </div>

        <div>
          <h1 className="text-lg font-semibold leading-6 text-gray-950">
            OrbitFlow
          </h1>
          <p className="text-xs leading-4 text-gray-500">
            Workflow Platform
          </p>
        </div>
      </div>

      <label className="mt-4 flex h-10 items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-2.5 text-gray-400 transition focus-within:border-blue-300 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-50">
        <HiMagnifyingGlass className="h-4 w-4 shrink-0" />
        <input
          aria-label="Search"
          className="h-full w-full bg-transparent text-sm text-gray-700 placeholder:text-gray-400 outline-none"
          placeholder="Search..."
          type="search"
        />
      </label>

      <nav className="mt-3 flex flex-1 flex-col gap-2.0 py-3">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active =
            href === "/dashboard"
              ? currentPath === "/" || currentPath === "/dashboard"
              : href !== "#" && currentPath === href;

          return (
            <a
              className={[
                "flex h-11 items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium transition",
                active
                  ? "bg-[#3156e7] text-white shadow-sm shadow-blue-200"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-950 hover:shadow-sm",
              ].join(" ")}
              href={href}
              key={label}
            >
              <Icon
                className={[
                  "h-[18px] w-[18px] shrink-0",
                  active ? "text-white" : "text-gray-400",
                ].join(" ")}
              />
              <span>{label}</span>
            </a>
          );
        })}
      </nav>

      <div className="mt-auto flex items-center gap-2 px-1 py-2">
        <img
          alt="Tailor Davis"
          className="h-[34px] w-[34px] rounded-full object-cover ring-1 ring-gray-200"
          src="https://i.pravatar.cc/80?img=12"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold leading-5 text-gray-950">
            Tailor Davis
          </p>
          <p className="text-xs leading-4 text-gray-500">Admin</p>
        </div>
        <HiChevronDown className="h-4 w-4 text-gray-400" />
      </div>
    </aside>
  );
}

export default Sidebar;
