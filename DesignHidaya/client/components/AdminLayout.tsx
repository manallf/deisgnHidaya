import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  LayoutDashboard,
  Users,
  UserCheck,
  UserPlus,
  HelpCircle,
  BookOpen,
  Bookmark,
  Building2,
  Flag,
  Bell,
  BrainCircuit,
  BarChart3,
  Settings,
  Menu,
  LogOut,
  Shield,
  ChevronDown,
  ChevronRight,
} from "lucide-react";

interface AdminLayoutProps {
  children: React.ReactNode;
}

interface NavItem {
  id: string;
  label: string;
  icon: any;
  path?: string;
  subItems?: NavItem[];
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const navigationItems: NavItem[] = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
      path: "/admin/dashboard",
    },
    {
      id: "users",
      label: "Users",
      icon: Users,
      subItems: [
        { id: "all-users", label: "All Users", icon: Users, path: "/admin/users" },
        { id: "volunteers", label: "Certified Volunteers", icon: UserCheck, path: "/admin/users/volunteers" },
        { id: "applications", label: "Pending Applications", icon: UserPlus, path: "/admin/users/applications" },
      ],
    },
    {
      id: "questions",
      label: "Questions & Answers",
      icon: HelpCircle,
      subItems: [
        { id: "public-questions", label: "Public Questions", icon: HelpCircle, path: "/admin/questions" },
        { id: "flagged-questions", label: "Flagged Questions", icon: Flag, path: "/admin/questions/flagged" },
        { id: "answers", label: "Answers", icon: HelpCircle, path: "/admin/answers" },
      ],
    },
    {
      id: "lessons",
      label: "Lessons",
      icon: BookOpen,
      subItems: [
        { id: "all-lessons", label: "All Lessons", icon: BookOpen, path: "/admin/lessons" },
        { id: "add-lesson", label: "Add Lesson", icon: BookOpen, path: "/admin/lessons/add" },
      ],
    },
    {
      id: "stories",
      label: "Revert Stories",
      icon: Bookmark,
      subItems: [
        { id: "all-stories", label: "All Stories", icon: Bookmark, path: "/admin/stories" },
        { id: "add-story", label: "Add New", icon: Bookmark, path: "/admin/stories/add" },
      ],
    },
    {
      id: "mosques",
      label: "Mosques",
      icon: Building2,
      path: "/admin/mosques",
    },
    {
      id: "flags",
      label: "Flags / Reports",
      icon: Flag,
      path: "/admin/flags",
    },
    {
      id: "notifications",
      label: "Notifications",
      icon: Bell,
      path: "/admin/notifications",
    },
    {
      id: "ai-insights",
      label: "AI Insights",
      icon: BrainCircuit,
      subItems: [
        { id: "user-interests", label: "User Interests", icon: BrainCircuit, path: "/admin/ai-insights/interests" },
        { id: "related-content", label: "Related Content", icon: BrainCircuit, path: "/admin/ai-insights/content" },
        { id: "user-matching", label: "User Matching", icon: BrainCircuit, path: "/admin/ai-insights/matching" },
      ],
    },
    {
      id: "analytics",
      label: "Analytics",
      icon: BarChart3,
      subItems: [
        { id: "user-analytics", label: "Users", icon: BarChart3, path: "/admin/analytics/users" },
        { id: "question-analytics", label: "Questions", icon: BarChart3, path: "/admin/analytics/questions" },
        { id: "lesson-analytics", label: "Lessons", icon: BarChart3, path: "/admin/analytics/lessons" },
        { id: "story-analytics", label: "Stories", icon: BarChart3, path: "/admin/analytics/stories" },
      ],
    },
    {
      id: "settings",
      label: "Settings",
      icon: Settings,
      path: "/admin/settings",
    },
  ];

  const toggleExpanded = (itemId: string) => {
    setExpandedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleNavClick = (path?: string) => {
    if (path) {
      navigate(path);
      setIsDrawerOpen(false);
    }
  };

  const handleLogout = () => {
    navigate("/");
    setIsDrawerOpen(false);
  };

  const isActiveItem = (item: NavItem): boolean => {
    if (item.path && location.pathname === item.path) return true;
    if (item.subItems) {
      return item.subItems.some(subItem => location.pathname === subItem.path);
    }
    return false;
  };

  const NavigationItem = ({ item, level = 0 }: { item: NavItem; level?: number }) => {
    const isActive = isActiveItem(item);
    const isExpanded = expandedItems.includes(item.id);
    const hasSubItems = item.subItems && item.subItems.length > 0;
    const Icon = item.icon;

    return (
      <div>
        <button
          onClick={() => {
            if (hasSubItems) {
              toggleExpanded(item.id);
            } else {
              handleNavClick(item.path);
            }
          }}
          className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 ${
            level === 0 ? "mb-1" : "mb-0.5 ml-4"
          } ${
            isActive && !hasSubItems
              ? "bg-islamic-green-500 text-white shadow-md"
              : isActive
              ? "bg-islamic-green-100 text-islamic-green-800"
              : "text-islamic-green-700 hover:bg-islamic-green-50"
          }`}
        >
          <div className="flex items-center gap-3">
            <Icon
              size={level === 0 ? 20 : 18}
              className={`${
                isActive && !hasSubItems ? "scale-110" : "scale-100"
              } transition-transform duration-200`}
            />
            <span className={`font-medium ${level === 0 ? "text-base" : "text-sm"}`}>
              {item.label}
            </span>
          </div>

          {hasSubItems && (
            <div className="flex items-center">
              {isExpanded ? (
                <ChevronDown size={16} className="transition-transform duration-200" />
              ) : (
                <ChevronRight size={16} className="transition-transform duration-200" />
              )}
            </div>
          )}
        </button>

        {hasSubItems && isExpanded && (
          <div className="mt-1 space-y-1">
            {item.subItems!.map((subItem) => (
              <NavigationItem key={subItem.id} item={subItem} level={1} />
            ))}
          </div>
        )}
      </div>
    );
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-6 border-b border-islamic-green-200">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-islamic-green-500 to-islamic-green-600 rounded-xl flex items-center justify-center shadow-lg">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-islamic-green-800">Admin Panel</h1>
            <p className="text-sm text-islamic-green-600">Hidaya Management</p>
          </div>
        </div>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 py-6 px-4 overflow-y-auto">
        <div className="space-y-1">
          {navigationItems.map((item) => (
            <NavigationItem key={item.id} item={item} />
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-islamic-green-200">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all duration-200"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );

  const TopBar = () => (
    <div className="bg-islamic-white/95 backdrop-blur-md border-b border-islamic-green-200 shadow-sm">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          {isMobile && (
            <Sheet open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5 text-islamic-green-700" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 p-0">
                <SidebarContent />
              </SheetContent>
            </Sheet>
          )}
          <h2 className="text-xl font-semibold text-islamic-green-800">
            Admin Dashboard
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-2 px-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/placeholder.svg" />
                  <AvatarFallback className="bg-islamic-green-500 text-white text-sm">
                    AD
                  </AvatarFallback>
                </Avatar>
                <span className="text-islamic-green-700 font-medium">Admin</span>
                <ChevronDown className="h-4 w-4 text-islamic-green-600" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>Admin Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => navigate("/admin/settings")}>
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-islamic-green-50 via-islamic-cream to-islamic-gold-50">
        <TopBar />
        <main className="p-4">
          {children}
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-islamic-green-50 via-islamic-cream to-islamic-gold-50 flex">
      {/* Desktop Sidebar */}
      <nav className="fixed left-0 top-0 h-full w-80 bg-islamic-white/95 backdrop-blur-md border-r border-islamic-green-200 shadow-lg z-50">
        <SidebarContent />
      </nav>

      {/* Main Content Area */}
      <div className="flex-1 ml-80">
        <TopBar />
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
