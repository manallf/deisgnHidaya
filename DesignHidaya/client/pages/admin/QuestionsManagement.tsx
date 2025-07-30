import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import {
  Search,
  Filter,
  ChevronDown,
  ChevronRight,
  Flag,
  Eye,
  EyeOff,
  Edit,
  Trash2,
  Save,
  X,
  Tag,
  Calendar,
  MessageSquare,
  ThumbsUp,
  Globe,
  Lock,
  Star,
  Plus,
  BarChart3,
} from "lucide-react";

interface Question {
  id: string;
  text: string;
  shortText: string;
  createdAt: string;
  isPublic: boolean;
  isFlagged: boolean;
  tags: string[];
  aiAnswer: string;
  category: string;
  language: string;
  user: {
    name: string;
    avatar?: string;
  };
  answers: Answer[];
  views: number;
  likes: number;
}

interface Answer {
  id: string;
  text: string;
  answeredBy: {
    name: string;
    role: string;
    rating: number;
    avatar?: string;
  };
  createdAt: string;
  language: string;
  upvotes: number;
  isVerified: boolean;
}

export default function QuestionsManagement() {
  const [questions, setQuestions] = useState<Question[]>(mockQuestions);
  const [searchQuery, setSearchQuery] = useState("");
  const [flaggedFilter, setFlaggedFilter] = useState<string>("all");
  const [publicFilter, setPublicFilter] = useState<string>("all");
  const [tagFilter, setTagFilter] = useState<string>("all");
  const [dateRange, setDateRange] = useState<string>("all");
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null);
  const [editingTags, setEditingTags] = useState<string | null>(null);
  const [editingAiAnswer, setEditingAiAnswer] = useState<string | null>(null);
  const [tempTags, setTempTags] = useState<string>("");
  const [tempAiAnswer, setTempAiAnswer] = useState<string>("");

  const { toast } = useToast();

  // Filter questions based on current filters
  const filteredQuestions = useMemo(() => {
    return questions.filter((question) => {
      const matchesSearch = 
        question.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
        question.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        question.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesFlagged = 
        flaggedFilter === "all" || 
        (flaggedFilter === "flagged" && question.isFlagged) ||
        (flaggedFilter === "not-flagged" && !question.isFlagged);

      const matchesPublic = 
        publicFilter === "all" ||
        (publicFilter === "public" && question.isPublic) ||
        (publicFilter === "private" && !question.isPublic);

      const matchesTag = 
        tagFilter === "all" || 
        question.tags.includes(tagFilter);

      const matchesDate = 
        dateRange === "all" || 
        _isWithinDateRange(question.createdAt, dateRange);

      return matchesSearch && matchesFlagged && matchesPublic && matchesTag && matchesDate;
    });
  }, [questions, searchQuery, flaggedFilter, publicFilter, tagFilter, dateRange]);

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    questions.forEach(q => q.tags.forEach(tag => tags.add(tag)));
    return Array.from(tags).sort();
  }, [questions]);

  const toggleQuestionExpansion = (questionId: string) => {
    setExpandedQuestion(expandedQuestion === questionId ? null : questionId);
  };

  const toggleQuestionPublic = async (questionId: string) => {
    const updatedQuestions = questions.map(q => 
      q.id === questionId ? { ...q, isPublic: !q.isPublic } : q
    );
    setQuestions(updatedQuestions);
    
    const question = questions.find(q => q.id === questionId);
    toast({
      title: "Question updated",
      description: `Question is now ${question?.isPublic ? 'private' : 'public'}`,
    });
  };

  const toggleQuestionFlag = async (questionId: string) => {
    const updatedQuestions = questions.map(q => 
      q.id === questionId ? { ...q, isFlagged: !q.isFlagged } : q
    );
    setQuestions(updatedQuestions);
    
    const question = questions.find(q => q.id === questionId);
    toast({
      title: "Question updated",
      description: `Question ${question?.isFlagged ? 'unflagged' : 'flagged'}`,
    });
  };

  const startEditingTags = (questionId: string) => {
    const question = questions.find(q => q.id === questionId);
    if (question) {
      setEditingTags(questionId);
      setTempTags(question.tags.join(", "));
    }
  };

  const saveQuestionTags = async (questionId: string) => {
    const newTags = tempTags.split(",").map(tag => tag.trim()).filter(tag => tag);
    const updatedQuestions = questions.map(q => 
      q.id === questionId ? { ...q, tags: newTags } : q
    );
    setQuestions(updatedQuestions);
    setEditingTags(null);
    
    toast({
      title: "Tags updated",
      description: "Question tags have been saved",
    });
  };

  const startEditingAiAnswer = (questionId: string) => {
    const question = questions.find(q => q.id === questionId);
    if (question) {
      setEditingAiAnswer(questionId);
      setTempAiAnswer(question.aiAnswer);
    }
  };

  const saveAiAnswer = async (questionId: string) => {
    const updatedQuestions = questions.map(q => 
      q.id === questionId ? { ...q, aiAnswer: tempAiAnswer } : q
    );
    setQuestions(updatedQuestions);
    setEditingAiAnswer(null);
    
    toast({
      title: "AI Answer updated",
      description: "AI answer has been saved",
    });
  };

  const deleteQuestion = async (questionId: string) => {
    const updatedQuestions = questions.filter(q => q.id !== questionId);
    setQuestions(updatedQuestions);
    
    toast({
      title: "Question deleted",
      description: "Question has been removed",
      variant: "destructive",
    });
  };

  const deleteAnswer = async (questionId: string, answerId: string) => {
    const updatedQuestions = questions.map(q => 
      q.id === questionId 
        ? { ...q, answers: q.answers.filter(a => a.id !== answerId) }
        : q
    );
    setQuestions(updatedQuestions);
    
    toast({
      title: "Answer deleted",
      description: "Answer has been removed",
      variant: "destructive",
    });
  };

  const _isWithinDateRange = (date: string, range: string): boolean => {
    const questionDate = new Date(date);
    const now = new Date();
    
    switch (range) {
      case "today":
        return questionDate.toDateString() === now.toDateString();
      case "week":
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        return questionDate >= weekAgo;
      case "month":
        const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        return questionDate >= monthAgo;
      default:
        return true;
    }
  };

  return (
    <div className="space-y-6 p-6 bg-gradient-to-br from-islamic-green-50 via-islamic-cream to-islamic-gold-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-islamic-green-800">Questions & Answers Management</h1>
          <p className="text-islamic-green-600 mt-1">
            Manage questions, AI answers, and community responses
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <BarChart3 className="h-4 w-4 mr-2" />
            Analytics
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="bg-islamic-white border-islamic-green-200">
          <CardContent className="flex items-center p-6">
            <MessageSquare className="h-8 w-8 text-islamic-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Total Questions</p>
              <p className="text-2xl font-bold text-islamic-green-800">{questions.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-islamic-white border-islamic-green-200">
          <CardContent className="flex items-center p-6">
            <Flag className="h-8 w-8 text-red-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Flagged</p>
              <p className="text-2xl font-bold text-islamic-green-800">
                {questions.filter(q => q.isFlagged).length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-islamic-white border-islamic-green-200">
          <CardContent className="flex items-center p-6">
            <Globe className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Public</p>
              <p className="text-2xl font-bold text-islamic-green-800">
                {questions.filter(q => q.isPublic).length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-islamic-white border-islamic-green-200">
          <CardContent className="flex items-center p-6">
            <ThumbsUp className="h-8 w-8 text-purple-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Total Answers</p>
              <p className="text-2xl font-bold text-islamic-green-800">
                {questions.reduce((sum, q) => sum + q.answers.length, 0)}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="bg-islamic-white border-islamic-green-200">
        <CardHeader>
          <CardTitle className="text-islamic-green-800 flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search questions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 border-islamic-green-200 focus:ring-islamic-green-500"
              />
            </div>
            
            <Select value={flaggedFilter} onValueChange={setFlaggedFilter}>
              <SelectTrigger className="border-islamic-green-200">
                <SelectValue placeholder="Flag status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="flagged">Flagged</SelectItem>
                <SelectItem value="not-flagged">Not Flagged</SelectItem>
              </SelectContent>
            </Select>

            <Select value={publicFilter} onValueChange={setPublicFilter}>
              <SelectTrigger className="border-islamic-green-200">
                <SelectValue placeholder="Visibility" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Visibility</SelectItem>
                <SelectItem value="public">Public</SelectItem>
                <SelectItem value="private">Private</SelectItem>
              </SelectContent>
            </Select>

            <Select value={tagFilter} onValueChange={setTagFilter}>
              <SelectTrigger className="border-islamic-green-200">
                <SelectValue placeholder="Tags" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Tags</SelectItem>
                {allTags.map(tag => (
                  <SelectItem key={tag} value={tag}>{tag}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger className="border-islamic-green-200">
                <SelectValue placeholder="Date range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Time</SelectItem>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Questions List */}
      <Card className="bg-islamic-white border-islamic-green-200">
        <CardHeader>
          <CardTitle className="text-islamic-green-800">
            Questions ({filteredQuestions.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredQuestions.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No questions found matching your filters.
              </div>
            ) : (
              filteredQuestions.map((question) => (
                <Collapsible
                  key={question.id}
                  open={expandedQuestion === question.id}
                  onOpenChange={() => toggleQuestionExpansion(question.id)}
                >
                  <div className="border border-islamic-green-200 rounded-lg overflow-hidden">
                    {/* Question Summary Row */}
                    <CollapsibleTrigger asChild>
                      <div className="p-4 hover:bg-islamic-green-50 cursor-pointer transition-colors">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 flex-1">
                            <div className="flex items-center gap-2">
                              {expandedQuestion === question.id ? (
                                <ChevronDown className="h-4 w-4 text-islamic-green-600" />
                              ) : (
                                <ChevronRight className="h-4 w-4 text-islamic-green-600" />
                              )}
                              {question.isFlagged && (
                                <Flag className="h-4 w-4 text-red-600" />
                              )}
                              {question.isPublic ? (
                                <Globe className="h-4 w-4 text-blue-600" />
                              ) : (
                                <Lock className="h-4 w-4 text-gray-600" />
                              )}
                            </div>
                            
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-islamic-green-800 truncate">
                                {question.shortText}
                              </p>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-sm text-gray-600">
                                  by {question.user.name}
                                </span>
                                <span className="text-xs text-gray-400">•</span>
                                <span className="text-sm text-gray-600">
                                  {new Date(question.createdAt).toLocaleDateString()}
                                </span>
                                <div className="flex gap-1">
                                  {question.tags.slice(0, 2).map(tag => (
                                    <Badge key={tag} variant="outline" className="text-xs">
                                      {tag}
                                    </Badge>
                                  ))}
                                  {question.tags.length > 2 && (
                                    <Badge variant="outline" className="text-xs">
                                      +{question.tags.length - 2}
                                    </Badge>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-4">
                            <div className="text-sm text-gray-600">
                              {question.answers.length} answers
                            </div>
                            <div className="flex items-center gap-2">
                              <Switch
                                checked={question.isPublic}
                                onCheckedChange={(e) => {
                                  e.stopPropagation();
                                  toggleQuestionPublic(question.id);
                                }}
                                className="data-[state=checked]:bg-islamic-green-600"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </CollapsibleTrigger>

                    {/* Expanded Question Details */}
                    <CollapsibleContent>
                      <div className="border-t border-islamic-green-200 bg-islamic-green-25 p-4 space-y-6">
                        {/* Full Question Content */}
                        <div>
                          <h3 className="font-semibold text-islamic-green-800 mb-2">Full Question</h3>
                          <div className="bg-white p-4 rounded-lg border border-islamic-green-200">
                            <p className="text-gray-800 leading-relaxed">{question.text}</p>
                          </div>
                        </div>

                        {/* Question Metadata */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                          <div>
                            <Label className="text-sm font-medium text-gray-600">Category</Label>
                            <p className="text-sm text-gray-800">{question.category}</p>
                          </div>
                          <div>
                            <Label className="text-sm font-medium text-gray-600">Language</Label>
                            <p className="text-sm text-gray-800">{question.language}</p>
                          </div>
                          <div>
                            <Label className="text-sm font-medium text-gray-600">Views</Label>
                            <p className="text-sm text-gray-800">{question.views.toLocaleString()}</p>
                          </div>
                          <div>
                            <Label className="text-sm font-medium text-gray-600">Likes</Label>
                            <p className="text-sm text-gray-800">{question.likes}</p>
                          </div>
                        </div>

                        {/* Tags Management */}
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <Label className="font-semibold text-islamic-green-800">Tags</Label>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => startEditingTags(question.id)}
                              className="border-islamic-green-300 text-islamic-green-700"
                            >
                              <Edit className="h-3 w-3 mr-1" />
                              Edit Tags
                            </Button>
                          </div>
                          
                          {editingTags === question.id ? (
                            <div className="flex gap-2">
                              <Input
                                value={tempTags}
                                onChange={(e) => setTempTags(e.target.value)}
                                placeholder="Enter tags separated by commas"
                                className="border-islamic-green-200"
                              />
                              <Button
                                size="sm"
                                onClick={() => saveQuestionTags(question.id)}
                                className="bg-islamic-green-600 hover:bg-islamic-green-700"
                              >
                                <Save className="h-3 w-3" />
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setEditingTags(null)}
                              >
                                <X className="h-3 w-3" />
                              </Button>
                            </div>
                          ) : (
                            <div className="flex flex-wrap gap-2">
                              {question.tags.map(tag => (
                                <Badge key={tag} variant="secondary" className="flex items-center gap-1">
                                  <Tag className="h-3 w-3" />
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* AI Answer */}
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <Label className="font-semibold text-islamic-green-800">AI Answer</Label>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => startEditingAiAnswer(question.id)}
                              className="border-islamic-green-300 text-islamic-green-700"
                            >
                              <Edit className="h-3 w-3 mr-1" />
                              Edit Answer
                            </Button>
                          </div>
                          
                          {editingAiAnswer === question.id ? (
                            <div className="space-y-2">
                              <Textarea
                                value={tempAiAnswer}
                                onChange={(e) => setTempAiAnswer(e.target.value)}
                                placeholder="Enter AI answer..."
                                rows={4}
                                className="border-islamic-green-200"
                              />
                              <div className="flex gap-2">
                                <Button
                                  size="sm"
                                  onClick={() => saveAiAnswer(question.id)}
                                  className="bg-islamic-green-600 hover:bg-islamic-green-700"
                                >
                                  <Save className="h-3 w-3 mr-1" />
                                  Save
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => setEditingAiAnswer(null)}
                                >
                                  Cancel
                                </Button>
                              </div>
                            </div>
                          ) : (
                            <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                              <p className="text-gray-800 leading-relaxed">
                                {question.aiAnswer || "No AI answer provided yet."}
                              </p>
                            </div>
                          )}
                        </div>

                        {/* Community Answers */}
                        <div>
                          <h3 className="font-semibold text-islamic-green-800 mb-3">
                            Community Answers ({question.answers.length})
                          </h3>
                          
                          {question.answers.length === 0 ? (
                            <p className="text-gray-500 text-center py-4">No community answers yet.</p>
                          ) : (
                            <div className="space-y-3">
                              {question.answers.map((answer) => (
                                <div key={answer.id} className="bg-white border border-islamic-green-200 rounded-lg p-4">
                                  <div className="flex items-start justify-between mb-3">
                                    <div className="flex items-center gap-3">
                                      <Avatar className="h-8 w-8">
                                        <AvatarImage src={answer.answeredBy.avatar} />
                                        <AvatarFallback className="bg-islamic-green-100 text-islamic-green-700">
                                          {answer.answeredBy.name.split(' ').map(n => n[0]).join('')}
                                        </AvatarFallback>
                                      </Avatar>
                                      <div>
                                        <div className="flex items-center gap-2">
                                          <p className="font-medium text-sm">{answer.answeredBy.name}</p>
                                          <Badge variant="outline" className="text-xs">
                                            {answer.answeredBy.role}
                                          </Badge>
                                          {answer.isVerified && (
                                            <Badge variant="default" className="text-xs bg-green-100 text-green-800">
                                              Verified
                                            </Badge>
                                          )}
                                        </div>
                                        <div className="flex items-center gap-2 text-xs text-gray-500">
                                          <div className="flex items-center gap-1">
                                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                            {answer.answeredBy.rating}/5
                                          </div>
                                          <span>•</span>
                                          <span>{new Date(answer.createdAt).toLocaleDateString()}</span>
                                          <span>•</span>
                                          <span>{answer.language}</span>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <div className="flex items-center gap-1 text-sm text-gray-600">
                                        <ThumbsUp className="h-3 w-3" />
                                        {answer.upvotes}
                                      </div>
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => deleteAnswer(question.id, answer.id)}
                                        className="border-red-300 text-red-600 hover:bg-red-50"
                                      >
                                        <Trash2 className="h-3 w-3" />
                                      </Button>
                                    </div>
                                  </div>
                                  <p className="text-gray-800 leading-relaxed">{answer.text}</p>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Question Actions */}
                        <div className="flex items-center justify-between pt-4 border-t border-islamic-green-200">
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => toggleQuestionFlag(question.id)}
                              className={question.isFlagged ? "border-red-300 text-red-600" : "border-islamic-green-300 text-islamic-green-700"}
                            >
                              <Flag className="h-3 w-3 mr-1" />
                              {question.isFlagged ? "Unflag" : "Flag"}
                            </Button>
                          </div>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => deleteQuestion(question.id)}
                            className="border-red-300 text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="h-3 w-3 mr-1" />
                            Delete Question
                          </Button>
                        </div>
                      </div>
                    </CollapsibleContent>
                  </div>
                </Collapsible>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Mock data for demonstration
const mockQuestions: Question[] = [
  {
    id: "1",
    text: "I'm new to Islam and want to understand the five daily prayers. Can someone explain when exactly I should pray each prayer and what are the key steps I need to follow? I've read about Fajr, Dhuhr, Asr, Maghrib, and Isha but I'm confused about the timing and the proper way to perform them.",
    shortText: "How to perform the five daily prayers correctly?",
    createdAt: "2024-06-20T10:30:00Z",
    isPublic: true,
    isFlagged: false,
    tags: ["prayer", "salah", "beginners", "timing"],
    aiAnswer: "The five daily prayers (Salah) are fundamental pillars of Islam. Fajr is prayed before sunrise, Dhuhr at midday, Asr in the afternoon, Maghrib just after sunset, and Isha at night. Each prayer involves specific recitations, positions, and intentions (niyyah).",
    category: "Prayer",
    language: "English",
    user: { name: "Sarah Johnson" },
    views: 1250,
    likes: 24,
    answers: [
      {
        id: "a1",
        text: "The five daily prayers are fundamental to Islamic practice. Fajr is before sunrise, Dhuhr at midday, Asr in the afternoon, Maghrib at sunset, and Isha at night. Each prayer has specific steps including ablution (wudu), facing Qibla, and following the prescribed movements and recitations.",
        answeredBy: { 
          name: "Ahmad Hassan", 
          role: "Certified Volunteer", 
          rating: 4.8,
        },
        createdAt: "2024-06-20T11:00:00Z",
        language: "English",
        upvotes: 18,
        isVerified: true,
      },
    ],
  },
  {
    id: "2",
    text: "What is the correct way to perform wudu (ablution)? I want to make sure I'm doing it correctly according to Islamic teachings.",
    shortText: "What is the correct way to perform wudu?",
    createdAt: "2024-06-19T15:45:00Z",
    isPublic: true,
    isFlagged: false,
    tags: ["wudu", "purification", "ablution"],
    aiAnswer: "Wudu involves washing specific parts of the body in order: intention (niyyah), saying Bismillah, washing hands, mouth, nose, face, arms, wiping head, and washing feet. Each step should be done three times.",
    category: "Purification",
    language: "English",
    user: { name: "Muhammad Ali" },
    views: 890,
    likes: 31,
    answers: [
      {
        id: "a2",
        text: "Wudu involves washing specific parts of the body in order: hands, mouth, nose, face, arms, head, and feet. Start with the intention (niyyah) and say Bismillah.",
        answeredBy: { 
          name: "Fatima Al-Zahra", 
          role: "Scholar", 
          rating: 4.6,
        },
        createdAt: "2024-06-19T16:15:00Z",
        language: "English",
        upvotes: 25,
        isVerified: true,
      },
    ],
  },
  {
    id: "3",
    text: "Someone told me that music is haram in Islam. Is this true? What about nasheed and religious songs?",
    shortText: "Is music haram in Islam?",
    createdAt: "2024-06-18T20:15:00Z",
    isPublic: false,
    isFlagged: true,
    tags: ["music", "haram", "nasheed", "religious"],
    aiAnswer: "The topic of music in Islam has different scholarly opinions. While some forms of music may be discouraged, nasheed (Islamic songs) without instruments are generally accepted. The key is the content and intention.",
    category: "Lifestyle",
    language: "English",
    user: { name: "Omar Khan" },
    views: 567,
    likes: 5,
    answers: [],
  },
];
