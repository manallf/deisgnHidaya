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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Search,
  Plus,
  Eye,
  Edit,
  Trash2,
  MoreHorizontal,
  Bookmark,
  Heart,
  Share,
  Play,
  Upload,
  Tag,
  Globe,
  Calendar,
} from "lucide-react";

interface Story {
  id: string;
  title: string;
  content: string;
  author: {
    name: string;
    country: string;
    avatar?: string;
  };
  createdAt: string;
  updatedAt: string;
  tags: string[];
  language: string;
  mediaType: "text" | "audio" | "video";
  mediaUrl?: string;
  likes: number;
  saves: number;
  views: number;
  isPublished: boolean;
  isFeatured: boolean;
}

export default function AdminStories() {
  const [searchQuery, setSearchQuery] = useState("");
  const [languageFilter, setLanguageFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    authorName: "",
    authorCountry: "",
    tags: "",
    language: "English",
    mediaType: "text" as const,
  });

  // Mock data
  const stories: Story[] = [
    {
      id: "1",
      title: "My Journey to Islam",
      content: "I was born and raised in a Christian household in Texas. For years, I felt something was missing in my spiritual life. It wasn't until I met my Muslim neighbor, Ahmed, that I began to learn about Islam...",
      author: {
        name: "Sarah Johnson",
        country: "United States",
      },
      createdAt: "2024-06-15T10:00:00Z",
      updatedAt: "2024-06-15T10:00:00Z",
      tags: ["conversion", "spirituality", "faith", "guidance"],
      language: "English",
      mediaType: "text",
      likes: 245,
      saves: 89,
      views: 1250,
      isPublished: true,
      isFeatured: true,
    },
    {
      id: "2",
      title: "Finding Peace in Prayer",
      content: "As a new Muslim, the concept of praying five times a day seemed overwhelming at first. But as I continued my journey, I discovered that these prayers became the anchor of my day...",
      author: {
        name: "Michael Thompson",
        country: "Canada",
      },
      createdAt: "2024-06-10T14:30:00Z",
      updatedAt: "2024-06-12T09:15:00Z",
      tags: ["prayer", "peace", "routine", "spiritual growth"],
      language: "English",
      mediaType: "audio",
      mediaUrl: "/audio/finding-peace.mp3",
      likes: 167,
      saves: 63,
      views: 890,
      isPublished: true,
      isFeatured: false,
    },
    {
      id: "3",
      title: "من المسيحية إلى الإسلام",
      content: "كانت رحلتي إلى الإسلام مليئة بالتحديات والاكتشافات الروحية. بدأت عندما التقيت بزميل في العمل يدعى أحمد...",
      author: {
        name: "Maria Rodriguez",
        country: "Spain",
      },
      createdAt: "2024-06-08T16:20:00Z",
      updatedAt: "2024-06-08T16:20:00Z",
      tags: ["conversion", "arabic", "faith", "journey"],
      language: "Arabic",
      mediaType: "video",
      mediaUrl: "/videos/maria-story.mp4",
      likes: 198,
      saves: 74,
      views: 1100,
      isPublished: true,
      isFeatured: true,
    },
    {
      id: "4",
      title: "Overcoming Family Challenges",
      content: "When I decided to embrace Islam, my family was shocked and disappointed. This is the story of how I navigated those difficult relationships...",
      author: {
        name: "David Kim",
        country: "South Korea",
      },
      createdAt: "2024-06-05T11:45:00Z",
      updatedAt: "2024-06-07T13:30:00Z",
      tags: ["family", "challenges", "perseverance", "support"],
      language: "English",
      mediaType: "text",
      likes: 134,
      saves: 56,
      views: 670,
      isPublished: false,
      isFeatured: false,
    },
  ];

  const filteredStories = stories.filter((story) => {
    const matchesSearch = story.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         story.author.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         story.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesLanguage = languageFilter === "all" || story.language === languageFilter;
    const matchesType = typeFilter === "all" || story.mediaType === typeFilter;
    
    let matchesStatus = true;
    if (statusFilter === "published") matchesStatus = story.isPublished;
    else if (statusFilter === "draft") matchesStatus = !story.isPublished;
    else if (statusFilter === "featured") matchesStatus = story.isFeatured;

    return matchesSearch && matchesLanguage && matchesType && matchesStatus;
  });

  const getStatusBadge = (story: Story) => {
    if (story.isFeatured) {
      return <Badge className="bg-yellow-100 text-yellow-800">Featured</Badge>;
    }
    if (story.isPublished) {
      return <Badge className="bg-green-100 text-green-800">Published</Badge>;
    }
    return <Badge variant="secondary">Draft</Badge>;
  };

  const getMediaIcon = (mediaType: string) => {
    const icons = {
      video: Play,
      audio: Play,
      text: Bookmark,
    };
    
    const Icon = icons[mediaType as keyof typeof icons] || Bookmark;
    return <Icon className="h-4 w-4" />;
  };

  const handleViewStory = (story: Story) => {
    setSelectedStory(story);
    setIsViewDialogOpen(true);
  };

  const handleEditStory = (story: Story) => {
    setSelectedStory(story);
    setFormData({
      title: story.title,
      content: story.content,
      authorName: story.author.name,
      authorCountry: story.author.country,
      tags: story.tags.join(", "),
      language: story.language,
      mediaType: story.mediaType,
    });
    setIsEditDialogOpen(true);
  };

  const handleDeleteStory = (story: Story) => {
    console.log("Deleting story:", story.id);
  };

  const handleToggleFeatured = (story: Story) => {
    console.log("Toggling featured status for story:", story.id);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitting story:", formData);
    setIsAddDialogOpen(false);
    setIsEditDialogOpen(false);
    setFormData({
      title: "",
      content: "",
      authorName: "",
      authorCountry: "",
      tags: "",
      language: "English",
      mediaType: "text",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-islamic-green-800">Revert Stories</h1>
          <p className="text-islamic-green-600 mt-1">
            Manage and curate inspiring conversion stories
          </p>
        </div>
        <Button 
          onClick={() => setIsAddDialogOpen(true)}
          size="sm" 
          className="bg-islamic-green-600 hover:bg-islamic-green-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Story
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="flex items-center p-6">
            <Bookmark className="h-8 w-8 text-islamic-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Total Stories</p>
              <p className="text-2xl font-bold text-islamic-green-800">{stories.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center p-6">
            <Eye className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Total Views</p>
              <p className="text-2xl font-bold text-islamic-green-800">
                {stories.reduce((sum, story) => sum + story.views, 0).toLocaleString()}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center p-6">
            <Heart className="h-8 w-8 text-red-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Total Likes</p>
              <p className="text-2xl font-bold text-islamic-green-800">
                {stories.reduce((sum, story) => sum + story.likes, 0).toLocaleString()}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center p-6">
            <Bookmark className="h-8 w-8 text-yellow-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Featured</p>
              <p className="text-2xl font-bold text-islamic-green-800">
                {stories.filter(s => s.isFeatured).length}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-islamic-green-800">Filter Stories</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 flex-wrap">
            <div className="flex-1 min-w-64">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search stories, authors, or tags..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={languageFilter} onValueChange={setLanguageFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Languages</SelectItem>
                <SelectItem value="English">English</SelectItem>
                <SelectItem value="Arabic">Arabic</SelectItem>
                <SelectItem value="Urdu">Urdu</SelectItem>
                <SelectItem value="Turkish">Turkish</SelectItem>
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="text">Text</SelectItem>
                <SelectItem value="audio">Audio</SelectItem>
                <SelectItem value="video">Video</SelectItem>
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
                <SelectItem value="featured">Featured</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Stories Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-islamic-green-800">
            Stories ({filteredStories.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Story</TableHead>
                  <TableHead>Author</TableHead>
                  <TableHead>Language</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Engagement</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStories.map((story) => (
                  <TableRow key={story.id}>
                    <TableCell className="max-w-md">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          {getMediaIcon(story.mediaType)}
                          <p className="font-medium line-clamp-1">{story.title}</p>
                        </div>
                        <div className="flex gap-1 flex-wrap">
                          {story.tags.slice(0, 3).map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                          {story.tags.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{story.tags.length - 3}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src="/placeholder.svg" />
                          <AvatarFallback className="bg-islamic-green-100 text-islamic-green-700 text-xs">
                            {story.author.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">{story.author.name}</p>
                          <p className="text-xs text-muted-foreground">{story.author.country}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{story.language}</Badge>
                    </TableCell>
                    <TableCell>{getStatusBadge(story)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Heart className="h-3 w-3" />
                          {story.likes}
                        </div>
                        <div className="flex items-center gap-1">
                          <Bookmark className="h-3 w-3" />
                          {story.saves}
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          {story.views}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      {new Date(story.createdAt).toLocaleDateString()}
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
                          <DropdownMenuItem onClick={() => handleViewStory(story)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Story
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleEditStory(story)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Story
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleToggleFeatured(story)}>
                            <Bookmark className="mr-2 h-4 w-4" />
                            {story.isFeatured ? 'Remove from Featured' : 'Add to Featured'}
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem 
                            onClick={() => handleDeleteStory(story)}
                            className="text-red-600"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete Story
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

      {/* Add/Edit Story Dialog */}
      <Dialog open={isAddDialogOpen || isEditDialogOpen} onOpenChange={(open) => {
        if (!open) {
          setIsAddDialogOpen(false);
          setIsEditDialogOpen(false);
          setFormData({
            title: "",
            content: "",
            authorName: "",
            authorCountry: "",
            tags: "",
            language: "English",
            mediaType: "text",
          });
        }
      }}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {isEditDialogOpen ? "Edit Story" : "Add New Story"}
            </DialogTitle>
            <DialogDescription>
              {isEditDialogOpen ? "Update story information" : "Create a new revert story"}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Story Title</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter story title"
                  required
                />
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
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="authorName">Author Name</Label>
                <Input
                  id="authorName"
                  value={formData.authorName}
                  onChange={(e) => setFormData(prev => ({ ...prev, authorName: e.target.value }))}
                  placeholder="Enter author name"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="authorCountry">Author Country</Label>
                <Input
                  id="authorCountry"
                  value={formData.authorCountry}
                  onChange={(e) => setFormData(prev => ({ ...prev, authorCountry: e.target.value }))}
                  placeholder="Enter author country"
                  required
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="content">Story Content</Label>
              <Textarea
                id="content"
                value={formData.content}
                onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
                placeholder="Write the story content..."
                rows={6}
                required
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="tags">Tags (comma-separated)</Label>
                <Input
                  id="tags"
                  value={formData.tags}
                  onChange={(e) => setFormData(prev => ({ ...prev, tags: e.target.value }))}
                  placeholder="e.g. conversion, faith, journey"
                />
              </div>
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
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            {formData.mediaType !== "text" && (
              <div className="space-y-2">
                <Label>Upload Media</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">
                    Click to upload or drag and drop your {formData.mediaType} file
                  </p>
                </div>
              </div>
            )}
            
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
                {isEditDialogOpen ? "Update Story" : "Create Story"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* View Story Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Story Details</DialogTitle>
          </DialogHeader>
          {selectedStory && (
            <div className="space-y-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold">{selectedStory.title}</h2>
                  <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/placeholder.svg" />
                      <AvatarFallback className="bg-islamic-green-100 text-islamic-green-700">
                        {selectedStory.author.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{selectedStory.author.name}</p>
                      <p className="text-sm text-muted-foreground">{selectedStory.author.country}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {getStatusBadge(selectedStory)}
                    <Badge variant="outline">{selectedStory.language}</Badge>
                    <div className="flex items-center gap-1">
                      {getMediaIcon(selectedStory.mediaType)}
                      <Badge variant="outline">{selectedStory.mediaType}</Badge>
                    </div>
                  </div>
                </div>
                <div className="text-right text-sm text-muted-foreground">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Heart className="h-4 w-4" />
                      {selectedStory.likes}
                    </div>
                    <div className="flex items-center gap-1">
                      <Bookmark className="h-4 w-4" />
                      {selectedStory.saves}
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      {selectedStory.views}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-1 flex-wrap">
                {selectedStory.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="flex items-center gap-1">
                    <Tag className="h-3 w-3" />
                    {tag}
                  </Badge>
                ))}
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-800 whitespace-pre-wrap leading-relaxed">
                  {selectedStory.content}
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <label className="font-medium text-gray-600">Created</label>
                  <p className="text-gray-800">{new Date(selectedStory.createdAt).toLocaleDateString()}</p>
                </div>
                <div>
                  <label className="font-medium text-gray-600">Last Updated</label>
                  <p className="text-gray-800">{new Date(selectedStory.updatedAt).toLocaleDateString()}</p>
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
                if (selectedStory) handleEditStory(selectedStory);
              }}
            >
              Edit Story
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
