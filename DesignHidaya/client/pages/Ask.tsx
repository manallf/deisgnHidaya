import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  HelpCircle,
  Send,
  Clock,
  User,
  CheckCircle,
  MessageSquare,
  Tag,
  Lock,
  Unlock,
  Bot,
  UserCheck,
  AlertCircle,
  Flag,
} from "lucide-react";
import AskTabs from "@/components/AskTabs";
import ReportModal from "@/components/ReportModal";

export default function Ask() {
  const [question, setQuestion] = useState("");
  const [category, setCategory] = useState("");
  const [isUrgent, setIsUrgent] = useState(false);
  const [isPublic, setIsPublic] = useState(true);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportingQuestion, setReportingQuestion] = useState<{
    id: number;
    text: string;
  } | null>(null);

  const recentQuestions = [
    {
      id: 1,
      question: "What is the correct way to perform Wudu?",
      category: "Worship",
      askedBy: "Sister Aisha",
      timeAgo: "2 hours ago",
      answered: true,
      answers: 3,
      isPublic: true,
      responseType: "human", // "human", "ai", or "none"
      aiResponse: null,
    },
    {
      id: 2,
      question: "Can I pray while traveling?",
      category: "Prayer",
      askedBy: "Brother Omar",
      timeAgo: "4 hours ago",
      answered: true,
      answers: 1,
      isPublic: true,
      responseType: "ai",
      aiResponse:
        "Yes, you can pray while traveling. Islam provides accommodations for travelers including shortening prayers (Qasr) and combining certain prayers. The Quran mentions this in verse 4:101. However, it's recommended to seek guidance from a certified scholar for your specific travel circumstances.",
    },
    {
      id: 3,
      question: "What are the etiquettes of visiting a mosque?",
      category: "Etiquette",
      askedBy: "Sister Fatima",
      timeAgo: "6 hours ago",
      answered: false,
      answers: 0,
      isPublic: true,
      responseType: "none",
      aiResponse: null,
    },
    {
      id: 4,
      question: "Personal family guidance needed",
      category: "Family & Marriage",
      askedBy: "Anonymous",
      timeAgo: "8 hours ago",
      answered: true,
      answers: 1,
      isPublic: false,
      responseType: "human",
      aiResponse: null,
    },
    {
      id: 5,
      question:
        "How should I handle conflicts with Islamic principles at work?",
      category: "Daily Life",
      askedBy: "Brother Ahmed",
      timeAgo: "1 day ago",
      answered: true,
      answers: 0,
      isPublic: true,
      responseType: "ai",
      aiResponse:
        "Balancing Islamic principles with workplace requirements can be challenging. The key is open communication with your employer about your religious needs, seeking halal alternatives when possible, and consulting with Islamic scholars for guidance on specific situations. Remember that Islam emphasizes both fulfilling your obligations and maintaining your faith.",
    },
  ];

  const categories = [
    "Worship",
    "Prayer",
    "Fasting",
    "Hajj & Umrah",
    "Islamic Finance",
    "Family & Marriage",
    "Daily Life",
    "Quran & Sunnah",
    "Islamic History",
    "Etiquette",
    "Other",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!category || !question.trim()) {
      return;
    }

    console.log("Question submitted:", {
      question: question.trim(),
      category,
      isUrgent,
      isPublic,
    });

    // Reset form
    setQuestion("");
    setCategory("");
    setIsUrgent(false);
    setIsPublic(true);

    // Show success message
    setShowSuccessMessage(true);
    setTimeout(() => setShowSuccessMessage(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center py-6">
        <h1 className="text-3xl font-bold text-islamic-green-800 mb-2">
          Ask Your Question
        </h1>
        <p className="text-islamic-green-600">
          Get guidance from certified Islamic scholars and volunteers
        </p>
      </div>

      {/* Ask Question Form */}
      <Card className="bg-islamic-white/80 border-islamic-green-200 shadow-lg">
        <CardHeader>
          <CardTitle className="text-islamic-green-800 flex items-center gap-2">
            <HelpCircle className="w-5 h-5" />
            Submit Your Question
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Success Message */}
          {showSuccessMessage && (
            <div className="mb-4 p-4 bg-islamic-green-50 border border-islamic-green-200 rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-islamic-green-600" />
                <span className="text-islamic-green-800 font-medium">
                  Question submitted successfully!
                </span>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Public/Private Toggle */}
            <div className="space-y-3">
              <Label className="text-islamic-green-700 font-medium">
                Question Visibility
              </Label>
              <div className="flex items-center justify-between p-4 bg-islamic-green-50 rounded-lg border border-islamic-green-200">
                <div className="flex items-center gap-3">
                  {isPublic ? (
                    <Unlock className="w-5 h-5 text-islamic-green-600" />
                  ) : (
                    <Lock className="w-5 h-5 text-islamic-green-600" />
                  )}
                  <div>
                    <p className="font-medium text-islamic-green-800">
                      {isPublic ? "Public Question" : "Private Question"}
                    </p>
                    <p className="text-sm text-islamic-green-600">
                      {isPublic
                        ? "Visible to the community and may receive AI responses"
                        : "Only certified volunteers can view your question"}
                    </p>
                  </div>
                </div>
                <Switch
                  checked={isPublic}
                  onCheckedChange={setIsPublic}
                  className="data-[state=checked]:bg-islamic-green-500"
                />
              </div>
              {!isPublic && (
                <div className="flex items-center gap-2 p-3 bg-islamic-gold-50 border border-islamic-gold-200 rounded-lg">
                  <Lock className="w-4 h-4 text-islamic-gold-600" />
                  <span className="text-sm text-islamic-gold-700 font-medium">
                    Only certified volunteers can view your question.
                  </span>
                </div>
              )}
            </div>

            {/* Category Selection */}
            <div className="space-y-2">
              <Label className="text-islamic-green-700 font-medium">
                Category
              </Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="h-12 border-islamic-green-200 focus:ring-islamic-green-500">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat.toLowerCase()}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Question Text */}
            <div className="space-y-2">
              <Label
                htmlFor="question"
                className="text-islamic-green-700 font-medium"
              >
                Your Question
              </Label>
              <Textarea
                id="question"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Please describe your question in detail. Include context if relevant."
                className="min-h-[120px] border-islamic-green-200 focus:ring-islamic-green-500 focus:border-islamic-green-500 resize-none"
                maxLength={500}
              />
              <p className="text-sm text-islamic-green-600">
                {question.length}/500 characters
              </p>
            </div>

            {/* Urgency */}
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="urgent"
                checked={isUrgent}
                onChange={(e) => setIsUrgent(e.target.checked)}
                className="rounded border-islamic-green-300 text-islamic-green-600 focus:ring-islamic-green-500"
              />
              <Label htmlFor="urgent" className="text-islamic-green-700">
                This is urgent and needs priority attention
              </Label>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={!question.trim() || !category}
              className="w-full h-12 bg-gradient-to-r from-islamic-green-500 to-islamic-green-600 hover:from-islamic-green-600 hover:to-islamic-green-700 text-white font-semibold disabled:opacity-50"
            >
              <Send className="w-4 h-4 mr-2" />
              Submit Question
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Guidelines */}
      <Card className="bg-islamic-gold-50 border-islamic-gold-200 shadow-lg">
        <CardContent className="pt-6">
          <h3 className="font-semibold text-islamic-green-800 mb-3">
            Guidelines for Asking Questions
          </h3>
          <ul className="space-y-2 text-sm text-islamic-green-700">
            <li className="flex items-start gap-2">
              <span className="text-islamic-green-500 mt-1">•</span>
              Be specific and clear in your question
            </li>
            <li className="flex items-start gap-2">
              <span className="text-islamic-green-500 mt-1">•</span>
              Provide context if your situation is unique
            </li>
            <li className="flex items-start gap-2">
              <span className="text-islamic-green-500 mt-1">•</span>
              Choose the most appropriate category
            </li>
            <li className="flex items-start gap-2">
              <span className="text-islamic-green-500 mt-1">•</span>
              Be respectful and patient for responses
            </li>
          </ul>
        </CardContent>
      </Card>

      {/* Tabbed Interface */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-islamic-green-800">
          Explore Questions & Answers
        </h2>
        <AskTabs />
      </div>

      {/* Recent Questions */}
      <Card className="bg-islamic-white/80 border-islamic-green-200 shadow-lg">
        <CardHeader>
          <CardTitle className="text-islamic-green-800 flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            Recent Community Questions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {recentQuestions.map((q) => (
            <div key={q.id} className="space-y-3">
              <div
                className={`p-4 rounded-lg border transition-colors cursor-pointer ${
                  q.isPublic
                    ? "bg-islamic-green-50 border-islamic-green-100 hover:bg-islamic-green-100"
                    : "bg-islamic-gold-50 border-islamic-gold-100 hover:bg-islamic-gold-100"
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-islamic-green-800 flex-1 pr-2">
                    {q.question}
                  </h3>
                  <div className="flex items-center gap-2">
                    {/* Privacy indicator */}
                    {q.isPublic ? (
                      <Unlock className="w-4 h-4 text-islamic-green-600" />
                    ) : (
                      <Lock className="w-4 h-4 text-islamic-gold-600" />
                    )}

                    {/* Response type indicator */}
                    {q.responseType === "human" ? (
                      <UserCheck className="w-5 h-5 text-islamic-green-600" />
                    ) : q.responseType === "ai" ? (
                      <Bot className="w-5 h-5 text-blue-600" />
                    ) : (
                      <Clock className="w-5 h-5 text-islamic-gold-600" />
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3 text-sm text-islamic-green-600 mb-2">
                  <Badge
                    variant="secondary"
                    className="bg-islamic-green-200 text-islamic-green-700"
                  >
                    <Tag className="w-3 h-3 mr-1" />
                    {q.category}
                  </Badge>
                  <div className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    {q.askedBy}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {q.timeAgo}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setReportingQuestion({ id: q.id, text: q.question });
                      setReportModalOpen(true);
                    }}
                    className="flex items-center gap-1 text-red-500 hover:text-red-600 hover:bg-red-50 px-2 py-1 rounded transition-colors"
                    title="Report this question"
                  >
                    <Flag className="w-3 h-3" />
                    <span className="text-xs">Report</span>
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-islamic-green-600">
                      {q.answers} {q.answers === 1 ? "answer" : "answers"}
                    </span>

                    {/* Privacy badge */}
                    <Badge
                      variant="outline"
                      className={
                        q.isPublic
                          ? "border-islamic-green-300 text-islamic-green-700"
                          : "border-islamic-gold-300 text-islamic-gold-700"
                      }
                    >
                      {q.isPublic ? "🔓 Public" : "🔒 Private"}
                    </Badge>
                  </div>

                  {/* Response status badge */}
                  <Badge
                    variant={
                      q.responseType === "human"
                        ? "default"
                        : q.responseType === "ai"
                          ? "secondary"
                          : "outline"
                    }
                    className={
                      q.responseType === "human"
                        ? "bg-islamic-green-500 text-white"
                        : q.responseType === "ai"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-islamic-gold-200 text-islamic-gold-800"
                    }
                  >
                    {q.responseType === "human"
                      ? "✅ Human"
                      : q.responseType === "ai"
                        ? "🤖 AI"
                        : "Pending"}
                  </Badge>
                </div>
              </div>

              {/* AI Response Card */}
              {q.responseType === "ai" && q.aiResponse && (
                <div className="ml-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Bot className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-medium text-blue-900">
                          AI Response
                        </h4>
                        <AlertCircle className="w-4 h-4 text-blue-600" />
                      </div>
                      <p className="text-sm text-blue-800 mb-3 leading-relaxed">
                        {q.aiResponse}
                      </p>
                      <div className="p-2 bg-blue-100 border border-blue-200 rounded-md">
                        <p className="text-xs text-blue-700 font-medium">
                          This response was generated by trusted AI and may be
                          reviewed later by a volunteer.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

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
