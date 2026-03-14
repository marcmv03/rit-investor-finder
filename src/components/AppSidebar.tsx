import { Search, History, BarChart3, Crown, LogOut } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface AppSidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const navItems = [
  { id: "search", icon: Search, label: "Prospección" },
  { id: "history", icon: History, label: "Historial" },
  { id: "dashboard", icon: BarChart3, label: "Dashboard" },
];

const AppSidebar = ({ activeTab, onTabChange }: AppSidebarProps) => {
  return (
    <aside className="fixed left-0 top-0 bottom-0 z-50 w-14 flex flex-col items-center py-6 bg-sidebar border-r border-sidebar-border">
      {/* Logo */}
      <div className="mb-10">
        <Crown size={18} className="text-foreground/60" />
      </div>

      {/* Nav */}
      <nav className="flex flex-col items-center gap-1 flex-1">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              title={item.label}
              className={`
                group relative w-9 h-9 flex items-center justify-center rounded-md
                transition-all duration-200
                ${isActive
                  ? "bg-accent text-foreground"
                  : "text-muted-foreground hover:text-foreground"
                }
              `}
            >
              <item.icon size={18} strokeWidth={1.5} />
              {/* Tooltip */}
              <span className="absolute left-full ml-3 px-2 py-1 text-[11px] font-medium bg-card text-foreground rounded opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap border border-border">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Logout */}
      <button
        onClick={() => supabase.auth.signOut()}
        title="Cerrar sesión"
        className="w-9 h-9 flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground transition-all group relative"
      >
        <LogOut size={16} strokeWidth={1.5} />
        <span className="absolute left-full ml-3 px-2 py-1 text-[11px] font-medium bg-card text-foreground rounded opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap border border-border">
          Cerrar sesión
        </span>
      </button>
    </aside>
  );
};

export default AppSidebar;
