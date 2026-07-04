import { useEffect, useState } from "react";
import Dashboard from "./pages/Dashboard/Dashboard";
import Inbox from "./pages/Inbox/Inbox";
import Integrations from "./pages/Integrations/Integrations";
import Settings from "./pages/Settings/Settings";
import Support from "./pages/Support/Support";
import Teams from "./pages/Team/Teams";
import Tasks from "./pages/Tasks/Tasks";
import Timeline from "./pages/Timeline/Timeline";
import SplashScreen from "./components/SplashScreen/SplashScreen";

const routes = {
  "/": Dashboard,
  "/dashboard": Dashboard,
  "/inbox": Inbox,
  "/integrations": Integrations,
  "/settings": Settings,
  "/support": Support,
  "/team": Teams,
  "/team-members": Teams,
  "/tasks": Tasks,
  "/timeline": Timeline,
};

function App() {
  const [showSplash, setShowSplash] = useState(() => {
    return window.sessionStorage.getItem("orbitflowSplashShown") !== "true";
  });
  const Page = routes[window.location.pathname] || Dashboard;

  useEffect(() => {
    if (!showSplash) {
      return undefined;
    }

    window.sessionStorage.setItem("orbitflowSplashShown", "true");

    const splashTimer = window.setTimeout(() => {
      setShowSplash(false);
    }, 2300);

    return () => window.clearTimeout(splashTimer);
  }, [showSplash]);

  return (
    <>
      <Page />
      {showSplash && <SplashScreen />}
    </>
  );
}

export default App;
