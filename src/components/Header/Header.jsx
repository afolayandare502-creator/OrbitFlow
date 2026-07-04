import { useState } from "react";
import { FiBell, FiPlus, FiRefreshCw } from "react-icons/fi";

import Modal from "../ui/Modal";
import { useToast } from "../ui/ToastProvider";

const notifications = [
  "Arafat replied to Enterprise onboarding",
  "Slack webhook task is due tomorrow",
  "3 members joined Weekly team sync",
];

function Header() {
  const { showToast } = useToast();
  const [importOpen, setImportOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [syncing, setSyncing] = useState(false);

  const handleSync = () => {
    setSyncing(true);
    window.setTimeout(() => {
      setSyncing(false);
      showToast("Workspace synced successfully.");
    }, 900);
  };

  return (
    <>
      <header className="flex flex-col gap-3 rounded-[20px] border border-gray-200 bg-white px-4 py-3.5 shadow-[0_18px_45px_rgba(15,23,42,0.06)] lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <img
            alt="Tailor Davis"
            className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-gray-200"
            src="https://i.pravatar.cc/112?img=12"
          />

          <div className="min-w-0">
            <h2 className="truncate text-lg font-semibold leading-6 text-gray-950">
              Good morning, Tailor 👋
            </h2>
            <p className="mt-0.5 text-sm leading-5 text-gray-500">
              Wednesday, April 28, 2026 · Here's what needs your attention today
            </p>
          </div>
        </div>

        <div className="relative flex flex-wrap items-center gap-2.5 lg:justify-end">
          <button
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#3156e7] px-4 text-sm font-medium text-white shadow-sm shadow-blue-200 transition hover:bg-[#284bd4] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus:ring-4 focus:ring-blue-100"
            onClick={() => setImportOpen(true)}
            type="button"
          >
            <FiPlus className="h-4 w-4" />
            <span>Import Thread</span>
          </button>

          <button
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 text-sm font-medium text-gray-600 shadow-sm transition hover:border-gray-300 hover:bg-gray-50 hover:text-gray-950 active:scale-95 disabled:cursor-wait disabled:opacity-70 focus:outline-none focus:ring-4 focus:ring-gray-100"
            disabled={syncing}
            onClick={handleSync}
            type="button"
          >
            <FiRefreshCw className={["h-4 w-4", syncing ? "animate-spin" : ""].join(" ")} />
            <span>{syncing ? "Syncing" : "Sync"}</span>
          </button>

          <button
            aria-label="Notifications"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 shadow-sm transition hover:border-gray-300 hover:bg-gray-50 hover:text-gray-950 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus:ring-4 focus:ring-gray-100"
            onClick={() => setNotificationsOpen((open) => !open)}
            type="button"
          >
            <FiBell className="h-4 w-4" />
            <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
          </button>

          {notificationsOpen ? (
            <div className="absolute right-0 top-14 z-20 w-[320px] rounded-2xl border border-gray-200 bg-white p-3 shadow-[0_18px_45px_rgba(15,23,42,0.14)]">
              <p className="px-2 pb-2 text-[14px] font-semibold text-gray-950">
                Notifications
              </p>
              <div className="divide-y divide-dashed divide-gray-200">
                {notifications.map((notification) => (
                  <p
                    className="px-2 py-3 text-[14px] leading-5 text-gray-600"
                    key={notification}
                  >
                    {notification}
                  </p>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </header>

      <Modal
        isOpen={importOpen}
        onClose={() => setImportOpen(false)}
        title="Import Thread"
      >
        <div className="space-y-4">
          <label className="block">
            <span className="text-[13px] font-semibold uppercase tracking-normal text-gray-400">
              Thread URL
            </span>
            <input
              className="mt-2 h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-[15px] text-gray-700 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-4 focus:ring-blue-50"
              placeholder="https://..."
            />
          </label>
          <button
            className="inline-flex h-10 w-full items-center justify-center rounded-xl bg-[#3156e7] px-4 text-[15px] font-medium text-white shadow-sm shadow-blue-200 transition hover:bg-[#284bd4] active:scale-95 focus:outline-none focus:ring-4 focus:ring-blue-100"
            onClick={() => {
              setImportOpen(false);
              showToast("Thread imported into OrbitFlow.");
            }}
            type="button"
          >
            Import Thread
          </button>
        </div>
      </Modal>
    </>
  );
}

export default Header;
