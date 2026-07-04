import { useEffect, useState } from "react";
import {
  FiBell,
  FiLock,
  FiMonitor,
  FiMoon,
  FiSave,
  FiShield,
  FiSun,
  FiUser,
} from "react-icons/fi";

import Modal from "../../components/ui/Modal";
import { useToast } from "../../components/ui/ToastProvider";
import DashboardLayout from "../../layouts/DashboardLayout";

const initialNotificationSettings = [
  { label: "Email notifications", enabled: true },
  { label: "Slack notifications", enabled: true },
  { label: "Push notifications", enabled: false },
  { label: "Due date reminders", enabled: true },
];

const appearanceModes = [
  { label: "Light mode", icon: FiSun },
  { label: "Dark mode", icon: FiMoon },
  { label: "System mode", icon: FiMonitor },
];

const securityItems = [
  { label: "Change password", value: "Last changed 28 days ago" },
  { label: "Two-factor authentication", value: "Enabled" },
  { label: "Active sessions", value: "3 devices" },
];

function SettingsCard({ children, icon: Icon, title }) {
  return (
    <section className="rounded-[22px] border border-gray-200 bg-white p-5 shadow-[0_14px_35px_rgba(15,23,42,0.04)] sm:p-5">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#3156e7] shadow-[0_8px_20px_rgba(15,23,42,0.08)] ring-1 ring-gray-100">
          <Icon className="h-5 w-5" />
        </div>
        <h2 className="text-lg font-semibold leading-6 text-gray-950">
          {title}
        </h2>
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Field({ label, onChange, value }) {
  return (
    <label className="block">
      <span className="text-[13px] font-semibold uppercase tracking-normal text-gray-400">
        {label}
      </span>
      <input
        className="mt-2 h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-[14px] font-medium text-gray-700 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-4 focus:ring-blue-50"
        onChange={(event) => onChange(event.target.value)}
        value={value}
      />
    </label>
  );
}

function Toggle({ enabled, label, onToggle }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-gray-100 bg-gray-50/70 p-4">
      <p className="text-[14px] font-semibold text-gray-700">{label}</p>
      <button
        aria-label={label}
        className={[
          "flex h-7 w-12 items-center rounded-full p-1 transition",
          enabled ? "bg-[#3156e7]" : "bg-gray-300",
        ].join(" ")}
        onClick={onToggle}
        type="button"
      >
        <span
          className={[
            "h-5 w-5 rounded-full bg-white shadow-sm transition",
            enabled ? "translate-x-5" : "translate-x-0",
          ].join(" ")}
        />
      </button>
    </div>
  );
}

function Settings() {
  const { showToast } = useToast();
  const [profile, setProfile] = useState({
    name: "Tailor Davis",
    email: "tailor@orbitflow.io",
    jobTitle: "Workspace Admin",
  });
  const [workspace, setWorkspace] = useState({
    teamName: "OrbitFlow Studio",
    workspaceUrl: "orbitflow.relay-app.com",
    timezone: "America/Los_Angeles",
    defaultProjectSettings: "Private by default",
  });
  const [notifications, setNotifications] = useState(initialNotificationSettings);
  const [appearance, setAppearance] = useState("Light mode");
  const [securityModal, setSecurityModal] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingWorkspace, setSavingWorkspace] = useState(false);

  useEffect(() => {
    document.documentElement.style.colorScheme =
      appearance === "Dark mode" ? "dark" : "light";
  }, [appearance]);

  const saveProfile = () => {
    setSavingProfile(true);
    window.setTimeout(() => {
      setSavingProfile(false);
      showToast("Profile changes saved.");
    }, 600);
  };

  const saveWorkspace = () => {
    setSavingWorkspace(true);
    window.setTimeout(() => {
      setSavingWorkspace(false);
      showToast("Workspace settings saved.");
    }, 600);
  };

  const chooseAppearance = (mode) => {
    setAppearance(mode);
    showToast(`${mode} applied.`);
  };

  return (
    <DashboardLayout>
      <div className="mx-auto min-h-screen max-w-[1400px] px-4 py-4 sm:px-4">
        <section className="rounded-[22px] border border-gray-200 bg-white px-4 py-4 shadow-[0_18px_45px_rgba(15,23,42,0.06)] sm:px-6">
          <div>
            <h1 className="text-2xl font-semibold leading-8 text-gray-950">
              Settings
            </h1>
            <p className="mt-2 text-[14px] leading-5 text-gray-500">
              Manage your profile, workspace preferences, notifications, and security.
            </p>
          </div>
        </section>

        <section className="mt-4 grid grid-cols-1 gap-5 xl:grid-cols-2">
          <SettingsCard icon={FiUser} title="Profile">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <img
                alt="Tailor Davis"
                className="h-20 w-20 rounded-full object-cover ring-1 ring-gray-200"
                src="https://i.pravatar.cc/160?img=12"
              />
              <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
                <Field
                  label="Name"
                  onChange={(value) =>
                    setProfile((current) => ({ ...current, name: value }))
                  }
                  value={profile.name}
                />
                <Field
                  label="Email"
                  onChange={(value) =>
                    setProfile((current) => ({ ...current, email: value }))
                  }
                  value={profile.email}
                />
                <Field
                  label="Job title"
                  onChange={(value) =>
                    setProfile((current) => ({ ...current, jobTitle: value }))
                  }
                  value={profile.jobTitle}
                />
                <label className="block">
                  <span className="text-[13px] font-semibold uppercase tracking-normal text-gray-400">
                    Status
                  </span>
                  <div className="mt-2 flex h-10 items-center rounded-xl border border-gray-200 bg-gray-50 px-4 text-[14px] font-medium text-emerald-600">
                    Active
                  </div>
                </label>
              </div>
            </div>
            <button
              className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#3156e7] px-4 text-[14px] font-medium text-white shadow-sm shadow-blue-200 transition hover:bg-[#284bd4] active:scale-95 disabled:cursor-wait disabled:opacity-70 focus:outline-none focus:ring-4 focus:ring-blue-100"
              disabled={savingProfile}
              onClick={saveProfile}
              type="button"
            >
              <FiSave className="h-5 w-5" />
              {savingProfile ? "Saving..." : "Save changes"}
            </button>
          </SettingsCard>

          <SettingsCard icon={FiBell} title="Notifications">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {notifications.map((setting) => (
                <Toggle
                  enabled={setting.enabled}
                  key={setting.label}
                  label={setting.label}
                  onToggle={() => {
                    setNotifications((current) =>
                      current.map((item) =>
                        item.label === setting.label
                          ? { ...item, enabled: !item.enabled }
                          : item,
                      ),
                    );
                    showToast(`${setting.label} updated.`);
                  }}
                />
              ))}
            </div>
          </SettingsCard>

          <SettingsCard icon={FiMonitor} title="Appearance">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {appearanceModes.map(({ icon: Icon, label }) => (
                <button
                  className={[
                    "flex h-28 flex-col items-center justify-center gap-3 rounded-2xl border text-[14px] font-semibold transition active:scale-95 focus:outline-none focus:ring-4 focus:ring-blue-100",
                    appearance === label
                      ? "border-blue-100 bg-blue-50 text-[#3156e7]"
                      : "border-gray-100 bg-gray-50/70 text-gray-500 hover:bg-gray-50 hover:text-gray-950",
                  ].join(" ")}
                  key={label}
                  onClick={() => chooseAppearance(label)}
                  type="button"
                >
                  <Icon className="h-6 w-6" />
                  {label}
                </button>
              ))}
            </div>
          </SettingsCard>

          <SettingsCard icon={FiLock} title="Security">
            <div className="divide-y divide-dashed divide-gray-200">
              {securityItems.map((item) => (
                <div
                  className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
                  key={item.label}
                >
                  <div>
                    <p className="text-[14px] font-semibold text-gray-950">
                      {item.label}
                    </p>
                    <p className="mt-1 text-[13px] font-medium text-gray-500">
                      {item.value}
                    </p>
                  </div>
                  <button
                    className="h-10 rounded-xl border border-gray-200 bg-white px-4 text-[14px] font-semibold text-gray-600 shadow-sm transition hover:bg-gray-50 hover:text-gray-950 active:scale-95 focus:outline-none focus:ring-4 focus:ring-gray-100"
                    onClick={() => setSecurityModal(item.label)}
                    type="button"
                  >
                    Manage
                  </button>
                </div>
              ))}
            </div>
          </SettingsCard>

          <div className="xl:col-span-2">
            <SettingsCard icon={FiShield} title="Workspace">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
                <Field
                  label="Team name"
                  onChange={(value) =>
                    setWorkspace((current) => ({ ...current, teamName: value }))
                  }
                  value={workspace.teamName}
                />
                <Field
                  label="Workspace URL"
                  onChange={(value) =>
                    setWorkspace((current) => ({ ...current, workspaceUrl: value }))
                  }
                  value={workspace.workspaceUrl}
                />
                <Field
                  label="Timezone"
                  onChange={(value) =>
                    setWorkspace((current) => ({ ...current, timezone: value }))
                  }
                  value={workspace.timezone}
                />
                <Field
                  label="Default project settings"
                  onChange={(value) =>
                    setWorkspace((current) => ({
                      ...current,
                      defaultProjectSettings: value,
                    }))
                  }
                  value={workspace.defaultProjectSettings}
                />
              </div>
              <button
                className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#3156e7] px-4 text-[14px] font-medium text-white shadow-sm shadow-blue-200 transition hover:bg-[#284bd4] active:scale-95 disabled:cursor-wait disabled:opacity-70 focus:outline-none focus:ring-4 focus:ring-blue-100"
                disabled={savingWorkspace}
                onClick={saveWorkspace}
                type="button"
              >
                <FiSave className="h-5 w-5" />
                {savingWorkspace ? "Saving..." : "Save workspace"}
              </button>
            </SettingsCard>
          </div>
        </section>
      </div>

      <Modal
        isOpen={Boolean(securityModal)}
        onClose={() => setSecurityModal("")}
        title={securityModal || "Security"}
      >
        <div className="space-y-4">
          <p className="text-[14px] leading-6 text-gray-500">
            This mock control updates local UI state only. No authentication or
            backend changes are performed.
          </p>
          <button
            className="inline-flex h-10 w-full items-center justify-center rounded-xl bg-[#3156e7] px-4 text-[14px] font-medium text-white shadow-sm shadow-blue-200 transition hover:bg-[#284bd4] active:scale-95 focus:outline-none focus:ring-4 focus:ring-blue-100"
            onClick={() => {
              setSecurityModal("");
              showToast(`${securityModal} updated.`);
            }}
            type="button"
          >
            Confirm mock update
          </button>
        </div>
      </Modal>
    </DashboardLayout>
  );
}

export default Settings;
