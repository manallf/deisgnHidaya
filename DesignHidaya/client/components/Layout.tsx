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
import { Separator } from "@/components/ui/separator";
import {
  Home,
  HelpCircle,
  BookOpen,
  User,
  Menu,
  Settings,
  Flag,
  Users,
  UserPlus,
  LogOut,
  Shield,
} from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
  userRole?: "user" | "certified_volunteer" | "admin";
}

export default function Layout({ children, userRole = "user" }: LayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const navigationTabs = [
    {
      id: "home",
      label: "Home",
      icon: Home,
      path: "/home",
    },
    {
      id: "ask",
      label: "Ask",
      icon: HelpCircle,
      path: "/ask",
    },
    {
      id: "lessons",
      label: "Lessons",
      icon: BookOpen,
      path: "/lessons",
    },
    {
      id: "profile",
      label: "Profile",
      icon: User,
      path: "/profile",
    },
  ];

  const adminMenuItems = [
    {
      id: "dashboard",
      label: "Admin Dashboard",
      icon: Settings,
      action: () => console.log("Navigate to Admin Dashboard"),
    },
    {
      id: "flagged",
      label: "Review Flagged Answers",
      icon: Flag,
      action: () => console.log("Review Flagged Answers"),
    },
    {
      id: "promote",
      label: "Promote Volunteers",
      icon: UserPlus,
      action: () => console.log("Promote Volunteers"),
    },
  ];

  const handleTabClick = (path: string) => {
    navigate(path);
  };

  const handleLogout = () => {
    console.log("Logout clicked");
    navigate("/");
    setIsDrawerOpen(false);
  };

  const AdminDrawer = () => (
    <Sheet open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="fixed top-4 left-4 z-50 bg-islamic-white/80 backdrop-blur-sm border border-islamic-green-200 shadow-lg hover:bg-islamic-green-50"
        >
          <Menu className="h-5 w-5 text-islamic-green-700" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="left"
        className="bg-islamic-white border-islamic-green-200 w-80"
      >
        <SheetHeader className="pb-6">
          <SheetTitle className="text-islamic-green-800 flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-islamic-green-500 to-islamic-green-600 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            Admin Panel
          </SheetTitle>
        </SheetHeader>

        <div className="space-y-4">
          {adminMenuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                item.action();
                setIsDrawerOpen(false);
              }}
              className="flex items-center gap-3 w-full p-3 text-left hover:bg-islamic-green-50 rounded-lg transition-colors text-islamic-green-700 hover:text-islamic-green-800"
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}

          <Separator className="my-6 bg-islamic-green-200" />

          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full p-3 text-left hover:bg-red-50 rounded-lg transition-colors text-red-600 hover:text-red-700"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>

        {/* Footer */}
        <div className="absolute bottom-6 left-6 right-6">
          <div className="text-center p-4 bg-islamic-green-50 rounded-lg border border-islamic-green-200">
            <p className="text-islamic-green-600 text-sm font-medium">
              Hidaya Admin
            </p>
            <p className="text-islamic-green-500 text-xs">
              Managing with wisdom
            </p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );

  if (isMobile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-islamic-green-50 via-islamic-cream to-islamic-gold-50 pb-20">
        {/* Admin Mobile Drawer */}
        {userRole === "admin" && <AdminDrawer />}

        {/* Main Content */}
        <main className="min-h-screen transition-all duration-300 ease-in-out">
          {children}
        </main>

        {/* Bottom Navigation for Mobile */}
        <nav className="fixed bottom-0 left-0 right-0 bg-islamic-white/95 backdrop-blur-md border-t border-islamic-green-200 shadow-lg z-40">
          <div className="max-w-md mx-auto">
            <div className="flex items-center justify-around py-2">
              {navigationTabs.map((tab) => {
                const isActive = location.pathname === tab.path;
                const Icon = tab.icon;

                return (
                  <button
                    key={tab.id}
                    onClick={() => handleTabClick(tab.path)}
                    className={`flex flex-col items-center justify-center p-3 min-w-0 flex-1 transition-all duration-200 ${
                      isActive
                        ? "text-islamic-green-600"
                        : "text-islamic-green-400 hover:text-islamic-green-500"
                    }`}
                  >
                    <div className="relative">
                      <Icon
                        size={24}
                        className={`${
                          isActive ? "scale-110" : "scale-100"
                        } transition-transform duration-200`}
                      />
                      {isActive && (
                        <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-islamic-green-600 rounded-full" />
                      )}
                    </div>
                    <span
                      className={`text-xs mt-1 font-medium transition-all duration-200 ${
                        isActive
                          ? "text-islamic-green-700 scale-105"
                          : "text-islamic-green-500"
                      }`}
                    >
                      {tab.label}
                    </span>

                    {/* Active Tab Indicator */}
                    {isActive && (
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-12 h-0.5 bg-gradient-to-r from-islamic-green-500 to-islamic-green-600 rounded-full" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </nav>
      </div>
    );
  }

  // Desktop/Tablet Layout with Side Drawer
  return (
    <div className="min-h-screen bg-gradient-to-br from-islamic-green-50 via-islamic-cream to-islamic-gold-50 flex">
      {/* Side Navigation for Desktop/Tablet */}
      <nav className="fixed left-0 top-0 h-full w-80 bg-islamic-white/95 backdrop-blur-md border-r border-islamic-green-200 shadow-lg z-50 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-islamic-green-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-islamic-green-500 to-islamic-green-600 rounded-xl flex items-center justify-center shadow-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-islamic-green-800">
                Hidaya
              </h1>
              <p className="text-sm text-islamic-green-600">
                هداية - Guidance in Faith
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 py-6">
          <div className="space-y-2 px-4">
            {navigationTabs.map((tab) => {
              const isActive = location.pathname === tab.path;
              const Icon = tab.icon;

              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.path)}
                  className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
                    isActive
                      ? "bg-islamic-green-500 text-white shadow-md"
                      : "text-islamic-green-700 hover:bg-islamic-green-100"
                  }`}
                >
                  <Icon
                    size={22}
                    className={`${
                      isActive ? "scale-110" : "scale-100"
                    } transition-transform duration-200`}
                  />
                  <span className="font-medium text-base">{tab.label}</span>

                  {/* Active indicator */}
                  {isActive && (
                    <div className="ml-auto w-2 h-2 bg-white rounded-full opacity-75" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Admin Section */}
          {userRole === "admin" && (
            <>
              <Separator className="my-6 mx-4 bg-islamic-green-200" />
              <div className="px-4">
                <h3 className="text-sm font-semibold text-islamic-green-700 mb-3 px-4">
                  Admin Panel
                </h3>
                <div className="space-y-2">
                  {adminMenuItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={item.action}
                      className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-islamic-green-700 hover:bg-islamic-green-100 transition-all duration-200"
                    >
                      <item.icon size={20} />
                      <span className="font-medium text-sm">{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-islamic-green-200">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all duration-200"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 ml-80 transition-all duration-300 ease-in-out">
        <div className="min-h-screen p-6">{children}</div>
      </main>
    </div>
  );
}
