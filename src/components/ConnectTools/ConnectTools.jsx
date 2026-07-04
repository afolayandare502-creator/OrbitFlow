import { SiAsana, SiGmail, SiJira, SiNotion, SiSlack } from "react-icons/si";
import { HiArrowRight } from "react-icons/hi2";

const integrations = [
  { name: "Gmail", icon: SiGmail, className: "text-[#ea4335]" },
  { name: "Slack", icon: SiSlack, className: "text-[#36c5f0]" },
  { name: "Jira", icon: SiJira, className: "text-[#2684ff]" },
  { name: "Asana", icon: SiAsana, className: "text-[#ff5a7a]" },
  { name: "Notion", icon: SiNotion, className: "text-gray-950" },
];

function ConnectTools() {
  return (
    <section className="flex h-full min-h-[360px] flex-col items-center justify-center rounded-[22px] border border-gray-200 bg-white p-5 text-center shadow-[0_14px_35px_rgba(15,23,42,0.04)]">
      <div className="flex items-center justify-center -space-x-1">
        <span className="h-10 w-10 rounded-full border border-dashed border-gray-300 bg-white" />
        <span className="h-10 w-10 rounded-full border border-dashed border-gray-300 bg-white" />

        {integrations.map(({ className, icon: Icon, name }) => (
          <div
            className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-gray-100 bg-white shadow-[0_8px_18px_rgba(15,23,42,0.08)]"
            key={name}
            title={name}
          >
            <Icon className={["h-5 w-5", className].join(" ")} />
          </div>
        ))}

        <span className="h-10 w-10 rounded-full border border-dashed border-gray-300 bg-white" />
        <span className="h-10 w-10 rounded-full border border-dashed border-gray-300 bg-white" />
      </div>

      <h2 className="mt-6 max-w-[300px] text-lg font-semibold leading-7 text-gray-950">
        Connect more tools to unlock full context
      </h2>

      <p className="mt-3 max-w-[300px] text-[14px] leading-6 text-gray-500">
        Link Gmail, Slack, Jira and Asana to automatically pull in all your
        team's communication in one place.
      </p>

      <button
        className="mt-6 inline-flex h-10 items-center gap-2 rounded-xl bg-gray-950 px-4 text-[14px] font-medium text-white shadow-sm transition hover:bg-gray-800 focus:outline-none focus:ring-4 focus:ring-gray-200"
        type="button"
      >
        <span>Connect your Tools</span>
        <HiArrowRight className="h-4 w-4" />
      </button>
    </section>
  );
}

export default ConnectTools;
