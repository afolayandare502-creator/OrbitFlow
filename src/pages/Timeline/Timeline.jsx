import { useState } from "react";
import {
  FiCalendar,
  FiCheckCircle,
  FiChevronLeft,
  FiChevronRight,
  FiClock,
  FiFlag,
  FiPlus,
  FiUsers,
} from "react-icons/fi";

import Modal from "../../components/ui/Modal";
import { useToast } from "../../components/ui/ToastProvider";
import DashboardLayout from "../../layouts/DashboardLayout";

const summaryCards = [
  { label: "Milestones", value: "6", icon: FiFlag, color: "text-[#3156e7]" },
  { label: "Meetings", value: "4", icon: FiUsers, color: "text-emerald-500" },
  { label: "Deadlines", value: "9", icon: FiClock, color: "text-orange-500" },
  { label: "Completed", value: "12", icon: FiCheckCircle, color: "text-violet-500" },
];

const initialEvents = [
  {
    title: "Enterprise onboarding kickoff",
    type: "Milestone",
    date: "Apr 28",
    time: "9:30 AM",
    description: "Finalize customer goals, owners, and implementation scope.",
    tone: "blue",
    icon: FiFlag,
  },
  {
    title: "Design review with product team",
    type: "Meeting",
    date: "Apr 29",
    time: "11:00 AM",
    description: "Review task table, mobile inbox, and card spacing updates.",
    tone: "green",
    icon: FiUsers,
  },
  {
    title: "Slack webhook retry task due",
    type: "Deadline",
    date: "May 01",
    time: "4:00 PM",
    description: "Engineering deadline for integration retry handling.",
    tone: "orange",
    icon: FiClock,
  },
  {
    title: "Billing follow-up completed",
    type: "Completed",
    date: "May 02",
    time: "2:15 PM",
    description: "Invoice recovery workflow was resolved and documented.",
    tone: "purple",
    icon: FiCheckCircle,
  },
  {
    title: "Release readiness milestone",
    type: "Milestone",
    date: "May 06",
    time: "10:00 AM",
    description: "QA signoff, customer notes, and rollout communication.",
    tone: "blue",
    icon: FiFlag,
  },
];

const upcomingMeetings = [
  { title: "Weekly team sync", time: "Today, 2:30 PM", attendees: "8 members" },
  { title: "Customer onboarding review", time: "Tomorrow, 10:00 AM", attendees: "4 members" },
  { title: "Design QA checkpoint", time: "Friday, 1:00 PM", attendees: "5 members" },
];

const taskDeadlines = [
  { title: "Mobile responsive pass", due: "Apr 30", priority: "Medium" },
  { title: "Permissions matrix", due: "May 02", priority: "High" },
  { title: "Strategy document upload", due: "May 04", priority: "Low" },
];

const toneStyles = {
  blue: "bg-blue-50 text-[#3156e7] ring-blue-100",
  green: "bg-emerald-50 text-emerald-600 ring-emerald-100",
  orange: "bg-orange-50 text-orange-600 ring-orange-100",
  purple: "bg-violet-50 text-violet-600 ring-violet-100",
};

const priorityStyles = {
  Low: "bg-sky-50 text-sky-600 ring-sky-100",
  Medium: "bg-amber-50 text-amber-600 ring-amber-100",
  High: "bg-rose-50 text-rose-600 ring-rose-100",
};

function SummaryCard({ card }) {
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

function TimelineEvent({ event }) {
  const Icon = event.icon;

  return (
    <article className="relative pl-12">
      <div className="absolute left-[17px] top-0 h-full w-px bg-gray-200" />
      <div
        className={[
          "absolute left-0 top-1 flex h-9 w-9 items-center justify-center rounded-full ring-4 ring-white",
          toneStyles[event.tone],
        ].join(" ")}
      >
        <Icon className="h-4 w-4" />
      </div>

      <div className="rounded-[22px] border border-gray-200 bg-white p-5 shadow-[0_14px_35px_rgba(15,23,42,0.04)]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <span
              className={[
                "inline-flex h-7 items-center rounded-md px-3 text-[13px] font-semibold ring-1",
                toneStyles[event.tone],
              ].join(" ")}
            >
              {event.type}
            </span>
            <h2 className="mt-3 text-[18px] font-semibold leading-6 text-gray-950">
              {event.title}
            </h2>
            <p className="mt-2 text-[14px] leading-6 text-gray-500">
              {event.description}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2 text-[14px] font-medium text-gray-500">
            <FiCalendar className="h-4 w-4" />
            <span>
              {event.date} · {event.time}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

function SideListCard({ children, title }) {
  return (
    <section className="rounded-[22px] border border-gray-200 bg-white p-5 shadow-[0_14px_35px_rgba(15,23,42,0.04)]">
      <h2 className="text-lg font-semibold leading-6 text-gray-950">
        {title}
      </h2>
      <div className="mt-4 divide-y divide-dashed divide-gray-200">
        {children}
      </div>
    </section>
  );
}

function Timeline() {
  const { showToast } = useToast();
  const [monthIndex, setMonthIndex] = useState(3);
  const [events, setEvents] = useState(initialEvents);
  const [eventOpen, setEventOpen] = useState(false);
  const [eventTitle, setEventTitle] = useState("");
  const months = [
    "January 2026",
    "February 2026",
    "March 2026",
    "April 2026",
    "May 2026",
    "June 2026",
    "July 2026",
  ];

  const addEvent = () => {
    if (!eventTitle.trim()) {
      showToast("Event title is required.", "error");
      return;
    }
    setEvents((current) => [
      {
        title: eventTitle,
        type: "Milestone",
        date: months[monthIndex].slice(0, 3) + " 15",
        time: "1:00 PM",
        description: "Created locally from the Add Event modal.",
        tone: "blue",
        icon: FiFlag,
      },
      ...current,
    ]);
    setEventTitle("");
    setEventOpen(false);
    showToast("Event added to timeline.");
  };

  return (
    <DashboardLayout>
      <div className="mx-auto min-h-screen max-w-[1400px] px-4 py-4 sm:px-4">
        <section className="rounded-[22px] border border-gray-200 bg-white px-4 py-4 shadow-[0_18px_45px_rgba(15,23,42,0.06)] sm:px-6">
          <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h1 className="text-2xl font-semibold leading-8 text-gray-950">
                Timeline
              </h1>
              <p className="mt-2 text-[14px] leading-5 text-gray-500">
                Track milestones, meetings, deadlines, and completed work.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex h-10 items-center rounded-xl border border-gray-200 bg-white shadow-sm">
                <button
                  aria-label="Previous month"
                  className="flex h-10 w-12 items-center justify-center text-gray-500 transition hover:text-gray-950 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus:ring-4 focus:ring-gray-100"
                  disabled={monthIndex === 0}
                  onClick={() => setMonthIndex((index) => Math.max(0, index - 1))}
                  type="button"
                >
                  <FiChevronLeft className="h-5 w-5" />
                </button>
                <div className="border-x border-gray-200 px-4 text-[14px] font-semibold text-gray-950">
                  {months[monthIndex]}
                </div>
                <button
                  aria-label="Next month"
                  className="flex h-10 w-12 items-center justify-center text-gray-500 transition hover:text-gray-950 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus:ring-4 focus:ring-gray-100"
                  disabled={monthIndex === months.length - 1}
                  onClick={() =>
                    setMonthIndex((index) => Math.min(months.length - 1, index + 1))
                  }
                  type="button"
                >
                  <FiChevronRight className="h-5 w-5" />
                </button>
              </div>

              <button
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#3156e7] px-4 text-[14px] font-medium text-white shadow-sm shadow-blue-200 transition hover:bg-[#284bd4] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus:ring-4 focus:ring-blue-100"
                onClick={() => setEventOpen(true)}
                type="button"
              >
                <FiPlus className="h-5 w-5" />
                Add Event
              </button>
            </div>
          </div>
        </section>

        <section className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {summaryCards.map((card) => (
            <SummaryCard card={card} key={card.label} />
          ))}
        </section>

        <section className="mt-4 grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_380px]">
          <div className="flex flex-col gap-5">
            {events.map((event) => (
              <TimelineEvent event={event} key={event.title} />
            ))}
          </div>

          <div className="flex flex-col gap-5">
            <SideListCard title="Upcoming Meetings">
              {upcomingMeetings.map((meeting) => (
                <article className="py-4" key={meeting.title}>
                  <p className="text-[14px] font-semibold text-gray-950">
                    {meeting.title}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-3 text-[13px] font-medium text-gray-500">
                    <span>{meeting.time}</span>
                    <span>{meeting.attendees}</span>
                  </div>
                </article>
              ))}
            </SideListCard>

            <SideListCard title="Task Deadlines">
              {taskDeadlines.map((task) => (
                <article
                  className="flex items-center justify-between gap-4 py-4"
                  key={task.title}
                >
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-semibold text-gray-950">
                      {task.title}
                    </p>
                    <p className="mt-1 text-[13px] font-medium text-gray-500">
                      Due {task.due}
                    </p>
                  </div>
                  <span
                    className={[
                      "inline-flex h-7 shrink-0 items-center rounded-md px-3 text-[13px] font-semibold ring-1",
                      priorityStyles[task.priority],
                    ].join(" ")}
                  >
                    {task.priority}
                  </span>
                </article>
              ))}
            </SideListCard>
          </div>
        </section>
      </div>

      <Modal
        isOpen={eventOpen}
        onClose={() => setEventOpen(false)}
        title="Add Event"
      >
        <div className="space-y-4">
          <label className="block">
            <span className="text-[13px] font-semibold uppercase tracking-normal text-gray-400">
              Event title
            </span>
            <input
              className="mt-2 h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-[14px] text-gray-700 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-4 focus:ring-blue-50"
              onChange={(event) => setEventTitle(event.target.value)}
              placeholder="Milestone name"
              value={eventTitle}
            />
          </label>
          <button
            className="inline-flex h-10 w-full items-center justify-center rounded-xl bg-[#3156e7] px-4 text-[14px] font-medium text-white shadow-sm shadow-blue-200 transition hover:bg-[#284bd4] active:scale-95 focus:outline-none focus:ring-4 focus:ring-blue-100"
            onClick={addEvent}
            type="button"
          >
            Add Event
          </button>
        </div>
      </Modal>
    </DashboardLayout>
  );
}

export default Timeline;
