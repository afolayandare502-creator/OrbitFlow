
import { useMemo, useState } from "react";
import {
  FiArchive,
  FiClock,
  FiPaperclip,
  FiSearch,
  FiSend,
} from "react-icons/fi";

import { useToast } from "../ui/ToastProvider";

const initialConversations = [
  {
    id: "conv-001",
    sender: "Arafat Nayeem",
    role: "Customer Success",
    subject: "Enterprise onboarding follow-up",
    preview: "Can we confirm the migration checklist before Friday?",
    timestamp: "11:42 AM",
    unread: 3,
    avatar: "https://i.pravatar.cc/80?img=15",
    active: true,
  },
  {
    id: "conv-002",
    sender: "Leslie Alexander",
    role: "Finance",
    subject: "Invoice #INV-2891 retry",
    preview: "The payment issue has been converted into a task.",
    timestamp: "10:18 AM",
    unread: 1,
    avatar: "https://i.pravatar.cc/80?img=5",
  },
  {
    id: "conv-003",
    sender: "Guy Hawkins",
    role: "Engineering",
    subject: "Slack webhook errors",
    preview: "I added logs around the intermittent delivery failure.",
    timestamp: "Yesterday",
    unread: 0,
    avatar: "https://i.pravatar.cc/80?img=8",
  },
  {
    id: "conv-004",
    sender: "Annette Black",
    role: "Design",
    subject: "Mobile responsive review",
    preview: "The task table looks good on tablet after the last pass.",
    timestamp: "Jun 14",
    unread: 0,
    avatar: "https://i.pravatar.cc/80?img=11",
  },
  {
    id: "conv-005",
    sender: "Darrell Steward",
    role: "Product",
    subject: "Weekly planning notes",
    preview: "Sharing the action items for next week's sprint.",
    timestamp: "Jun 13",
    unread: 2,
    avatar: "https://i.pravatar.cc/80?img=3",
  },
];

const messages = [
  {
    id: "msg-001",
    sender: "Arafat Nayeem",
    time: "11:12 AM",
    body: "Hey Tailor, the enterprise onboarding team is ready to move ahead. Can we confirm the migration checklist before Friday?",
    avatar: "https://i.pravatar.cc/80?img=15",
  },
  {
    id: "msg-002",
    sender: "Tailor Davis",
    time: "11:24 AM",
    body: "Yes. I linked the checklist to the active task and added the implementation owners. I will send the final timeline shortly.",
    avatar: "https://i.pravatar.cc/80?img=12",
    own: true,
  },
  {
    id: "msg-003",
    sender: "Arafat Nayeem",
    time: "11:42 AM",
    body: "Perfect. Please include the Slack and Gmail context so support has the full thread history in one place.",
    avatar: "https://i.pravatar.cc/80?img=15",
  },
];

function ConversationItem({ conversation, onSelect }) {
  return (
    <button
      className={[
        "w-full rounded-2xl border p-4 text-left transition",
        conversation.active
          ? "border-blue-100 bg-blue-50/70 shadow-[0_10px_24px_rgba(49,86,231,0.08)]"
          : "border-transparent bg-white hover:border-gray-100 hover:bg-gray-50",
      ].join(" ")}
      onClick={() => onSelect(conversation.id)}
      type="button"
    >
      <div className="flex items-start gap-3">
        <img
          alt={conversation.sender}
          className="h-10 w-11 shrink-0 rounded-full object-cover ring-1 ring-gray-200"
          src={conversation.avatar}
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-[15px] font-semibold text-gray-950">
                {conversation.sender}
              </p>
              <p className="mt-0.5 truncate text-[13px] text-gray-400">
                {conversation.role}
              </p>
            </div>
            <span className="whitespace-nowrap text-[12px] font-medium text-gray-400">
              {conversation.timestamp}
            </span>
          </div>

          <p className="mt-3 truncate text-[14px] font-semibold text-gray-800">
            {conversation.subject}
          </p>
          <div className="mt-1 flex items-center gap-3">
            <p className="min-w-0 flex-1 truncate text-[13px] leading-5 text-gray-500">
              {conversation.preview}
            </p>
            {conversation.unread > 0 ? (
              <span className="flex h-6 min-w-6 shrink-0 items-center justify-center rounded-full bg-[#3156e7] px-2 text-[12px] font-semibold text-white">
                {conversation.unread}
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </button>
  );
}

function MessageBubble({ message }) {
  return (
    <article
      className={[
        "flex gap-3",
        message.own ? "flex-row-reverse text-right" : "",
      ].join(" ")}
    >
      <img
        alt={message.sender}
        className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-gray-200"
        src={message.avatar}
      />
      <div className={["max-w-[680px]", message.own ? "items-end" : ""].join(" ")}>
        <div
          className={[
            "flex items-center gap-2",
            message.own ? "justify-end" : "",
          ].join(" ")}
        >
          <p className="text-[14px] font-semibold text-gray-950">
            {message.sender}
          </p>
          <span className="text-[12px] font-medium text-gray-400">
            {message.time}
          </span>
        </div>
        <p
          className={[
            "mt-2 rounded-2xl px-4 py-3 text-[14px] leading-6 shadow-sm",
            message.own
              ? "bg-[#3156e7] text-white"
              : "border border-gray-100 bg-gray-50 text-gray-600",
          ].join(" ")}
        >
          {message.body}
        </p>
      </div>
    </article>
  );
}

function InboxPanel() {
  const { showToast } = useToast();
  const [conversations, setConversations] = useState(initialConversations);
  const [selectedId, setSelectedId] = useState(initialConversations[0].id);
  const [snoozeOpen, setSnoozeOpen] = useState(false);
  const [snoozedUntil, setSnoozedUntil] = useState("");

  const selected = useMemo(
    () =>
      conversations.find((conversation) => conversation.id === selectedId) ||
      conversations[0],
    [conversations, selectedId],
  );

  const archiveSelected = () => {
    setConversations((current) => {
      const remaining = current.filter((conversation) => conversation.id !== selected.id);
      setSelectedId(remaining[0]?.id || "");
      return remaining;
    });
    showToast("Conversation archived.");
  };

  const snoozeConversation = (label) => {
    setSnoozedUntil(label);
    setSnoozeOpen(false);
    showToast(`Conversation snoozed until ${label}.`);
  };

  if (!selected) {
    return (
      <section className="rounded-[24px] border border-gray-200 bg-white p-5 text-center shadow-[0_14px_35px_rgba(15,23,42,0.04)]">
        <p className="text-[18px] font-semibold text-gray-950">Inbox empty</p>
        <p className="mt-2 text-[14px] text-gray-500">
          Archived conversations stay local in this mock interface.
        </p>
      </section>
    );
  }

  return (
    <section className="grid grid-cols-1 gap-5 xl:grid-cols-[390px_minmax(0,1fr)]">
      <aside className="rounded-[24px] border border-gray-200 bg-white p-5 shadow-[0_14px_35px_rgba(15,23,42,0.04)]">
        <label className="flex h-10 items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-3.5 text-gray-400 transition focus-within:border-blue-300 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-50">
          <FiSearch className="h-5 w-5 shrink-0" />
          <input
            aria-label="Search conversations"
            className="h-full w-full bg-transparent text-[15px] text-gray-700 placeholder:text-gray-400 outline-none"
            placeholder="Search conversations..."
            type="search"
          />
        </label>

        <div className="mt-4 flex flex-col gap-2">
          {conversations.map((conversation) => (
            <ConversationItem
              conversation={{
                ...conversation,
                active: conversation.id === selected.id,
              }}
              key={conversation.id}
              onSelect={setSelectedId}
            />
          ))}
        </div>
      </aside>

      <section className="flex min-h-[680px] flex-col rounded-[24px] border border-gray-200 bg-white shadow-[0_14px_35px_rgba(15,23,42,0.04)]">
        <div className="flex flex-col gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <img
              alt={selected.sender}
              className="h-10 w-12 rounded-full object-cover ring-1 ring-gray-200"
              src={selected.avatar}
            />
            <div className="min-w-0">
              <h2 className="truncate text-lg font-semibold text-gray-950">
                {selected.subject}
              </h2>
              <p className="mt-1 truncate text-[14px] text-gray-500">
                {selected.sender} · {selected.role}
              </p>
            </div>
          </div>

          <div className="relative flex items-center gap-2">
            <button
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 text-[14px] font-medium text-gray-600 shadow-sm transition hover:bg-gray-50 active:scale-95 focus:outline-none focus:ring-4 focus:ring-gray-100"
              onClick={archiveSelected}
              type="button"
            >
              <FiArchive className="h-4 w-4" />
              Archive
            </button>
            <button
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 text-[14px] font-medium text-gray-600 shadow-sm transition hover:bg-gray-50 active:scale-95 focus:outline-none focus:ring-4 focus:ring-gray-100"
              onClick={() => setSnoozeOpen((open) => !open)}
              type="button"
            >
              <FiClock className="h-4 w-4" />
              {snoozedUntil ? `Snoozed: ${snoozedUntil}` : "Snooze"}
            </button>
            {snoozeOpen ? (
              <div className="absolute right-0 top-12 z-20 w-44 rounded-2xl border border-gray-200 bg-white p-2 shadow-[0_18px_45px_rgba(15,23,42,0.14)]">
                {["Tomorrow", "Next week", "Next month"].map((label) => (
                  <button
                    className="w-full rounded-xl px-3 py-2 text-left text-[14px] font-medium text-gray-600 transition hover:bg-gray-50 hover:text-gray-950"
                    key={label}
                    onClick={() => snoozeConversation(label)}
                    type="button"
                  >
                    {label}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-5 overflow-y-auto p-5">
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
        </div>

        <div className="border-t border-gray-100 p-5">
          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-3 focus-within:border-blue-300 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-50">
            <textarea
              aria-label="Reply message"
              className="min-h-24 w-full resize-none bg-transparent text-[15px] leading-6 text-gray-700 placeholder:text-gray-400 outline-none"
              placeholder="Write a reply..."
            />
            <div className="mt-3 flex items-center justify-between gap-3">
              <button
                aria-label="Attach file"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-gray-400 transition hover:bg-white hover:text-gray-700"
                type="button"
              >
                <FiPaperclip className="h-5 w-5" />
              </button>

              <button
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#3156e7] px-4 text-[15px] font-medium text-white shadow-sm shadow-blue-200 transition hover:bg-[#284bd4] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus:ring-4 focus:ring-blue-100"
                onClick={() => showToast("Reply sent.")}
                type="button"
              >
                <FiSend className="h-4 w-4" />
                Send
              </button>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}

export default InboxPanel;
