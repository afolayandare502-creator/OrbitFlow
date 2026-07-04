import { useMemo, useState } from "react";
import { FiPlus, FiSearch } from "react-icons/fi";

import TeamMemberCard from "../../components/TeamMemberCard/TeamMemberCard";
import Modal from "../../components/ui/Modal";
import { useToast } from "../../components/ui/ToastProvider";
import DashboardLayout from "../../layouts/DashboardLayout";

const filters = ["All", "Designers", "Developers", "Managers", "Support"];

const initialMembers = [
  {
    name: "Darrell Steward",
    title: "Product Manager",
    department: "Managers",
    status: "Online",
    activeTasks: 12,
    completedTasks: 34,
    workload: 68,
    avatar: "https://i.pravatar.cc/96?img=3",
  },
  {
    name: "Annette Black",
    title: "Senior UI Designer",
    department: "Designers",
    status: "Online",
    activeTasks: 14,
    completedTasks: 27,
    workload: 74,
    avatar: "https://i.pravatar.cc/96?img=11",
  },
  {
    name: "Guy Hawkins",
    title: "Backend Developer",
    department: "Developers",
    status: "Offline",
    activeTasks: 19,
    completedTasks: 42,
    workload: 86,
    avatar: "https://i.pravatar.cc/96?img=8",
  },
  {
    name: "Leslie Alexander",
    title: "Customer Support Lead",
    department: "Support",
    status: "Online",
    activeTasks: 6,
    completedTasks: 31,
    workload: 48,
    avatar: "https://i.pravatar.cc/96?img=5",
  },
  {
    name: "Jacob Jones",
    title: "Frontend Developer",
    department: "Developers",
    status: "Online",
    activeTasks: 6,
    completedTasks: 24,
    workload: 52,
    avatar: "https://i.pravatar.cc/96?img=14",
  },
  {
    name: "Ronald Richards",
    title: "Operations Manager",
    department: "Managers",
    status: "Offline",
    activeTasks: 9,
    completedTasks: 38,
    workload: 61,
    avatar: "https://i.pravatar.cc/96?img=18",
  },
  {
    name: "Arafat Nayeem",
    title: "Success Specialist",
    department: "Support",
    status: "Online",
    activeTasks: 8,
    completedTasks: 29,
    workload: 57,
    avatar: "https://i.pravatar.cc/96?img=15",
  },
  {
    name: "Jenny Wilson",
    title: "Brand Designer",
    department: "Designers",
    status: "Offline",
    activeTasks: 5,
    completedTasks: 22,
    workload: 44,
    avatar: "https://i.pravatar.cc/96?img=9",
  },
];

function Teams() {
  const { showToast } = useToast();
  const [members, setMembers] = useState(initialMembers);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [inviteOpen, setInviteOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: "",
    title: "Team Member",
    department: "Support",
  });

  const filteredMembers = useMemo(() => {
    const query = search.trim().toLowerCase();
    return members.filter((member) => {
      const matchesFilter = filter === "All" || member.department === filter;
      const matchesSearch = [member.name, member.title, member.department]
        .join(" ")
        .toLowerCase()
        .includes(query);
      return matchesFilter && matchesSearch;
    });
  }, [filter, members, search]);

  const inviteMember = () => {
    if (!form.name.trim()) {
      showToast("Member name is required.", "error");
      return;
    }
    setSaving(true);
    window.setTimeout(() => {
      setMembers((current) => [
        {
          ...form,
          status: "Online",
          activeTasks: 0,
          completedTasks: 0,
          workload: 12,
          avatar: "https://i.pravatar.cc/96?img=20",
        },
        ...current,
      ]);
      setSaving(false);
      setInviteOpen(false);
      setForm({ name: "", title: "Team Member", department: "Support" });
      showToast("Team member invited.");
    }, 700);
  };

  return (
    <DashboardLayout>
      <div className="mx-auto min-h-screen max-w-[1400px] px-4 py-4 sm:px-4">
        <section className="rounded-[22px] border border-gray-200 bg-white px-4 py-4 shadow-[0_18px_45px_rgba(15,23,42,0.06)] sm:px-6">
          <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h1 className="text-2xl font-semibold leading-8 text-gray-950">
                Team Members
              </h1>
              <p className="mt-2 text-[14px] leading-5 text-gray-500">
                Track capacity, availability, and team workload across OrbitFlow.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <label className="flex h-10 min-w-0 items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-3.5 text-gray-400 transition focus-within:border-blue-300 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-50 sm:w-[320px]">
                <FiSearch className="h-5 w-5 shrink-0" />
                <input
                  aria-label="Search team members"
                  className="h-full w-full bg-transparent text-[14px] text-gray-700 placeholder:text-gray-400 outline-none"
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search team members..."
                  type="search"
                  value={search}
                />
              </label>

              <button
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#3156e7] px-4 text-[14px] font-medium text-white shadow-sm shadow-blue-200 transition hover:bg-[#284bd4] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus:ring-4 focus:ring-blue-100"
                onClick={() => setInviteOpen(true)}
                type="button"
              >
                <FiPlus className="h-5 w-5" />
                <span>Invite Member</span>
              </button>
            </div>
          </div>
        </section>

        <section className="mt-4 rounded-[22px] border border-gray-200 bg-white p-4 shadow-[0_14px_35px_rgba(15,23,42,0.04)] sm:p-5">
          <div className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                className={[
                  "h-10 rounded-xl px-4 text-[14px] font-semibold transition active:scale-95 focus:outline-none focus:ring-4 focus:ring-blue-100",
                  item === filter
                    ? "bg-[#3156e7] text-white shadow-sm shadow-blue-200"
                    : "border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 hover:text-gray-950",
                ].join(" ")}
                key={item}
                onClick={() => setFilter(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        <section className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-4">
          {filteredMembers.map((member) => (
            <TeamMemberCard key={member.name} member={member} />
          ))}
        </section>
      </div>

      <Modal
        isOpen={inviteOpen}
        onClose={() => setInviteOpen(false)}
        title="Invite Member"
      >
        <div className="space-y-4">
          {["name", "title", "department"].map((field) => (
            <label className="block" key={field}>
              <span className="text-[13px] font-semibold uppercase tracking-normal text-gray-400">
                {field}
              </span>
              <input
                className="mt-2 h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-[14px] text-gray-700 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-4 focus:ring-blue-50"
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    [field]: event.target.value,
                  }))
                }
                value={form[field]}
              />
            </label>
          ))}
          <button
            className="inline-flex h-10 w-full items-center justify-center rounded-xl bg-[#3156e7] px-4 text-[14px] font-medium text-white shadow-sm shadow-blue-200 transition hover:bg-[#284bd4] active:scale-95 disabled:cursor-wait disabled:opacity-70 focus:outline-none focus:ring-4 focus:ring-blue-100"
            disabled={saving}
            onClick={inviteMember}
            type="button"
          >
            {saving ? "Inviting..." : "Invite Member"}
          </button>
        </div>
      </Modal>
    </DashboardLayout>
  );
}

export default Teams;
