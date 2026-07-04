import { useState } from "react";
import { FiFilter, FiPlus, FiSliders } from "react-icons/fi";

import InboxPanel from "../../components/InboxPanel/InboxPanel";
import Modal from "../../components/ui/Modal";
import { useToast } from "../../components/ui/ToastProvider";
import DashboardLayout from "../../layouts/DashboardLayout";

function Inbox() {
  const { showToast } = useToast();
  const [composeOpen, setComposeOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [sending, setSending] = useState(false);

  const sendThread = () => {
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setComposeOpen(false);
      showToast("New thread created.");
    }, 700);
  };

  return (
    <DashboardLayout>
      <div className="mx-auto min-h-screen max-w-[1400px] px-4 py-4 sm:px-4">
        <section className="rounded-[22px] border border-gray-200 bg-white px-4 py-4 shadow-[0_18px_45px_rgba(15,23,42,0.06)] sm:px-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-2xl font-semibold leading-8 text-gray-950">
                Inbox
              </h1>
              <p className="mt-2 text-[14px] leading-5 text-gray-500">
                Review customer threads, linked tasks, and team replies.
              </p>
            </div>

            <div className="relative flex flex-wrap items-center gap-3">
              <button
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#3156e7] px-4 text-[14px] font-medium text-white shadow-sm shadow-blue-200 transition hover:bg-[#284bd4] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus:ring-4 focus:ring-blue-100"
                onClick={() => setComposeOpen(true)}
                type="button"
              >
                <FiPlus className="h-5 w-5" />
                <span>New Thread</span>
              </button>

              <button
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 text-[14px] font-medium text-gray-600 shadow-sm transition hover:bg-gray-50 hover:text-gray-950 active:scale-95 focus:outline-none focus:ring-4 focus:ring-gray-100"
                onClick={() => {
                  setFilterOpen((open) => !open);
                  setSortOpen(false);
                }}
                type="button"
              >
                <FiFilter className="h-5 w-5" />
                <span>Filter</span>
              </button>

              <button
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 text-[14px] font-medium text-gray-600 shadow-sm transition hover:bg-gray-50 hover:text-gray-950 active:scale-95 focus:outline-none focus:ring-4 focus:ring-gray-100"
                onClick={() => {
                  setSortOpen((open) => !open);
                  setFilterOpen(false);
                }}
                type="button"
              >
                <FiSliders className="h-5 w-5" />
                <span>Sort</span>
              </button>

              {filterOpen ? (
                <div className="absolute right-20 top-14 z-20 w-48 rounded-2xl border border-gray-200 bg-white p-2 shadow-[0_18px_45px_rgba(15,23,42,0.14)]">
                  {["All threads", "Unread", "Assigned to me", "Archived"].map((item) => (
                    <button
                      className="w-full rounded-xl px-3 py-2 text-left text-[14px] font-medium text-gray-600 transition hover:bg-gray-50 hover:text-gray-950"
                      key={item}
                      onClick={() => {
                        setFilterOpen(false);
                        showToast(`${item} filter applied.`);
                      }}
                      type="button"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              ) : null}

              {sortOpen ? (
                <div className="absolute right-0 top-14 z-20 w-48 rounded-2xl border border-gray-200 bg-white p-2 shadow-[0_18px_45px_rgba(15,23,42,0.14)]">
                  {["Newest first", "Oldest first", "Most unread"].map((item) => (
                    <button
                      className="w-full rounded-xl px-3 py-2 text-left text-[14px] font-medium text-gray-600 transition hover:bg-gray-50 hover:text-gray-950"
                      key={item}
                      onClick={() => {
                        setSortOpen(false);
                        showToast(`${item} sorting applied.`);
                      }}
                      type="button"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </section>

        <div className="mt-4">
          <InboxPanel />
        </div>
      </div>

      <Modal
        isOpen={composeOpen}
        onClose={() => setComposeOpen(false)}
        title="New Thread"
      >
        <div className="space-y-4">
          {["Recipient", "Subject"].map((label) => (
            <label className="block" key={label}>
              <span className="text-[13px] font-semibold uppercase tracking-normal text-gray-400">
                {label}
              </span>
              <input
                className="mt-2 h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-[14px] text-gray-700 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-4 focus:ring-blue-50"
                placeholder={label}
              />
            </label>
          ))}
          <textarea
            className="min-h-32 w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-[14px] leading-6 text-gray-700 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-4 focus:ring-blue-50"
            placeholder="Write your message..."
          />
          <button
            className="inline-flex h-10 w-full items-center justify-center rounded-xl bg-[#3156e7] px-4 text-[14px] font-medium text-white shadow-sm shadow-blue-200 transition hover:bg-[#284bd4] active:scale-95 disabled:cursor-wait disabled:opacity-70 focus:outline-none focus:ring-4 focus:ring-blue-100"
            disabled={sending}
            onClick={sendThread}
            type="button"
          >
            {sending ? "Sending..." : "Create Thread"}
          </button>
        </div>
      </Modal>
    </DashboardLayout>
  );
}

export default Inbox;
