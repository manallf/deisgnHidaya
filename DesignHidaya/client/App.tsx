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

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
