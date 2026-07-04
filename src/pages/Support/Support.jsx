import { useState } from "react";
import {
  FiArrowRight,
  FiBookOpen,
  FiCheckCircle,
  FiChevronDown,
  FiClock,
  FiFileText,
  FiLifeBuoy,
  FiMessageCircle,
  FiSend,
  FiUsers,
} from "react-icons/fi";

import Modal from "../../components/ui/Modal";
import { useToast } from "../../components/ui/ToastProvider";
import DashboardLayout from "../../layouts/DashboardLayout";

const overviewCards = [
  { label: "Open Tickets", value: "14", icon: FiLifeBuoy, color: "text-[#3156e7]" },
  { label: "Resolved Tickets", value: "128", icon: FiCheckCircle, color: "text-emerald-500" },
  { label: "Avg Response Time", value: "2h", icon: FiClock, color: "text-orange-500" },
  { label: "Knowledge Base Articles", value: "42", icon: FiBookOpen, color: "text-violet-500" },
];

const faqs = [
  {
    question: "How do I assign tasks to team members?",
    answer:
      "Open a task, choose an assignee from the owner field, then save the update. Assigned tasks appear in the member workload view.",
  },
  {
    question: "Can I connect Slack and Gmail at the same time?",
    answer:
      "Yes. OrbitFlow supports multiple connected tools so messages, emails, and task context can sync into one workspace.",
  },
  {
    question: "How do due date reminders work?",
    answer:
      "Due date reminders notify task owners before deadlines based on your workspace notification settings.",
  },
  {
    question: "Where can I manage workspace permissions?",
    answer:
      "Admins can review member roles and workspace defaults from Team Members and Settings.",
  },
];

const docs = [
  {
    title: "Getting Started",
    description: "Set up your workspace, invite members, and create first tasks.",
    icon: FiFileText,
  },
  {
    title: "Integrations",
    description: "Connect Slack, Gmail, Notion, Jira, and other tools.",
    icon: FiMessageCircle,
  },
  {
    title: "Team Management",
    description: "Manage roles, workload, and task ownership across teams.",
    icon: FiUsers,
  },
  {
    title: "Notifications",
    description: "Configure alerts for deadlines, replies, and task changes.",
    icon: FiClock,
  },
];

const initialTickets = [
  { id: "SUP-1042", status: "Open", date: "Jun 16, 2026", priority: "High" },
  { id: "SUP-1038", status: "Pending", date: "Jun 15, 2026", priority: "Medium" },
  { id: "SUP-1027", status: "Resolved", date: "Jun 12, 2026", priority: "Low" },
  { id: "SUP-1019", status: "Resolved", date: "Jun 10, 2026", priority: "Medium" },
];

const statusStyles = {
  Open: "bg-orange-50 text-orange-600 ring-orange-100",
  Pending: "bg-blue-50 text-[#3156e7] ring-blue-100",
  Resolved: "bg-emerald-50 text-emerald-600 ring-emerald-100",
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

function OverviewCard({ card }) {
  const Icon = card.icon;

  return (
    <article className="rounded-[22px] border border-gray-200 bg-white p-5 shadow-[0_14px_35px_rgba(15,23,42,0.04)]">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-[0_8px_20px_rgba(15,23,42,0.08)] ring-1 ring-gray-100">
          <Icon className={["h-5 w-5", card.color].join(" ")} />
        </div>
        <p className="text-[14px] font-semibold text-gray-600">{card.label}</p>
      </div>
      <p className="mt-5 text-3xl font-bold leading-none text-gray-950">
        {card.value}
      </p>
    </article>
  );
}

function SectionCard({ children, title }) {
  return (
    <section className="rounded-[22px] border border-gray-200 bg-white p-5 shadow-[0_14px_35px_rgba(15,23,42,0.04)] sm:p-5">
      <h2 className="text-lg font-semibold leading-6 text-gray-950">
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Support() {
  const { showToast } = useToast();
  const [tickets, setTickets] = useState(initialTickets);
  const [contactOpen, setContactOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [subject, setSubject] = useState("");

  const submitTicket = () => {
    if (!subject.trim()) {
      showToast("Ticket subject is required.", "error");
      return;
    }
    setSaving(true);
    window.setTimeout(() => {
      setTickets((current) => [
        {
          id: `SUP-${Math.floor(1100 + Math.random() * 800)}`,
          status: "Open",
          date: "Jun 16, 2026",
          priority: "Medium",
        },
        ...current,
      ]);
      setSaving(false);
      setContactOpen(false);
      setSubject("");
      showToast("Support ticket submitted.");
    }, 800);
  };

  return (
    <DashboardLayout>
      <div className="mx-auto min-h-screen max-w-[1400px] px-4 py-4 sm:px-4">
        <section className="rounded-[22px] border border-gray-200 bg-white px-4 py-4 shadow-[0_18px_45px_rgba(15,23,42,0.06)] sm:px-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-2xl font-semibold leading-8 text-gray-950">
                Help & Support
              </h1>
              <p className="mt-2 text-[14px] leading-5 text-gray-500">
                Find answers, review support activity, and submit new tickets.
              </p>
            </div>
            <button
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#3156e7] px-4 text-[14px] font-medium text-white shadow-sm shadow-blue-200 transition hover:bg-[#284bd4] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus:ring-4 focus:ring-blue-100"
              onClick={() => setContactOpen(true)}
              type="button"
            >
              <FiSend className="h-5 w-5" />
              Contact Support
            </button>
          </div>
        </section>

        <section className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {overviewCards.map((card) => (
            <OverviewCard card={card} key={card.label} />
          ))}
        </section>

        <section className="mt-4 grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_420px]">
          <div className="flex flex-col gap-5">
            <SectionCard title="FAQ">
              <div className="divide-y divide-dashed divide-gray-200">
                {faqs.map((faq, index) => (
                  <details
                    className="group py-4 first:pt-0 last:pb-0"
                    key={faq.question}
                    open={index === 0}
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                      <span className="text-[16px] font-semibold text-gray-950">
                        {faq.question}
                      </span>
                      <FiChevronDown className="h-5 w-5 shrink-0 text-gray-400 transition group-open:rotate-180" />
                    </summary>
                    <p className="mt-3 text-[14px] leading-6 text-gray-500">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </SectionCard>

            <SectionCard title="Documentation">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {docs.map(({ description, icon: Icon, title }) => (
                  <button
                    className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-gray-50/70 p-4 text-left transition hover:border-blue-100 hover:bg-blue-50/50"
                    key={title}
                    type="button"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#3156e7] shadow-sm ring-1 ring-gray-100">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[14px] font-semibold text-gray-950">
                        {title}
                      </p>
                      <p className="mt-1 text-[13px] leading-5 text-gray-500">
                        {description}
                      </p>
                    </div>
                    <FiArrowRight className="mt-2 h-4 w-4 shrink-0 text-gray-400" />
                  </button>
                ))}
              </div>
            </SectionCard>

            <SectionCard title="Recent Support Tickets">
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[640px] border-separate border-spacing-0">
                  <thead>
                    <tr className="text-left">
                      {["Ticket ID", "Status", "Date created", "Priority"].map(
                        (column) => (
                          <th
                            className="border-b border-gray-100 px-3 pb-4 text-[13px] font-semibold uppercase tracking-normal text-gray-400"
                            key={column}
                          >
                            {column}
                          </th>
                        ),
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {tickets.map((ticket) => (
                      <tr key={ticket.id}>
                        <td className="border-b border-dashed border-gray-200 px-3 py-4 text-[14px] font-semibold text-gray-950">
                          {ticket.id}
                        </td>
                        <td className="border-b border-dashed border-gray-200 px-3 py-4">
                          <Badge label={ticket.status} styles={statusStyles} />
                        </td>
                        <td className="border-b border-dashed border-gray-200 px-3 py-4 text-[14px] font-medium text-gray-500">
                          {ticket.date}
                        </td>
                        <td className="border-b border-dashed border-gray-200 px-3 py-4">
                          <Badge label={ticket.priority} styles={priorityStyles} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid grid-cols-1 gap-3 md:hidden">
                {tickets.map((ticket) => (
                  <article
                    className="rounded-2xl border border-gray-100 bg-gray-50/70 p-4"
                    key={ticket.id}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-[14px] font-semibold text-gray-950">
                        {ticket.id}
                      </p>
                      <Badge label={ticket.status} styles={statusStyles} />
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-4">
                      <p className="text-[14px] font-medium text-gray-500">
                        {ticket.date}
                      </p>
                      <Badge label={ticket.priority} styles={priorityStyles} />
                    </div>
                  </article>
                ))}
              </div>
            </SectionCard>
          </div>

          <SectionCard title="Contact Support">
            <form className="flex flex-col gap-4">
              <label className="block">
                <span className="text-[13px] font-semibold uppercase tracking-normal text-gray-400">
                  Name
                </span>
                <input
                  className="mt-2 h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-[14px] text-gray-700 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-4 focus:ring-blue-50"
                  defaultValue="Tailor Davis"
                />
              </label>
              <label className="block">
                <span className="text-[13px] font-semibold uppercase tracking-normal text-gray-400">
                  Email
                </span>
                <input
                  className="mt-2 h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-[14px] text-gray-700 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-4 focus:ring-blue-50"
                  defaultValue="tailor@orbitflow.io"
                  type="email"
                />
              </label>
              <label className="block">
                <span className="text-[13px] font-semibold uppercase tracking-normal text-gray-400">
                  Subject
                </span>
                <input
                  className="mt-2 h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-[14px] text-gray-700 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-4 focus:ring-blue-50"
                  onChange={(event) => setSubject(event.target.value)}
                  placeholder="What can we help with?"
                  value={subject}
                />
              </label>
              <label className="block">
                <span className="text-[13px] font-semibold uppercase tracking-normal text-gray-400">
                  Message
                </span>
                <textarea
                  className="mt-2 min-h-36 w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-[14px] leading-6 text-gray-700 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-4 focus:ring-blue-50"
                  placeholder="Share details about your issue..."
                />
              </label>
              <button
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#3156e7] px-4 text-[14px] font-medium text-white shadow-sm shadow-blue-200 transition hover:bg-[#284bd4] active:scale-95 disabled:cursor-wait disabled:opacity-70 focus:outline-none focus:ring-4 focus:ring-blue-100"
                disabled={saving}
                onClick={submitTicket}
                type="button"
              >
                <FiSend className="h-5 w-5" />
                {saving ? "Submitting..." : "Submit Ticket"}
              </button>
            </form>
          </SectionCard>
        </section>
      </div>

      <Modal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        title="Contact Support"
      >
        <div className="space-y-4">
          <input
            className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-[14px] text-gray-700 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-4 focus:ring-blue-50"
            defaultValue="Tailor Davis"
          />
          <input
            className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-[14px] text-gray-700 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-4 focus:ring-blue-50"
            defaultValue="tailor@orbitflow.io"
            type="email"
          />
          <input
            className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-[14px] text-gray-700 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-4 focus:ring-blue-50"
            onChange={(event) => setSubject(event.target.value)}
            placeholder="Subject"
            value={subject}
          />
          <textarea
            className="min-h-32 w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-[14px] leading-6 text-gray-700 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-4 focus:ring-blue-50"
            placeholder="Message"
          />
          <button
            className="inline-flex h-10 w-full items-center justify-center rounded-xl bg-[#3156e7] px-4 text-[14px] font-medium text-white shadow-sm shadow-blue-200 transition hover:bg-[#284bd4] active:scale-95 disabled:cursor-wait disabled:opacity-70 focus:outline-none focus:ring-4 focus:ring-blue-100"
            disabled={saving}
            onClick={submitTicket}
            type="button"
          >
            {saving ? "Submitting..." : "Submit Ticket"}
          </button>
        </div>
      </Modal>
    </DashboardLayout>
  );
}

export default Support;
