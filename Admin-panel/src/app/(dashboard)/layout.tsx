import AdminSidebar from "@/components/AdminSidebar";
import AdminHeader from "@/components/AdminHeader";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col pl-72 overflow-y-auto h-screen scrollbar-custom">
        {/* Header */}
        <AdminHeader />

        {/* Page Content */}
        <main className="p-10 flex-1 relative bg-[var(--background)]">
           {children}
        </main>
      </div>
    </>
  );
}
