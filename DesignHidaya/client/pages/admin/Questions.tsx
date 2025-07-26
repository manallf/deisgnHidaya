import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DataTable, StatusBadge, Column, FilterOption, Action } from "@/components/ui/data-table";
import { useToast } from "@/hooks/use-toast";
import {
  Eye,
  Edit,
  Trash2,
  Flag,
  MessageSquare,
  CheckCircle,
  XCircle,
  Heart,
  Share,
  Star,
  Clock,
  BarChart3,
} from "lucide-react";

interface Question {
  id: string;
  text: string;
  shortText: string;
  user: {
    name: string;
    avatar?: string;
  };
  createdAt: string;
  isPublic: boolean;
  isFlagged: boolean;
  isAnswered: boolean;
  category: string;
  language: string;
  likes: number;
  shares: number;
  views: number;
  answers: Answer[];
}

interface Answer {
  id: string;
  text: string;
  volunteer: {
    name: string;
    rating: number;
  };
  createdAt: string;
  upvotes: number;
  isTopAnswer: boolean;
}

export default function AdminQuestions() {
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<Answer | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isAnswerViewOpen, setIsAnswerViewOpen] = useState(false);
  const [currentView, setCurrentView] = useState<"questions" | "answers" | "flagged">("questions");
  const [editText, setEditText] = useState("");
  const [editCategory, setEditCategory] = useState("");

  const { toast } = useToast();

  // Mock data
  const questions: Question[] = [
    {
      id: "1",
      text: "I'm new to Islam and want to understand the five daily prayers. Can someone explain when exactly I should pray each prayer and what are the key steps I need to follow? I've read about Fajr, Dhuhr, Asr, Maghrib, and Isha but I'm confused about the timing.",
      shortText: "How to perform the five daily prayers correctly?",
      user: { name: "Sarah Johnson" },
      createdAt: "2024-06-20T10:30:00Z",
      isPublic: true,
      isFlagged: false,
      isAnswered: true,
      category: "Prayer",
      language: "English",
      likes: 24,
      shares: 8,
      views: 156,
      answers: [
        {
          id: "a1",
          text: "The five daily prayers are fundamental to Islamic practice. Fajr is before sunrise, Dhuhr at midday, Asr in the afternoon, Maghrib at sunset, and Isha at night. Each prayer has specific steps including ablution (wudu), facing Qibla, and following the prescribed movements and recitations.",
          volunteer: { name: "Ahmad Hassan", rating: 4.8 },
          createdAt: "2024-06-20T11:00:00Z",
          upvotes: 18,
          isTopAnswer: true,
        }
      ],
    },
    {
      id: "2",
      text: "What is the correct way to perform wudu (ablution)? I want to make sure I'm doing it correctly.",
      shortText: "What is the correct way to perform wudu?",
      user: { name: "Muhammad Ali" },
      createdAt: "2024-06-19T15:45:00Z",
      isPublic: true,
      isFlagged: false,
      isAnswered: true,
      category: "Purification",
      language: "English",
      likes: 31,
      shares: 12,
      views: 203,
      answers: [
        {
          id: "a2",
          text: "Wudu involves washing specific parts of the body in order: hands, mouth, nose, face, arms, head, and feet. Start with the intention (niyyah) and say Bismillah.",
          volunteer: { name: "Fatima Al-Zahra", rating: 4.6 },
          createdAt: "2024-06-19T16:15:00Z",
          upvotes: 25,
          isTopAnswer: true,
        }
      ],
    },
    {
      id: "3",
      text: "Someone told me that music is haram in Islam. Is this true? What about nasheed?",
      shortText: "Is music haram in Islam?",
      user: { name: "Omar Khan" },
      createdAt: "2024-06-18T20:15:00Z",
      isPublic: false,
      isFlagged: true,
      isAnswered: false,
      category: "Lifestyle",
      language: "English",
      likes: 5,
      shares: 1,
      views: 67,
      answers: [],
    },
    {
      id: "4",
      text: "When is it permissible to break the fast during Ramadan?",
      shortText: "When can you break fast during Ramadan?",
      user: { name: "Aisha Mohamed" },
      createdAt: "2024-06-17T09:20:00Z",
      isPublic: true,
      isFlagged: false,
      isAnswered: true,
      category: "Fasting",
      language: "English",
      likes: 19,
      shares: 6,
      views: 134,
      answers: [
        {
          id: "a3",
          text: "There are specific circumstances when breaking the fast is permissible or required, such as illness, travel, pregnancy, or if continuing would cause harm.",
          volunteer: { name: "Imam Abdullah", rating: 4.9 },
          createdAt: "2024-06-17T10:00:00Z",
          upvotes: 22,
          isTopAnswer: true,
        }
      ],
    },
  ];

  // Mock answers data
  const answers = [
    {
      id: "ans1",
      text: "The five daily prayers are fundamental to Islamic practice. Fajr is before sunrise, Dhuhr at midday, Asr in the afternoon, Maghrib at sunset, and Isha at night. Each prayer has specific steps including ablution (wudu), facing Qibla, and following the prescribed movements and recitations.",
      shortText: "Complete guide to the five daily prayers...",
      volunteer: { name: "Ahmad Hassan", rating: 4.8 },
      questionText: "How to perform the five daily prayers correctly?",
      createdAt: "2024-06-20T11:00:00Z",
      upvotes: 18,
      language: "English",
      isFlagged: false,
      isHidden: false,
    },
    {
      id: "ans2",
      text: "Wudu involves washing specific parts of the body in order: hands, mouth, nose, face, arms, head, and feet. Start with the intention (niyyah) and say Bismillah.",
      shortText: "Step-by-step wudu procedure...",
      volunteer: { name: "Fatima Al-Zahra", rating: 4.6 },
      questionText: "What is the correct way to perform wudu?",
      createdAt: "2024-06-19T16:15:00Z",
      upvotes: 25,
      language: "English",
      isFlagged: false,
      isHidden: false,
    },
    {
      id: "ans3",
      text: "Music in Islam is a complex topic with different scholarly opinions. Generally, vocals without instruments (nasheed) are more widely accepted.",
      shortText: "Islamic perspective on music and nasheed...",
      volunteer: { name: "Muhammad Khan", rating: 4.7 },
      questionText: "Is music haram in Islam?",
      createdAt: "2024-06-18T21:00:00Z",
      upvotes: 8,
      language: "English",
      isFlagged: true,
      isHidden: false,
    },
  ];

  // Table configurations
  const questionColumns: Column[] = [
    {
      key: "shortText",
      label: "Question",
      sortable: true,
      render: (value, row) => (
        <div className="max-w-md space-y-1">
          <p className="font-medium line-clamp-2">{value}</p>
          <div className="flex gap-2">
            <StatusBadge
              status={row.isPublic ? "Public" : "Private"}
              variant={row.isPublic ? "default" : "warning"}
            />
            <Badge variant="outline" className="text-xs">
              {row.language}
            </Badge>
          </div>
        </div>
      ),
    },
    {
      key: "user",
      label: "User",
      render: (value) => (
        <div className="flex items-center gap-2">
          <Avatar className="h-6 w-6">
            <AvatarImage src="/placeholder.svg" />
            <AvatarFallback className="bg-islamic-green-100 text-islamic-green-700 text-xs">
              {value.name.split(' ').map((n: string) => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <span className="text-sm">{value.name}</span>
        </div>
      ),
    },
    {
      key: "category",
      label: "Category",
      sortable: true,
      render: (value) => <Badge variant="outline">{value}</Badge>,
    },
    {
      key: "status",
      label: "Status",
      render: (value, row) => {
        if (row.isFlagged) return <StatusBadge status="Flagged" variant="destructive" />;
        if (row.isAnswered) return <StatusBadge status="Answered" variant="success" />;
        return <StatusBadge status="Pending" variant="warning" />;
      },
    },
    {
      key: "engagement",
      label: "Engagement",
      render: (value, row) => (
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Heart className="h-3 w-3" />
            {row.likes}
          </div>
          <div className="flex items-center gap-1">
            <Share className="h-3 w-3" />
            {row.shares}
          </div>
          <div className="flex items-center gap-1">
            <Eye className="h-3 w-3" />
            {row.views}
          </div>
        </div>
      ),
    },
    {
      key: "createdAt",
      label: "Created",
      sortable: true,
      render: (value) => new Date(value).toLocaleDateString(),
    },
  ];

  const answerColumns: Column[] = [
    {
      key: "shortText",
      label: "Answer",
      render: (value, row) => (
        <div className="max-w-md space-y-1">
          <p className="font-medium line-clamp-2">{value}</p>
          <p className="text-xs text-muted-foreground line-clamp-1">
            Re: {row.questionText}
          </p>
        </div>
      ),
    },
    {
      key: "volunteer",
      label: "Volunteer",
      render: (value) => (
        <div className="flex items-center gap-2">
          <Avatar className="h-6 w-6">
            <AvatarImage src="/placeholder.svg" />
            <AvatarFallback className="bg-green-100 text-green-700 text-xs">
              {value.name.split(' ').map((n: string) => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium">{value.name}</p>
            <div className="flex items-center gap-1">
              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
              <span className="text-xs text-muted-foreground">{value.rating}/5</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      key: "upvotes",
      label: "Upvotes",
      sortable: true,
      render: (value) => (
        <div className="flex items-center gap-1">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <span>{value}</span>
        </div>
      ),
    },
    {
      key: "language",
      label: "Language",
      render: (value) => <Badge variant="outline">{value}</Badge>,
    },
    {
      key: "status",
      label: "Status",
      render: (value, row) => {
        if (row.isFlagged) return <StatusBadge status="Flagged" variant="destructive" />;
        if (row.isHidden) return <StatusBadge status="Hidden" variant="warning" />;
        return <StatusBadge status="Active" variant="success" />;
      },
    },
    {
      key: "createdAt",
      label: "Created",
      sortable: true,
      render: (value) => new Date(value).toLocaleDateString(),
    },
  ];

  const questionFilters: FilterOption[] = [
    {
      key: "category",
      label: "Category",
      options: [
        { value: "Prayer", label: "Prayer" },
        { value: "Fasting", label: "Fasting" },
        { value: "Purification", label: "Purification" },
        { value: "Lifestyle", label: "Lifestyle" },
        { value: "Family", label: "Family" },
      ],
    },
    {
      key: "isPublic",
      label: "Visibility",
      options: [
        { value: "true", label: "Public" },
        { value: "false", label: "Private" },
      ],
    },
    {
      key: "language",
      label: "Language",
      options: [
        { value: "English", label: "English" },
        { value: "Arabic", label: "Arabic" },
        { value: "Urdu", label: "Urdu" },
      ],
    },
  ];

  const answerFilters: FilterOption[] = [
    {
      key: "language",
      label: "Language",
      options: [
        { value: "English", label: "English" },
        { value: "Arabic", label: "Arabic" },
        { value: "Urdu", label: "Urdu" },
      ],
    },
  ];

  const questionActions: Action[] = [
    {
      label: "View Details",
      icon: Eye,
      onClick: (question) => {
        setSelectedQuestion(question);
        setIsViewDialogOpen(true);
      },
    },
    {
      label: "Edit Question",
      icon: Edit,
      onClick: (question) => {
        setSelectedQuestion(question);
        setEditText(question.text);
        setEditCategory(question.category);
        setIsEditDialogOpen(true);
      },
    },
    {
      label: "Flag Question",
      icon: Flag,
      onClick: (question) => {
        toast({
          title: "Question flagged",
          description: `Question has been ${question.isFlagged ? "unflagged" : "flagged"}.`,
        });
      },
    },
    {
      label: "Delete Question",
      icon: Trash2,
      onClick: (question) => {
        toast({
          title: "Question deleted",
          description: "Question has been permanently removed.",
          variant: "destructive",
        });
      },
      variant: "destructive",
    },
  ];

  const answerActions: Action[] = [
    {
      label: "View Full Answer",
      icon: Eye,
      onClick: (answer) => {
        setSelectedAnswer(answer);
        setIsAnswerViewOpen(true);
      },
    },
    {
      label: "Edit Answer",
      icon: Edit,
      onClick: (answer) => {
        toast({
          title: "Editing answer",
          description: "Answer editing functionality would be implemented here.",
        });
      },
    },
    {
      label: "Hide Answer",
      icon: XCircle,
      onClick: (answer) => {
        toast({
          title: "Answer hidden",
          description: "Answer has been hidden from public view.",
        });
      },
    },
    {
      label: "Delete Answer",
      icon: Trash2,
      onClick: (answer) => {
        toast({
          title: "Answer deleted",
          description: "Answer has been permanently removed.",
          variant: "destructive",
        });
      },
      variant: "destructive",
    },
  ];

  const handleSaveEdit = () => {
    if (selectedQuestion && editText.trim()) {
      toast({
        title: "Question updated",
        description: "Question has been successfully updated.",
      });
      setIsEditDialogOpen(false);
      setSelectedQuestion(null);
      setEditText("");
      setEditCategory("");
    }
  };

  const getStatusBadge = (question: Question) => {
    if (question.isFlagged) {
      return <Badge variant="destructive">Flagged</Badge>;
    }
    if (question.isAnswered) {
      return <Badge variant="default" className="bg-green-100 text-green-800">Answered</Badge>;
    }
    return <Badge variant="secondary">Pending</Badge>;
  };

  const getVisibilityBadge = (isPublic: boolean) => {
    return isPublic ? (
      <Badge variant="outline" className="border-blue-300 text-blue-700">Public</Badge>
    ) : (
      <Badge variant="outline" className="border-gray-300 text-gray-700">Private</Badge>
    );
  };

  const handleViewQuestion = (question: Question) => {
    setSelectedQuestion(question);
    setIsViewDialogOpen(true);
  };

  const handleEditQuestion = (question: Question) => {
    setSelectedQuestion(question);
    setIsEditDialogOpen(true);
  };

  const handleFlagQuestion = (question: Question) => {
    console.log("Flagging question:", question.id);
  };

  const handleDeleteQuestion = (question: Question) => {
    console.log("Deleting question:", question.id);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-islamic-green-800">Questions & Answers</h1>
          <p className="text-islamic-green-600 mt-1">
            Manage questions, answers, and moderate content
          </p>
        </div>
        <Button size="sm" className="bg-islamic-green-600 hover:bg-islamic-green-700">
          <BarChart3 className="h-4 w-4 mr-2" />
          View Analytics
        </Button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
        <Button
          variant={currentView === "questions" ? "default" : "ghost"}
          size="sm"
          onClick={() => setCurrentView("questions")}
          className={currentView === "questions" ? "bg-islamic-green-600 hover:bg-islamic-green-700" : ""}
        >
          All Questions
        </Button>
        <Button
          variant={currentView === "answers" ? "default" : "ghost"}
          size="sm"
          onClick={() => setCurrentView("answers")}
          className={currentView === "answers" ? "bg-islamic-green-600 hover:bg-islamic-green-700" : ""}
        >
          Answers
        </Button>
        <Button
          variant={currentView === "flagged" ? "default" : "ghost"}
          size="sm"
          onClick={() => setCurrentView("flagged")}
          className={currentView === "flagged" ? "bg-islamic-green-600 hover:bg-islamic-green-700" : ""}
        >
          Flagged ({questions.filter(q => q.isFlagged).length + answers.filter(a => a.isFlagged).length})
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="flex items-center p-6">
            <MessageSquare className="h-8 w-8 text-islamic-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Total Questions</p>
              <p className="text-2xl font-bold text-islamic-green-800">{questions.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center p-6">
            <CheckCircle className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Answered</p>
              <p className="text-2xl font-bold text-islamic-green-800">
                {questions.filter(q => q.isAnswered).length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center p-6">
            <Clock className="h-8 w-8 text-orange-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Pending</p>
              <p className="text-2xl font-bold text-islamic-green-800">
                {questions.filter(q => !q.isAnswered).length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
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
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-islamic-green-800">Filter Questions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 flex-wrap">
            <div className="flex-1 min-w-64">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search questions or users..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Questions</SelectItem>
                <SelectItem value="answered">Answered</SelectItem>
                <SelectItem value="unanswered">Unanswered</SelectItem>
                <SelectItem value="flagged">Flagged</SelectItem>
                <SelectItem value="public">Public</SelectItem>
              </SelectContent>
            </Select>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Prayer">Prayer</SelectItem>
                <SelectItem value="Fasting">Fasting</SelectItem>
                <SelectItem value="Purification">Purification</SelectItem>
                <SelectItem value="Lifestyle">Lifestyle</SelectItem>
                <SelectItem value="Family">Family</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Questions Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-islamic-green-800">
            Questions ({filteredQuestions.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Question</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Engagement</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredQuestions.map((question) => (
                  <TableRow key={question.id}>
                    <TableCell className="max-w-md">
                      <div className="space-y-1">
                        <p className="font-medium line-clamp-2">{question.shortText}</p>
                        <div className="flex gap-2">
                          {getVisibilityBadge(question.isPublic)}
                          <Badge variant="outline" className="text-xs">
                            {question.language}
                          </Badge>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src="/placeholder.svg" />
                          <AvatarFallback className="bg-islamic-green-100 text-islamic-green-700 text-xs">
                            {question.user.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm">{question.user.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{question.category}</Badge>
                    </TableCell>
                    <TableCell>{getStatusBadge(question)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Heart className="h-3 w-3" />
                          {question.likes}
                        </div>
                        <div className="flex items-center gap-1">
                          <Share className="h-3 w-3" />
                          {question.shares}
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          {question.views}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      {new Date(question.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => handleViewQuestion(question)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleEditQuestion(question)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Question
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleFlagQuestion(question)}>
                            <Flag className="mr-2 h-4 w-4" />
                            {question.isFlagged ? 'Unflag' : 'Flag'} Question
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem 
                            onClick={() => handleDeleteQuestion(question)}
                            className="text-red-600"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete Question
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* View Question Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Question Details</DialogTitle>
            <DialogDescription>
              View detailed information about this question and its answers
            </DialogDescription>
          </DialogHeader>
          {selectedQuestion && (
            <div className="space-y-6">
              {/* Question Header */}
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/placeholder.svg" />
                      <AvatarFallback className="bg-islamic-green-100 text-islamic-green-700">
                        {selectedQuestion.user.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{selectedQuestion.user.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(selectedQuestion.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {getStatusBadge(selectedQuestion)}
                    {getVisibilityBadge(selectedQuestion.isPublic)}
                    <Badge variant="outline">{selectedQuestion.category}</Badge>
                  </div>
                </div>
                <div className="text-right text-sm text-muted-foreground">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Heart className="h-4 w-4" />
                      {selectedQuestion.likes}
                    </div>
                    <div className="flex items-center gap-1">
                      <Share className="h-4 w-4" />
                      {selectedQuestion.shares}
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      {selectedQuestion.views}
                    </div>
                  </div>
                </div>
              </div>

              {/* Question Text */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-800">{selectedQuestion.text}</p>
              </div>

              {/* Answers */}
              {selectedQuestion.answers.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-islamic-green-800">
                    Answers ({selectedQuestion.answers.length})
                  </h3>
                  {selectedQuestion.answers.map((answer) => (
                    <div key={answer.id} className="border rounded-lg p-4 space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarImage src="/placeholder.svg" />
                            <AvatarFallback className="bg-green-100 text-green-700 text-xs">
                              {answer.volunteer.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-medium">{answer.volunteer.name}</p>
                            <div className="flex items-center gap-1">
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <span className="text-xs text-muted-foreground">
                                {answer.volunteer.rating}/5
                              </span>
                            </div>
                          </div>
                          {answer.isTopAnswer && (
                            <Badge variant="default" className="bg-green-100 text-green-800 text-xs">
                              Top Answer
                            </Badge>
                          )}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {answer.upvotes} upvotes
                        </div>
                      </div>
                      <p className="text-gray-700">{answer.text}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(answer.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>
              Close
            </Button>
            <Button className="bg-islamic-green-600 hover:bg-islamic-green-700">
              Edit Question
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
