import {
  HiOutlineClipboardDocumentList,
  HiOutlineInboxStack,
  HiOutlineRectangleStack,
} from "react-icons/hi2";
import {
  FiClock,
  FiCreditCard,
  FiFileText,
  FiLink,
  FiMail,
  FiSlack,
  FiUpload,
  FiUserPlus,
  FiUsers,
  FiVideo,
} from "react-icons/fi";

import ConnectTools from "../../components/ConnectTools/ConnectTools";
import DashboardCard from "../../components/DashboardCard/DashboardCard";
import Header from "../../components/Header/Header";
import StatCard from "../../components/StatCard/StatCard";
import TaskCard from "../../components/TaskCard/TaskCard";
import TeamWorkload from "../../components/TeamWorkload/TeamWorkload";
import DashboardLayout from "../../layouts/DashboardLayout";

const stats = [
  {
    title: "Active Tasks",
    value: "12",
    subtitle: "In total",
    icon: HiOutlineClipboardDocumentList,
    iconClassName: "text-[#3156e7]",
  },
  {
    title: "Open Threads",
    value: "29",
    subtitle: "12 new",
    icon: HiOutlineRectangleStack,
    iconClassName: "text-emerald-500",
  },
  {
    title: "Waiting for Reply",
    value: "19",
    subtitle: "3 overdue",
    icon: FiClock,
    iconClassName: "text-orange-500",
  },
  {
    title: "Task Converted",
    value: "34",
    subtitle: "this week",
    icon: HiOutlineInboxStack,
    iconClassName: "text-violet-500",
  },
];

const needsAttentionTasks = [
  {
    title: "API Rate Limiting Issue — Enterprise Plan",
    description: "We're hitting the 1000 req/min cap on the production thread.",
    status: "In Progress",
    statusTone: "inProgress",
    time: "30 min ago",
    icon: FiMail,
    iconClassName: "text-[#ea4335]",
    iconWrapperClassName: "bg-gray-50",
  },
  {
    title: "Slack Integration Bug — Webhook Failures",
    description: "Webhook delivery is failing intermittently for team updates.",
    status: "New",
    statusTone: "new",
    time: "Yesterday, 11:20 AM",
    icon: FiSlack,
    iconClassName: "text-[#36c5f0]",
    iconWrapperClassName: "bg-gray-50",
  },
  {
    title: "Payment Failed — Invoice #INV-2891",
    description: "Invoice #INV-2891 for $4,200 failed to process.",
    status: "Converted",
    statusTone: "converted",
    time: "Aug 03",
    icon: FiCreditCard,
    iconClassName: "text-gray-500",
    iconWrapperClassName: "bg-gray-50",
  },
];

const activities = [
  {
    name: "Tailor Davis",
    description: "linked this task to Notion. Priority set to Medium",
    time: "Yesterday, 2:30 PM",
    avatar: "https://i.pravatar.cc/80?img=12",
    icon: FiLink,
  },
  {
    name: "Arafat Nayeem",
    description: "uploaded 2026 Strategy Document",
    time: "Yesterday, 2:30 PM",
    initials: "AN",
    icon: FiUpload,
    attachment: "strategy-docs26.txt (4mb)",
  },
  {
    name: "Tailor Davis",
    description: "assigned 3 members to this task.",
    time: "Yesterday, 11:20 AM",
    avatar: "https://i.pravatar.cc/80?img=12",
    icon: FiUserPlus,
  },
];

const activeTasks = [
  {
    title: "Enterprise Onboarding Issues, Provisioni...",
    status: "In Progress",
    statusTone: "inProgress",
    time: "Today, 11:20 AM",
    icon: FiFileText,
    accentClassName: "bg-emerald-400",
    avatars: [
      { alt: "Darrell Steward", src: "https://i.pravatar.cc/40?img=3" },
      { alt: "Leslie Alexander", src: "https://i.pravatar.cc/40?img=5" },
      { alt: "Guy Hawkins", src: "https://i.pravatar.cc/40?img=8" },
    ],
  },
  {
    title: "Review mobile responsiveness issues on...",
    status: "Not Started",
    statusTone: "notStarted",
    time: "Today, 11:20 AM",
    icon: FiVideo,
    accentClassName: "bg-gray-400",
    avatars: [{ alt: "Annette Black", src: "https://i.pravatar.cc/40?img=11" }],
  },
  {
    title: "Weekly Meeting with team member",
    status: "In Progress",
    statusTone: "inProgress",
    time: "Today, 11:20 AM",
    icon: FiUsers,
    accentClassName: "bg-amber-400",
    avatars: [
      { alt: "Jacob Jones", src: "https://i.pravatar.cc/40?img=14" },
      { alt: "Ronald Richards", src: "https://i.pravatar.cc/40?img=18" },
    ],
  },
  {
    title: "Meeting with James Brown",
    status: "Not Started",
    statusTone: "notStarted",
    time: "Today, 11:20 AM",
    icon: FiVideo,
    accentClassName: "bg-gray-300",
  },
];

function ActivityItem({ activity }) {
  const Icon = activity.icon;

  return (
    <article className="flex gap-2.5 py-3">
      {activity.avatar ? (
        <img
          alt={activity.name}
          className="h-8 w-8 shrink-0 rounded-full object-cover ring-1 ring-gray-200"
          src={activity.avatar}
        />
      ) : (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-xs font-semibold text-white">
          {activity.initials}
        </div>
      )}

      <div className="min-w-0 flex-1">
        <p className="text-sm leading-5 text-gray-600">
          <span className="font-semibold text-gray-950">{activity.name}</span>{" "}
          {activity.description}
        </p>

        {activity.attachment ? (
          <div className="mt-2 inline-flex max-w-full items-center gap-2 rounded-lg border border-gray-200 px-2.5 py-1 text-xs font-medium text-gray-500">
            <FiFileText className="h-4 w-4 shrink-0" />
            <span className="truncate">{activity.attachment}</span>
          </div>
        ) : null}

        <div className="mt-2 flex items-center gap-2 text-xs font-medium text-gray-500">
          <Icon className="h-4 w-4" />
          <span>{activity.time}</span>
        </div>
      </div>
    </article>
  );
}

function Dashboard() {
  return (
    <DashboardLayout>
      <div className="mx-auto min-h-screen max-w-[1400px] px-4 py-4 sm:px-4">
        <Header />

        <section className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </section>

        <section className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          <DashboardCard badge="5" badgeTone="red" showSeeAll title="Needs Attention">
            <div className="divide-y divide-dashed divide-gray-200">
              {needsAttentionTasks.map((task) => (
                <TaskCard item={task} key={task.title} />
              ))}
            </div>
          </DashboardCard>

          <DashboardCard badge="5" title="Recent Activity">
            <div className="divide-y divide-dashed divide-gray-200">
              {activities.map((activity) => (
                <ActivityItem activity={activity} key={activity.description} />
              ))}
            </div>
          </DashboardCard>

          <DashboardCard badge="5" showSeeAll title="Active Tasks">
            <div className="divide-y divide-dashed divide-gray-200">
              {activeTasks.map((task) => (
                <TaskCard compact item={task} key={task.title} />
              ))}
            </div>
          </DashboardCard>
        </section>

        <section className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(320px,1fr)]">
          <TeamWorkload />
          <ConnectTools />
        </section>
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;
