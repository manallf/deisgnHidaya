import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Search,
  MessageSquare,
  User,
  Clock,
  Heart,
  ThumbsUp,
  Lock,
  Unlock,
  Bot,
  UserCheck,
  Eye,
  Star,
  Flag,
} from "lucide-react";
import ReportModal from "@/components/ReportModal";

export default function AskTabs() {
  const [activeTab, setActiveTab] = useState("community");
  const [searchQuery, setSearchQuery] = useState("");
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportingQuestion, setReportingQuestion] = useState<{
    id: number;
    text: string;
  } | null>(null);

  // Mock data - replace with real data from your API
  const communityQuestions = [
    {
      id: 1,
      question: "What is the correct way to perform Wudu before prayer?",
      category: "Worship",
      askedBy: "Sister Aisha",
      answeredBy: "Sheikh Ahmad Ali",
      timeAgo: "2 hours ago",
      upvotes: 24,
      isPublic: true,
      responseType: "human",
      isAnswered: true,
      hasDetailedAnswer: true,
      excerpt:
        "Wudu is performed in a specific sequence as taught by Prophet Muhammad (PBUH)...",
    },
    {
      id: 2,
      question: "Can I pray while traveling and what are the concessions?",
      category: "Prayer",
      askedBy: "Brother Omar",
      answeredBy: "AI Assistant",
      timeAgo: "4 hours ago",
      upvotes: 18,
      isPublic: true,
      responseType: "ai",
      isAnswered: true,
      hasDetailedAnswer: true,
      excerpt:
        "Yes, Islam provides several concessions for travelers including shortening prayers...",
    },
    {
      id: 3,
      question:
        "What are the etiquettes when visiting a mosque for the first time?",
      category: "Etiquette",
      askedBy: "Sister Fatima",
      answeredBy: "Dr. Fatima Al-Zahra",
      timeAgo: "6 hours ago",
      upvotes: 32,
      isPublic: true,
      responseType: "human",
      isAnswered: true,
      hasDetailedAnswer: true,
      excerpt:
        "When visiting a mosque, there are several important etiquettes to observe...",
    },
    {
      id: 4,
      question:
        "How do I balance Islamic principles with modern workplace demands?",
      category: "Daily Life",
      askedBy: "Brother Ahmed",
      answeredBy: "AI Assistant",
      timeAgo: "1 day ago",
      upvotes: 15,
      isPublic: true,
      responseType: "ai",
      isAnswered: true,
      hasDetailedAnswer: true,
      excerpt:
        "Balancing faith with work requires clear communication and seeking halal alternatives...",
    },
    {
      id: 5,
      question: "What is the significance of the five daily prayers in Islam?",
      category: "Fundamentals",
      askedBy: "New Muslim",
      answeredBy: "Sheikh Mohammad Hassan",
      timeAgo: "2 days ago",
      upvotes: 67,
      isPublic: true,
      responseType: "human",
      isAnswered: true,
      hasDetailedAnswer: true,
      excerpt:
        "The five daily prayers are one of the Five Pillars of Islam and serve as a direct connection...",
    },
  ];

  const myQuestions = [
    {
      id: 101,
      question: "Personal question about family relationships in Islam",
      category: "Family & Marriage",
      timeAgo: "3 days ago",
      upvotes: 5,
      isPublic: false,
      responseType: "human",
      isAnswered: true,
      hasDetailedAnswer: true,
      answeredBy: "Sister Khadija Ibrahim",
    },
    {
      id: 102,
      question: "How to perform Tahajjud prayer correctly?",
      category: "Worship",
      timeAgo: "1 week ago",
      upvotes: 12,
      isPublic: true,
      responseType: "human",
      isAnswered: true,
      hasDetailedAnswer: true,
      answeredBy: "Sheikh Ahmad Ali",
    },
    {
      id: 103,
      question: "Questions about Islamic finance and halal investment options",
      category: "Islamic Finance",
      timeAgo: "2 weeks ago",
      upvotes: 8,
      isPublic: true,
      responseType: "ai",
      isAnswered: true,
      hasDetailedAnswer: true,
      answeredBy: "AI Assistant",
    },
  ];

  const favoriteQuestions = [
    {
      id: 201,
      question: "Understanding the concept of Tawakkul (trust in Allah)",
      category: "Spirituality",
      askedBy: "Brother Yusuf",
      answeredBy: "Dr. Omar Suleiman",
      timeAgo: "1 month ago",
      upvotes: 89,
      isPublic: true,
      responseType: "human",
      isAnswered: true,
      hasDetailedAnswer: true,
      isFavorited: true,
    },
    {
      id: 202,
      question: "The importance of seeking knowledge in Islam",
      category: "Education",
      askedBy: "Sister Maryam",
      answeredBy: "Sheikh Yasir Qadhi",
      timeAgo: "2 months ago",
      upvotes: 156,
      isPublic: true,
      responseType: "human",
      isAnswered: true,
      hasDetailedAnswer: true,
      isFavorited: true,
    },
  ];

  const tabs = [
    {
      id: "community",
      label: "Community Questions",
      icon: MessageSquare,
      count: communityQuestions.length,
    },
    {
      id: "my-questions",
      label: "My Questions",
      icon: User,
      count: myQuestions.length,
    },
    {
      id: "favorites",
      label: "Favorite Questions",
      icon: Heart,
      count: favoriteQuestions.length,
    },
  ];

  const getQuestionsForTab = () => {
    switch (activeTab) {
      case "community":
        return communityQuestions.filter(
          (q) =>
            q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            q.category.toLowerCase().includes(searchQuery.toLowerCase()),
        );
      case "my-questions":
        return myQuestions;
      case "favorites":
        return favoriteQuestions;
      default:
        return [];
    }
  };

  const handleQuestionClick = (questionId: number) => {
    console.log("Opening question details for ID:", questionId);
    // Navigate to question detail view
  };

  const QuestionCard = ({
    question,
    showAskedBy = true,
  }: {
    question: any;
    showAskedBy?: boolean;
  }) => (
    <Card
      className="bg-islamic-white/80 border-islamic-green-200 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
      onClick={() => handleQuestionClick(question.id)}
    >
      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Question Header */}
          <div className="flex items-start justify-between">
            <h3 className="text-lg font-semibold text-islamic-green-800 line-clamp-2 flex-1 pr-4">
              {question.question}
            </h3>
            <div className="flex items-center gap-2 flex-shrink-0">
              {question.isPublic !== undefined &&
                (question.isPublic ? (
                  <Unlock className="w-4 h-4 text-islamic-green-600" />
                ) : (
                  <Lock className="w-4 h-4 text-islamic-gold-600" />
                ))}
              {activeTab === "favorites" && (
                <Heart className="w-4 h-4 text-red-500 fill-current" />
              )}
            </div>
          </div>

          {/* Question Excerpt */}
          {question.excerpt && (
            <p className="text-sm text-islamic-green-600 line-clamp-2">
              {question.excerpt}
            </p>
          )}

          {/* Metadata */}
          <div className="flex items-center gap-3 text-sm text-islamic-green-600">
            <Badge
              variant="secondary"
              className="bg-islamic-green-100 text-islamic-green-700"
            >
              {question.category}
            </Badge>

            {showAskedBy && question.askedBy && (
              <div className="flex items-center gap-1">
                <User className="w-3 h-3" />
                <span>{question.askedBy}</span>
              </div>
            )}

            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>{question.timeAgo}</span>
            </div>

            {question.upvotes !== undefined && (
              <div className="flex items-center gap-1">
                <ThumbsUp className="w-3 h-3" />
                <span>{question.upvotes}</span>
              </div>
            )}

            <button
              onClick={(e) => {
                e.stopPropagation();
                setReportingQuestion({
                  id: question.id,
                  text: question.question,
                });
                setReportModalOpen(true);
              }}
              className="flex items-center gap-1 text-red-500 hover:text-red-600 hover:bg-red-50 px-2 py-1 rounded transition-colors"
              title="Report this question"
            >
              <Flag className="w-3 h-3" />
              <span className="text-xs">Report</span>
            </button>
          </div>

          {/* Answer Info */}
          {question.isAnswered && (
            <div className="flex items-center justify-between pt-2 border-t border-islamic-green-100">
              <div className="flex items-center gap-2">
                {question.responseType === "human" ? (
                  <UserCheck className="w-4 h-4 text-islamic-green-600" />
                ) : (
                  <Bot className="w-4 h-4 text-blue-600" />
                )}
                <span className="text-sm text-islamic-green-700 font-medium">
                  Answered by {question.answeredBy}
                </span>
              </div>

              <Button
                variant="ghost"
                size="sm"
                className="text-islamic-green-600 hover:text-islamic-green-700 hover:bg-islamic-green-50"
              >
                <Eye className="w-4 h-4 mr-1" />
                View Answer
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="border-b border-islamic-green-200">
        <nav className="flex space-x-8 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? "border-islamic-green-500 text-islamic-green-600"
                    : "border-transparent text-islamic-green-500 hover:text-islamic-green-600 hover:border-islamic-green-300"
                }`}
              >
                <Icon size={16} />
                <span>{tab.label}</span>
                <Badge
                  variant="secondary"
                  className={`ml-1 ${
                    activeTab === tab.id
                      ? "bg-islamic-green-100 text-islamic-green-700"
                      : "bg-islamic-green-50 text-islamic-green-600"
                  }`}
                >
                  {tab.count}
                </Badge>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Search Bar (Community Questions only) */}
      {activeTab === "community" && (
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-islamic-green-500 w-4 h-4" />
          <Input
            placeholder="Search community questions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12 border-islamic-green-200 focus:ring-islamic-green-500 focus:border-islamic-green-500"
          />
        </div>
      )}

      {/* Tab Content */}
      <div className="space-y-4">
        {getQuestionsForTab().length > 0 ? (
          getQuestionsForTab().map((question) => (
            <QuestionCard
              key={question.id}
              question={question}
              showAskedBy={activeTab !== "my-questions"}
            />
          ))
        ) : (
          <Card className="bg-islamic-white/80 border-islamic-green-200 shadow-lg">
            <CardContent className="py-12">
              <div className="text-center">
                <MessageSquare className="w-16 h-16 text-islamic-green-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-islamic-green-800 mb-2">
                  {activeTab === "community" && searchQuery
                    ? "No questions found"
                    : activeTab === "my-questions"
                      ? "No questions asked yet"
                      : "No favorite questions"}
                </h3>
                <p className="text-islamic-green-600">
                  {activeTab === "community" && searchQuery
                    ? "Try adjusting your search terms"
                    : activeTab === "my-questions"
                      ? "Start by asking your first question"
                      : "Save questions you find helpful"}
                </p>
                {activeTab === "my-questions" && (
                  <Button className="mt-4 bg-islamic-green-500 hover:bg-islamic-green-600">
                    Ask Your First Question
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Load More Button (for community questions) */}
      {activeTab === "community" && getQuestionsForTab().length > 0 && (
        <div className="text-center">
          <Button
            variant="outline"
            className="border-islamic-green-300 text-islamic-green-700 hover:bg-islamic-green-50"
          >
            Load More Questions
          </Button>
        </div>
      )}

      {/* Report Modal */}
      {reportingQuestion && (
        <ReportModal
          isOpen={reportModalOpen}
          onClose={() => {
            setReportModalOpen(false);
            setReportingQuestion(null);
          }}
          questionId={reportingQuestion.id}
          questionText={reportingQuestion.text}
        />
      )}
    </div>
  );
}
