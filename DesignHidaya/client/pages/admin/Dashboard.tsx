import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  UserCheck,
  UserPlus,
  HelpCircle,
  CheckCircle,
  XCircle,
  Flag,
  Bookmark,
  BookOpen,
  Calendar,
  Star,
  TrendingUp,
  Globe,
  MessageSquare,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";

export default function AdminDashboard() {
  // Mock data for demonstration
  const stats = {
    totalUsers: 12547,
    certifiedVolunteers: 127,
    pendingApplications: 23,
    totalQuestions: 8934,
    answeredQuestions: 7821,
    unansweredQuestions: 1113,
    flaggedContent: 45,
    totalStories: 234,
    totalLessons: 156,
    newUsersToday: 18,
    newQuestionsToday: 32,
    topRatedLesson: "Understanding Prayer Times",
    mostSavedQuestion: "How to perform Wudu correctly?",
  };

  const userGrowthData = [
    { month: "Jan", users: 8500 },
    { month: "Feb", users: 9200 },
    { month: "Mar", users: 9800 },
    { month: "Apr", users: 10500 },
    { month: "May", users: 11200 },
    { month: "Jun", users: 12547 },
  ];

  const languageData = [
    { name: "English", value: 45, color: "#059669" },
    { name: "Arabic", value: 30, color: "#0891b2" },
    { name: "Urdu", value: 15, color: "#7c3aed" },
    { name: "Turkish", value: 10, color: "#dc2626" },
  ];

  const questionCategoriesData = [
    { category: "Prayer", count: 2345 },
    { category: "Fasting", count: 1876 },
    { category: "Charity", count: 1234 },
    { category: "Pilgrimage", count: 987 },
    { category: "Daily Life", count: 1567 },
    { category: "Family", count: 925 },
  ];

  const StatCard = ({ title, value, icon: Icon, change, color = "islamic-green" }: any) => (
    <Card className="relative overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className={`h-4 w-4 text-${color}-600`} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-islamic-green-800">{value.toLocaleString()}</div>
        {change && (
          <p className="text-xs text-muted-foreground mt-1">
            <span className={`inline-flex items-center ${change.type === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
              <TrendingUp className="h-3 w-3 mr-1" />
              {change.value}
            </span>
            {change.label}
          </p>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-islamic-green-800">Dashboard</h1>
          <p className="text-islamic-green-600 mt-1">
            Welcome back! Here's what's happening with your platform.
          </p>
        </div>
        <Badge variant="outline" className="border-islamic-green-300 text-islamic-green-700">
          {new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </Badge>
      </div>

      {/* Main Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Users"
          value={stats.totalUsers}
          icon={Users}
          change={{ type: 'positive', value: '+12%', label: ' from last month' }}
        />
        <StatCard
          title="Certified Volunteers"
          value={stats.certifiedVolunteers}
          icon={UserCheck}
          change={{ type: 'positive', value: '+3', label: ' this week' }}
        />
        <StatCard
          title="Pending Applications"
          value={stats.pendingApplications}
          icon={UserPlus}
          change={{ type: 'positive', value: '+5', label: ' new today' }}
          color="orange"
        />
        <StatCard
          title="Total Questions"
          value={stats.totalQuestions}
          icon={HelpCircle}
          change={{ type: 'positive', value: '+32', label: ' today' }}
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <StatCard
          title="Answered Questions"
          value={stats.answeredQuestions}
          icon={CheckCircle}
          color="green"
        />
        <StatCard
          title="Unanswered"
          value={stats.unansweredQuestions}
          icon={XCircle}
          color="red"
        />
        <StatCard
          title="Flagged Content"
          value={stats.flaggedContent}
          icon={Flag}
          color="red"
        />
        <StatCard
          title="Stories"
          value={stats.totalStories}
          icon={Bookmark}
        />
        <StatCard
          title="Lessons"
          value={stats.totalLessons}
          icon={BookOpen}
        />
      </div>

      {/* Charts and Analytics */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* User Growth Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-islamic-green-800">User Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={userGrowthData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" tick={true} />
                <YAxis tick={true} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="users"
                  stroke="#059669"
                  strokeWidth={3}
                  dot={{ fill: '#059669', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Most Used Languages */}
        <Card>
          <CardHeader>
            <CardTitle className="text-islamic-green-800">Most Used Languages</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={languageData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {languageData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Question Categories Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-islamic-green-800">Question Categories</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={questionCategoriesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" tick={true} />
              <YAxis tick={true} />
              <Tooltip />
              <Bar dataKey="count" fill="#059669" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Today's Highlights */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-islamic-green-800 flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Today's Activity
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">New Users</span>
              <Badge variant="secondary">{stats.newUsersToday}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">New Questions</span>
              <Badge variant="secondary">{stats.newQuestionsToday}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Content Flagged</span>
              <Badge variant="destructive">3</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-islamic-green-800 flex items-center gap-2">
              <Star className="h-5 w-5" />
              Top Content
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Top Rated Lesson</p>
              <p className="text-sm font-semibold text-islamic-green-700">{stats.topRatedLesson}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Most Saved Question</p>
              <p className="text-sm font-semibold text-islamic-green-700">{stats.mostSavedQuestion}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
