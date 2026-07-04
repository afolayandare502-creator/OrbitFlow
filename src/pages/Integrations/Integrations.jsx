import { useMemo, useState } from "react";
import { FiCheckCircle, FiSearch, FiUsers, FiZap } from "react-icons/fi";
import {
  SiAsana,
  SiGmail,
  SiGithub,
  SiJira,
  SiNotion,
  SiSlack,
  SiTrello,
} from "react-icons/si";

import DashboardLayout from "../../layouts/DashboardLayout";
import { useToast } from "../../components/ui/ToastProvider";

const initialIntegrations = [
  {
    name: "Slack",
    description: "Sync channels, messages, and team alerts into workflows.",
    connected: true,
    icon: SiSlack,
    color: "text-[#36c5f0]",
  },
  {
    name: "Gmail",
    description: "Turn customer emails into tracked tasks and threads.",
    connected: true,
    icon: SiGmail,
    color: "text-[#ea4335]",
  },
  {
    name: "Notion",
    description: "Link docs, specs, and planning notes to active work.",
    connected: true,
    icon: SiNotion,
    color: "text-gray-950",
  },
  {
    name: "Jira",
    description: "Mirror engineering tickets and sprint progress.",
    connected: true,
    icon: SiJira,
    color: "text-[#2684ff]",
  },
  {
    name: "GitHub",
    description: "Track pull requests, issues, and release activity.",
    connected: true,
    icon: SiGithub,
    color: "text-gray-950",
  },
  {
    name: "Asana",
    description: "Coordinate project tasks and operational handoffs.",
    connected: false,
    icon: SiAsana,
    color: "text-[#ff5a7a]",
  },
  {
    name: "Trello",
    description: "Import boards, cards, labels, and due dates.",
    connected: false,
    icon: SiTrello,
    color: "text-[#0079bf]",
  },
  {
    name: "Microsoft Teams",
    description: "Bring meetings, chats, and decisions into OrbitFlow.",
    connected: false,
    icon: FiUsers,
    color: "text-[#6264a7]",
  },
];

function StatCard({ stat }) {
  const Icon = stat.icon;

  return (
    <article className="rounded-[22px] border border-gray-200 bg-white p-5 shadow-[0_14px_35px_rgba(15,23,42,0.04)]">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-[0_8px_20px_rgba(15,23,42,0.08)] ring-1 ring-gray-100">
          <Icon className={["h-5 w-5", stat.color].join(" ")} />
        </div>
        <p className="text-[14px] font-semibold text-gray-600">{stat.label}</p>
      </div>
      <p className="mt-5 text-3xl font-bold leading-none text-gray-950">
        {stat.value}
      </p>
    </article>
  );
}

function IntegrationCard({ integration, onToggle }) {
  const Icon = integration.icon;

  return (
    <article className="flex min-h-[230px] flex-col rounded-[22px] border border-gray-200 bg-white p-5 shadow-[0_14px_35px_rgba(15,23,42,0.04)]">
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-10 w-12 items-center justify-center rounded-full bg-white shadow-[0_8px_20px_rgba(15,23,42,0.08)] ring-1 ring-gray-100">
          <Icon className={["h-6 w-6", integration.color].join(" ")} />
        </div>

        <span
          className={[
            "inline-flex h-7 items-center rounded-md px-3 text-[13px] font-semibold ring-1",
            integration.connected
              ? "bg-emerald-50 text-emerald-600 ring-emerald-100"
              : "bg-gray-50 text-gray-500 ring-gray-100",
          ].join(" ")}
        >
          {integration.connected ? "Connected" : "Available"}
        </span>
      </div>

      <div className="mt-5 flex-1">
        <h2 className="text-lg font-semibold leading-6 text-gray-950">
          {integration.name}
        </h2>
        <p className="mt-3 text-[14px] leading-6 text-gray-500">
          {integration.description}
        </p>
      </div>

      <button
        className={[
          "mt-5 h-10 rounded-xl px-4 text-[14px] font-semibold transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus:ring-4",
          integration.connected
            ? "border border-gray-200 bg-white text-gray-600 shadow-sm hover:bg-gray-50 hover:text-gray-950 focus:ring-gray-100"
            : "bg-[#3156e7] text-white shadow-sm shadow-blue-200 hover:bg-[#284bd4] focus:ring-blue-100",
        ].join(" ")}
        onClick={() => onToggle(integration.name)}
        type="button"
      >
        {integration.connected ? "Disconnect" : "Connect"}
      </button>
    </article>
  );
}

function IntegrationSection({ integrations: items, onToggle, title }) {
  return (
    <section className="mt-5">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold text-gray-950">{title}</h2>
        <span className="text-[14px] font-medium text-gray-500">
          {items.length} integrations
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-4">
        {items.map((integration) => (
          <IntegrationCard
            integration={integration}
            key={integration.name}
            onToggle={onToggle}
          />
        ))}
      </div>
    </section>
  );
}

function Integrations() {
  const { showToast } = useToast();
  const [integrations, setIntegrations] = useState(initialIntegrations);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) {
      return integrations;
    }
    return integrations.filter((integration) =>
      [integration.name, integration.description].join(" ").toLowerCase().includes(query),
    );
  }, [integrations, search]);

  const connected = filtered.filter((integration) => integration.connected);
  const available = filtered.filter((integration) => !integration.connected);
  const stats = [
    {
      label: "Connected",
      value: String(integrations.filter((integration) => integration.connected).length),
      icon: FiCheckCircle,
      color: "text-emerald-500",
    },
    { label: "Available", value: "8", icon: FiZap, color: "text-[#3156e7]" },
    { label: "Automations", value: "18", icon: FiZap, color: "text-orange-500" },
    { label: "Synced today", value: "246", icon: FiCheckCircle, color: "text-violet-500" },
  ];

  const toggleIntegration = (name) => {
    setIntegrations((current) =>
      current.map((integration) =>
        integration.name === name
          ? { ...integration, connected: !integration.connected }
          : integration,
      ),
    );
    const integration = integrations.find((item) => item.name === name);
    showToast(
      integration?.connected
        ? `${name} disconnected.`
        : `${name} connected successfully.`,
    );
  };

  return (
    <DashboardLayout>
      <div className="mx-auto min-h-screen max-w-[1400px] px-4 py-4 sm:px-4">
        <section className="rounded-[22px] border border-gray-200 bg-white px-4 py-4 shadow-[0_18px_45px_rgba(15,23,42,0.06)] sm:px-6">
          <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h1 className="text-2xl font-semibold leading-8 text-gray-950">
                Integrations
              </h1>
              <p className="mt-2 text-[14px] leading-5 text-gray-500">
                Connect the tools your team uses to keep every workflow in sync.
              </p>
            </div>

            <label className="flex h-10 min-w-0 items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-3.5 text-gray-400 transition focus-within:border-blue-300 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-50 xl:w-[360px]">
              <FiSearch className="h-5 w-5 shrink-0" />
              <input
                aria-label="Search integrations"
                className="h-full w-full bg-transparent text-[14px] text-gray-700 placeholder:text-gray-400 outline-none"
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search integrations..."
                type="search"
                value={search}
              />
            </label>
          </div>
        </section>

        <section className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </section>

        <IntegrationSection
          integrations={connected}
          onToggle={toggleIntegration}
          title="Connected Integrations"
        />
        <IntegrationSection
          integrations={available}
          onToggle={toggleIntegration}
          title="Available Integrations"
        />
      </div>
    </DashboardLayout>
  );
}

export default Integrations;
