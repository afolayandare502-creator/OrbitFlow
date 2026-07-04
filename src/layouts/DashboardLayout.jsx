import Sidebar from "../components/Sidebar/Sidebar";

function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen">
      <Sidebar />
      <main className="min-h-screen bg-[#eef3f8] pl-[232px]">
        {children}
      </main>
    </div>
  );
}

export default DashboardLayout;
