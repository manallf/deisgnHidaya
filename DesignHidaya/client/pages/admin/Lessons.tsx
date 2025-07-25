import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import {
  Search,
  Plus,
  Eye,
  Edit,
  Trash2,
  MoreHorizontal,
  BookOpen,
  Star,
  Users,
  Clock,
  Upload,
  Play,
  Image,
  FileAudio,
} from "lucide-react";

interface Lesson {
  id: string;
  title: string;
  description: string;
  category: string;
  rating: number;
  ratingCount: number;
  createdAt: string;
  updatedAt: string;
  author: string;
  duration: string;
  enrollments: number;
  mediaType: "text" | "audio" | "video" | "image";
  mediaUrl?: string;
  status: "published" | "draft" | "archived";
  language: string;
}

export default function AdminLessons() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    mediaType: "text" as const,
    language: "English",
  });

  // Mock data
  const lessons: Lesson[] = [
    {
      id: "1",
      title: "Understanding Prayer Times",
      description: "Learn about the five daily prayers and their significance in Islam. This comprehensive lesson covers the timing, preparation, and spiritual aspects of each prayer.",
      category: "Prayer",
      rating: 4.8,
      ratingCount: 245,
      createdAt: "2024-01-15T10:00:00Z",
      updatedAt: "2024-06-01T14:30:00Z",
      author: "Imam Abdullah",
      duration: "25 min",
      enrollments: 1250,
      mediaType: "video",
      mediaUrl: "/videos/prayer-times.mp4",
      status: "published",
      language: "English",
    },
    {
      id: "2",
      title: "The Art of Wudu",
      description: "Step-by-step guide to performing ablution correctly according to Islamic teachings.",
      category: "Purification",
      rating: 4.7,
      ratingCount: 189,
      createdAt: "2024-02-10T09:00:00Z",
      updatedAt: "2024-05-15T11:20:00Z",
      author: "Sheikh Ahmad",
      duration: "15 min",
      enrollments: 890,
      mediaType: "video",
      mediaUrl: "/videos/wudu-guide.mp4",
      status: "published",
      language: "English",
    },
    {
      id: "3",
      title: "Ramadan Preparation",
      description: "Prepare spiritually and physically for the holy month of Ramadan.",
      category: "Fasting",
      rating: 4.6,
      ratingCount: 156,
      createdAt: "2024-03-01T08:00:00Z",
      updatedAt: "2024-03-20T16:45:00Z",
      author: "Dr. Fatima",
      duration: "30 min",
      enrollments: 567,
      mediaType: "audio",
      mediaUrl: "/audio/ramadan-prep.mp3",
      status: "published",
      language: "English",
    },
    {
      id: "4",
      title: "Islamic Ethics in Business",
      description: "Understanding halal business practices and ethical considerations in commerce.",
      category: "Business Ethics",
      rating: 4.5,
      ratingCount: 98,
      createdAt: "2024-04-05T12:00:00Z",
      updatedAt: "2024-06-10T09:15:00Z",
      author: "Professor Omar",
      duration: "45 min",
      enrollments: 234,
      mediaType: "text",
      status: "draft",
      language: "English",
    },
  ];

  const filteredLessons = lessons.filter((lesson) => {
    const matchesSearch = lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         lesson.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || lesson.category === categoryFilter;
    const matchesStatus = statusFilter === "all" || lesson.status === statusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    const styles = {
      published: "bg-green-100 text-green-800",
      draft: "bg-yellow-100 text-yellow-800",
      archived: "bg-gray-100 text-gray-800",
    };
    
    return (
      <Badge className={styles[status as keyof typeof styles]}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const getMediaIcon = (mediaType: string) => {
    const icons = {
      video: Play,
      audio: FileAudio,
      image: Image,
      text: BookOpen,
    };
    
    const Icon = icons[mediaType as keyof typeof icons] || BookOpen;
    return <Icon className="h-4 w-4" />;
  };

  const getRatingStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating) 
            ? "fill-yellow-400 text-yellow-400" 
            : "text-gray-300"
        }`}
      />
    ));
  };

  const handleViewLesson = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setIsViewDialogOpen(true);
  };

  const handleEditLesson = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setFormData({
      title: lesson.title,
      description: lesson.description,
      category: lesson.category,
      mediaType: lesson.mediaType,
      language: lesson.language,
    });
    setIsEditDialogOpen(true);
  };

  const handleDeleteLesson = (lesson: Lesson) => {
    console.log("Deleting lesson:", lesson.id);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitting lesson:", formData);
    setIsAddDialogOpen(false);
    setIsEditDialogOpen(false);
    setFormData({
      title: "",
      description: "",
      category: "",
      mediaType: "text",
      language: "English",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-islamic-green-800">Lessons Management</h1>
          <p className="text-islamic-green-600 mt-1">
            Create, edit, and manage educational content
          </p>
        </div>
        <Button 
          onClick={() => setIsAddDialogOpen(true)}
          size="sm" 
          className="bg-islamic-green-600 hover:bg-islamic-green-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Lesson
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="flex items-center p-6">
            <BookOpen className="h-8 w-8 text-islamic-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Total Lessons</p>
              <p className="text-2xl font-bold text-islamic-green-800">{lessons.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center p-6">
            <Users className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Total Enrollments</p>
              <p className="text-2xl font-bold text-islamic-green-800">
                {lessons.reduce((sum, lesson) => sum + lesson.enrollments, 0).toLocaleString()}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center p-6">
            <Star className="h-8 w-8 text-yellow-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Average Rating</p>
              <p className="text-2xl font-bold text-islamic-green-800">
                {(lessons.reduce((sum, lesson) => sum + lesson.rating, 0) / lessons.length).toFixed(1)}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center p-6">
            <Clock className="h-8 w-8 text-purple-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Published</p>
              <p className="text-2xl font-bold text-islamic-green-800">
                {lessons.filter(l => l.status === "published").length}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-islamic-green-800">Filter Lessons</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 flex-wrap">
            <div className="flex-1 min-w-64">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search lessons or authors..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Prayer">Prayer</SelectItem>
                <SelectItem value="Purification">Purification</SelectItem>
                <SelectItem value="Fasting">Fasting</SelectItem>
                <SelectItem value="Business Ethics">Business Ethics</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="published">Published</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="archived">Archived</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Lessons Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredLessons.map((lesson) => (
          <Card key={lesson.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  {getMediaIcon(lesson.mediaType)}
                  {getStatusBadge(lesson.status)}
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem onClick={() => handleViewLesson(lesson)}>
                      <Eye className="mr-2 h-4 w-4" />
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleEditLesson(lesson)}>
                      <Edit className="mr-2 h-4 w-4" />
                      Edit Lesson
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem 
                      onClick={() => handleDeleteLesson(lesson)}
                      className="text-red-600"
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete Lesson
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <CardTitle className="text-lg">{lesson.title}</CardTitle>
              <p className="text-sm text-muted-foreground line-clamp-2">{lesson.description}</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">By {lesson.author}</span>
                <Badge variant="outline">{lesson.category}</Badge>
              </div>
              
              <div className="flex items-center gap-2">
                <div className="flex items-center">
                  {getRatingStars(lesson.rating)}
                </div>
                <span className="text-sm font-medium">{lesson.rating}</span>
                <span className="text-sm text-muted-foreground">({lesson.ratingCount})</span>
              </div>
              
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>{lesson.duration}</span>
                <span>{lesson.enrollments.toLocaleString()} enrolled</span>
              </div>
              
              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => handleViewLesson(lesson)}
                >
                  <Eye className="h-4 w-4 mr-1" />
                  View
                </Button>
                <Button 
                  size="sm" 
                  className="flex-1 bg-islamic-green-600 hover:bg-islamic-green-700"
                  onClick={() => handleEditLesson(lesson)}
                >
                  <Edit className="h-4 w-4 mr-1" />
                  Edit
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add/Edit Lesson Dialog */}
      <Dialog open={isAddDialogOpen || isEditDialogOpen} onOpenChange={(open) => {
        if (!open) {
          setIsAddDialogOpen(false);
          setIsEditDialogOpen(false);
          setFormData({
            title: "",
            description: "",
            category: "",
            mediaType: "text",
            language: "English",
          });
        }
      }}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {isEditDialogOpen ? "Edit Lesson" : "Add New Lesson"}
            </DialogTitle>
            <DialogDescription>
              {isEditDialogOpen ? "Update lesson information" : "Create a new educational lesson"}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter lesson title"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select value={formData.category} onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Prayer">Prayer</SelectItem>
                    <SelectItem value="Purification">Purification</SelectItem>
                    <SelectItem value="Fasting">Fasting</SelectItem>
                    <SelectItem value="Business Ethics">Business Ethics</SelectItem>
                    <SelectItem value="Family">Family</SelectItem>
                    <SelectItem value="Daily Life">Daily Life</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Enter lesson description"
                rows={3}
                required
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="mediaType">Media Type</Label>
                <Select value={formData.mediaType} onValueChange={(value: any) => setFormData(prev => ({ ...prev, mediaType: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="text">Text</SelectItem>
                    <SelectItem value="audio">Audio</SelectItem>
                    <SelectItem value="video">Video</SelectItem>
                    <SelectItem value="image">Image</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="language">Language</Label>
                <Select value={formData.language} onValueChange={(value) => setFormData(prev => ({ ...prev, language: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="English">English</SelectItem>
                    <SelectItem value="Arabic">Arabic</SelectItem>
                    <SelectItem value="Urdu">Urdu</SelectItem>
                    <SelectItem value="Turkish">Turkish</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label>Upload Media</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <Upload className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">
                  Click to upload or drag and drop your media file
                </p>
                <p className="text-xs text-gray-500">
                  Supports images, audio, and video files
                </p>
              </div>
            </div>
            
            <DialogFooter>
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => {
                  setIsAddDialogOpen(false);
                  setIsEditDialogOpen(false);
                }}
              >
                Cancel
              </Button>
              <Button type="submit" className="bg-islamic-green-600 hover:bg-islamic-green-700">
                {isEditDialogOpen ? "Update Lesson" : "Create Lesson"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* View Lesson Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Lesson Details</DialogTitle>
          </DialogHeader>
          {selectedLesson && (
            <div className="space-y-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold">{selectedLesson.title}</h2>
                  <p className="text-gray-600">{selectedLesson.description}</p>
                  <div className="flex items-center gap-4">
                    {getStatusBadge(selectedLesson.status)}
                    <Badge variant="outline">{selectedLesson.category}</Badge>
                    <div className="flex items-center gap-1">
                      {getMediaIcon(selectedLesson.mediaType)}
                      <span className="text-sm">{selectedLesson.mediaType}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 mb-1">
                    {getRatingStars(selectedLesson.rating)}
                  </div>
                  <p className="text-sm text-gray-600">
                    {selectedLesson.rating}/5 ({selectedLesson.ratingCount} reviews)
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium text-gray-600">Author</label>
                    <p className="text-sm">{selectedLesson.author}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Duration</label>
                    <p className="text-sm">{selectedLesson.duration}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Language</label>
                    <p className="text-sm">{selectedLesson.language}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium text-gray-600">Enrollments</label>
                    <p className="text-sm">{selectedLesson.enrollments.toLocaleString()}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Created</label>
                    <p className="text-sm">{new Date(selectedLesson.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Last Updated</label>
                    <p className="text-sm">{new Date(selectedLesson.updatedAt).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>
              Close
            </Button>
            <Button 
              className="bg-islamic-green-600 hover:bg-islamic-green-700"
              onClick={() => {
                setIsViewDialogOpen(false);
                if (selectedLesson) handleEditLesson(selectedLesson);
              }}
            >
              Edit Lesson
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
