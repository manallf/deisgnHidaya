import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  Users,
  MessageCircle,
  TrendingUp,
  Star,
  Clock,
  ChevronRight,
} from "lucide-react";
import AIChatAssistant from "@/components/AIChatAssistant";

export default function Home() {
  const recentLessons = [
    {
      title: "Understanding Prayer (Salah)",
      category: "Worship",
      duration: "15 min",
      rating: 4.8,
    },
    {
      title: "The Five Pillars of Islam",
      category: "Fundamentals",
      duration: "20 min",
      rating: 4.9,
    },
    {
      title: "Islamic Ethics in Daily Life",
      category: "Life Guidance",
      duration: "12 min",
      rating: 4.7,
    },
  ];

  const communityStats = [
    { label: "Active Learners", value: "2,847", icon: Users },
    { label: "Questions Answered", value: "1,293", icon: MessageCircle },
    { label: "Lessons Completed", value: "8,421", icon: BookOpen },
    { label: "Growth This Month", value: "+23%", icon: TrendingUp },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="text-center py-8">
        <h1 className="text-3xl font-bold text-islamic-green-800 mb-2">
          Assalamu Alaikum
        </h1>
        <p className="text-islamic-green-600 text-lg">
          Welcome back to your Islamic learning journey
        </p>
      </div>

      {/* Community Stats */}
      <div className="grid grid-cols-2 gap-4">
        {communityStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card
              key={index}
              className="bg-islamic-white/80 border-islamic-green-200 shadow-lg"
            >
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-islamic-green-100 rounded-lg">
                    <Icon className="w-5 h-5 text-islamic-green-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-islamic-green-800">
                      {stat.value}
                    </p>
                    <p className="text-sm text-islamic-green-600">
                      {stat.label}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <Card className="bg-islamic-white/80 border-islamic-green-200 shadow-lg">
        <CardHeader>
          <CardTitle className="text-islamic-green-800">
            Quick Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-3">
            <Button
              variant="outline"
              className="h-14 justify-between border-islamic-green-200 hover:bg-islamic-green-50"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-islamic-green-100 rounded-lg">
                  <MessageCircle className="w-5 h-5 text-islamic-green-600" />
                </div>
                <span className="text-islamic-green-700 font-medium">
                  Ask a Question
                </span>
              </div>
              <ChevronRight className="w-5 h-5 text-islamic-green-500" />
            </Button>

            <Button
              variant="outline"
              className="h-14 justify-between border-islamic-green-200 hover:bg-islamic-green-50"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-islamic-gold-100 rounded-lg">
                  <BookOpen className="w-5 h-5 text-islamic-gold-600" />
                </div>
                <span className="text-islamic-green-700 font-medium">
                  Browse Lessons
                </span>
              </div>
              <ChevronRight className="w-5 h-5 text-islamic-green-500" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Lessons */}
      <Card className="bg-islamic-white/80 border-islamic-green-200 shadow-lg">
        <CardHeader>
          <CardTitle className="text-islamic-green-800 flex items-center gap-2">
            <BookOpen className="w-5 h-5" />
            Recent Lessons
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {recentLessons.map((lesson, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-islamic-green-50 rounded-lg border border-islamic-green-100 hover:bg-islamic-green-100 transition-colors cursor-pointer"
            >
              <div className="flex-1">
                <h3 className="font-semibold text-islamic-green-800 mb-1">
                  {lesson.title}
                </h3>
                <div className="flex items-center gap-3 text-sm text-islamic-green-600">
                  <Badge
                    variant="secondary"
                    className="bg-islamic-green-200 text-islamic-green-700"
                  >
                    {lesson.category}
                  </Badge>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {lesson.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-current text-islamic-gold-500" />
                    {lesson.rating}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-islamic-green-500" />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Daily Inspiration */}
      <Card className="bg-gradient-to-r from-islamic-green-500 to-islamic-green-600 border-0 shadow-lg text-white">
        <CardContent className="pt-6">
          <div className="text-center">
            <h3 className="font-semibold mb-3">Daily Inspiration</h3>
            <blockquote className="text-sm italic mb-2">
              "And whoever relies upon Allah - then He is sufficient for him.
              Indeed, Allah will accomplish His purpose."
            </blockquote>
            <p className="text-xs opacity-90">- Quran 65:3</p>
          </div>
        </CardContent>
      </Card>

      {/* AI Chat Assistant */}
      <div className="mt-12">
        <AIChatAssistant />
      </div>
    </div>
  );
}
