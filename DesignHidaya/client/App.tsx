import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Index from "./pages/Index";
import Home from "./pages/Home";
import Ask from "./pages/Ask";
import Lessons from "./pages/Lessons";
import Profile from "./pages/Profile";
import Stories from "./pages/Stories";
import ImmersiveChat from "./pages/ImmersiveChat";
import NotFound from "./pages/NotFound";
import AdminLayout from "./components/AdminLayout";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminUsers from "./pages/admin/Users";
import AdminQuestions from "./pages/admin/Questions";
import AdminLessons from "./pages/admin/Lessons";
import AdminStories from "./pages/admin/Stories";
import AdminAnalytics from "./pages/admin/Analytics";
import AdminFlags from "./pages/admin/Flags";
import QuestionsManagement from "./pages/admin/QuestionsManagement";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Auth route without layout */}
          <Route path="/" element={<Index />} />

          {/* Immersive Chat - Full screen, no layout */}
          <Route path="/immersive-chat" element={<ImmersiveChat />} />

          {/* Stories - Full screen, no layout */}
          <Route path="/stories" element={<Stories />} />

          {/* App routes with layout */}
          <Route
            path="/home"
            element={
              <Layout userRole="admin">
                <Home />
              </Layout>
            }
          />
          <Route
            path="/ask"
            element={
              <Layout userRole="admin">
                <Ask />
              </Layout>
            }
          />
          <Route
            path="/lessons"
            element={
              <Layout userRole="admin">
                <Lessons />
              </Layout>
            }
          />
          <Route
            path="/profile"
            element={
              <Layout userRole="admin">
                <Profile />
              </Layout>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <AdminLayout>
                <AdminDashboard />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/users"
            element={
              <AdminLayout>
                <AdminUsers />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/questions"
            element={
              <AdminLayout>
                <AdminQuestions />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/lessons"
            element={
              <AdminLayout>
                <AdminLessons />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/stories"
            element={
              <AdminLayout>
                <AdminStories />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/analytics"
            element={
              <AdminLayout>
                <AdminAnalytics />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/flags"
            element={
              <AdminLayout>
                <AdminFlags />
              </AdminLayout>
            }
          />

          {/* Admin Sub-routes */}
          <Route
            path="/admin/users/volunteers"
            element={
              <AdminLayout>
                <AdminUsers />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/users/applications"
            element={
              <AdminLayout>
                <AdminUsers />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/questions/flagged"
            element={
              <AdminLayout>
                <AdminQuestions />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/answers"
            element={
              <AdminLayout>
                <AdminQuestions />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/lessons/add"
            element={
              <AdminLayout>
                <AdminLessons />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/stories/add"
            element={
              <AdminLayout>
                <AdminStories />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/mosques"
            element={
              <AdminLayout>
                <div className="p-6">
                  <h1 className="text-3xl font-bold text-islamic-green-800 mb-4">Mosques Management</h1>
                  <p className="text-islamic-green-600">Manage mosque listings and information.</p>
                </div>
              </AdminLayout>
            }
          />
          <Route
            path="/admin/flags"
            element={
              <AdminLayout>
                <div className="p-6">
                  <h1 className="text-3xl font-bold text-islamic-green-800 mb-4">Flags / Reports</h1>
                  <p className="text-islamic-green-600">Review and manage flagged content and reports.</p>
                </div>
              </AdminLayout>
            }
          />
          <Route
            path="/admin/notifications"
            element={
              <AdminLayout>
                <div className="p-6">
                  <h1 className="text-3xl font-bold text-islamic-green-800 mb-4">Notifications</h1>
                  <p className="text-islamic-green-600">Send and manage platform notifications.</p>
                </div>
              </AdminLayout>
            }
          />
          <Route
            path="/admin/settings"
            element={
              <AdminLayout>
                <div className="p-6">
                  <h1 className="text-3xl font-bold text-islamic-green-800 mb-4">Settings</h1>
                  <p className="text-islamic-green-600">Configure platform settings and preferences.</p>
                </div>
              </AdminLayout>
            }
          />
          <Route
            path="/admin/ai-insights/*"
            element={
              <AdminLayout>
                <AdminAnalytics />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/analytics/*"
            element={
              <AdminLayout>
                <AdminAnalytics />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/questions-management"
            element={
              <AdminLayout>
                <QuestionsManagement />
              </AdminLayout>
            }
          />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
