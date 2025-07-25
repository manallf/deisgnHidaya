import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Users,
  HelpCircle,
  BookOpen,
  Bookmark,
  TrendingUp,
  Brain,
  Target,
  Link,
  UserCheck,
  Calendar,
  Globe,
  Star,
} from "lucide-react";

export default function AdminAnalytics() {
  // Mock analytics data
  const userGrowthData = [
    { month: "Jan", users: 1200, questions: 450, lessons: 25 },
    { month: "Feb", users: 1450, questions: 520, lessons: 28 },
    { month: "Mar", users: 1800, questions: 680, lessons: 32 },
    { month: "Apr", users: 2100, questions: 720, lessons: 35 },
    { month: "May", users: 2500, questions: 890, lessons: 38 },
    { month: "Jun", users: 2850, questions: 950, lessons: 42 },
  ];

  const topCountriesData = [
    { country: "United States", users: 1250, color: "#059669" },
    { country: "Saudi Arabia", users: 980, color: "#0891b2" },
    { country: "Pakistan", users: 750, color: "#7c3aed" },
    { country: "Malaysia", users: 650, color: "#dc2626" },
    { country: "United Kingdom", users: 520, color: "#ea580c" },
  ];

  const questionCategoriesData = [
    { category: "Prayer", count: 2345, answers: 2100 },
    { category: "Fasting", count: 1876, answers: 1650 },
    { category: "Daily Life", count: 1567, answers: 1320 },
    { category: "Family", count: 1234, answers: 1100 },
    { category: "Business", count: 987, answers: 850 },
    { category: "Purification", count: 876, answers: 790 },
  ];

  const aiInsights = {
    userInterests: [
      { topic: "Prayer Guidance", confidence: 92, users: 1250 },
      { topic: "Islamic Finance", confidence: 87, users: 890 },
      { topic: "Family Relations", confidence: 84, users: 750 },
      { topic: "Halal Living", confidence: 79, users: 680 },
    ],
    contentSuggestions: [
      { title: "Advanced Prayer Techniques", priority: "High", demand: 95 },
      { title: "Islamic Banking Basics", priority: "High", demand: 88 },
      { title: "Parenting in Islam", priority: "Medium", demand: 76 },
      { title: "Halal Food Guidelines", priority: "Medium", demand: 71 },
    ],
    userMatching: {
      successfulMatches: 234,
      averageResponseTime: "2.4 hours",
      satisfactionRate: 94.2,
      topVolunteers: [
        { name: "Ahmad Hassan", matches: 45, rating: 4.9 },
        { name: "Fatima Al-Zahra", matches: 38, rating: 4.8 },
        { name: "Muhammad Khan", matches: 35, rating: 4.7 },
      ],
    },
  };

  const StatCard = ({ title, value, icon: Icon, change, color = "islamic-green" }: any) => (
    <Card className="relative overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className={`h-4 w-4 text-${color}-600`} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-islamic-green-800">{value}</div>
        {change && (
          <p className="text-xs text-muted-foreground mt-1">
            <span className="inline-flex items-center text-green-600">
              <TrendingUp className="h-3 w-3 mr-1" />
              {change}
            </span>
            {" from last month"}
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
          <h1 className="text-3xl font-bold text-islamic-green-800">Analytics & AI Insights</h1>
          <p className="text-islamic-green-600 mt-1">
            Comprehensive platform analytics and AI-powered insights
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            Export Report
          </Button>
          <Button size="sm" className="bg-islamic-green-600 hover:bg-islamic-green-700">
            Schedule Report
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Users"
          value="12,547"
          icon={Users}
          change="+12%"
        />
        <StatCard
          title="Questions Asked"
          value="8,934"
          icon={HelpCircle}
          change="+18%"
        />
        <StatCard
          title="Lessons Completed"
          value="3,456"
          icon={BookOpen}
          change="+24%"
        />
        <StatCard
          title="Stories Shared"
          value="234"
          icon={Bookmark}
          change="+8%"
        />
      </div>

      {/* Growth Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-islamic-green-800">Platform Growth</CardTitle>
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
                  name="Users"
                />
                <Line
                  type="monotone"
                  dataKey="questions"
                  stroke="#0891b2"
                  strokeWidth={2}
                  name="Questions"
                />
                <Line
                  type="monotone"
                  dataKey="lessons"
                  stroke="#7c3aed"
                  strokeWidth={2}
                  name="Lessons"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-islamic-green-800">Top Countries by Users</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topCountriesData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" tick={true} />
                <YAxis dataKey="country" type="category" width={100} tick={true} />
                <Tooltip />
                <Bar dataKey="users" fill="#059669" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Question Categories Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="text-islamic-green-800">Questions by Category</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={questionCategoriesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" tick={true} />
              <YAxis tick={true} />
              <Tooltip />
              <Bar dataKey="count" fill="#059669" name="Questions Asked" radius={[4, 4, 0, 0]} />
              <Bar dataKey="answers" fill="#0891b2" name="Questions Answered" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* AI Insights Section */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Brain className="h-6 w-6 text-islamic-green-600" />
          <h2 className="text-2xl font-bold text-islamic-green-800">AI Insights</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* User Interests */}
          <Card>
            <CardHeader>
              <CardTitle className="text-islamic-green-800 flex items-center gap-2">
                <Target className="h-5 w-5" />
                User Interests
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {aiInsights.userInterests.map((interest, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{interest.topic}</p>
                    <p className="text-sm text-muted-foreground">{interest.users.toLocaleString()} users</p>
                  </div>
                  <Badge variant="outline" className="ml-2">
                    {interest.confidence}% confidence
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Content Suggestions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-islamic-green-800 flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                AI Content Suggestions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {aiInsights.contentSuggestions.map((suggestion, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{suggestion.title}</p>
                    <p className="text-sm text-muted-foreground">Demand: {suggestion.demand}%</p>
                  </div>
                  <Badge 
                    variant={suggestion.priority === "High" ? "destructive" : "secondary"}
                  >
                    {suggestion.priority}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* User Matching Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="text-islamic-green-800 flex items-center gap-2">
              <Link className="h-5 w-5" />
              AI User Matching Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="space-y-4">
                <h3 className="font-semibold text-islamic-green-700">Key Metrics</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Successful Matches</span>
                    <Badge variant="outline">{aiInsights.userMatching.successfulMatches}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Avg Response Time</span>
                    <Badge variant="outline">{aiInsights.userMatching.averageResponseTime}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Satisfaction Rate</span>
                    <Badge variant="outline">{aiInsights.userMatching.satisfactionRate}%</Badge>
                  </div>
                </div>
              </div>
              
              <div className="md:col-span-2 space-y-4">
                <h3 className="font-semibold text-islamic-green-700">Top Performing Volunteers</h3>
                <div className="space-y-3">
                  {aiInsights.userMatching.topVolunteers.map((volunteer, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-islamic-green-100 rounded-full flex items-center justify-center">
                          <UserCheck className="h-4 w-4 text-islamic-green-600" />
                        </div>
                        <div>
                          <p className="font-medium">{volunteer.name}</p>
                          <p className="text-sm text-muted-foreground">{volunteer.matches} matches</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{volunteer.rating}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
