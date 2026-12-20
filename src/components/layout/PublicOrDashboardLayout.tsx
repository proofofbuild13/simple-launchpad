import { Outlet } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import "@/components/site/landing.css";

/**
 * Renders the authenticated workspace layout for signed-in users,
 * and a clean public shell (Nav + Footer) for unauthenticated visitors.
 */
export default function PublicOrDashboardLayout() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f3ee]">
        <Loader2 className="h-6 w-6 animate-spin text-[#433f3a]" />
      </div>
    );
  }

  if (user) {
    return <DashboardLayout />;
  }

  return (
    <div className="pb-landing min-h-screen flex flex-col">
      <Nav />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-8 sm:px-6 sm:py-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
