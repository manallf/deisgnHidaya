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
  _id: string;
  title: string;
  description: string;
  background: string;
  journeyToIslam: string;
  afterIslam: string;
  type: "text" | "audio" | "video";
  mediaUrl?: string;
  quote: string;
  SaveCount: string;
  likeCount: string;
  views: string;
  name: string;
  country: string;
  tags: string[];
  createdAt: string;
}

export default function AdminStories() {
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    background: "",
    journeyToIslam: "",
    afterIslam: "",
    quote: "",
    name: "",
    country: "",
    tags: "",
    type: "text" as const,
  });

  // Mock data based on database structure
  const stories: Story[] = [
    {
      _id: "687ff156f3c51aa50b344975",
      title: "Survivor Testimony1",
      description: "A story of loss and hope.",
      background: "I used to chase parties, people, and approval. The nights were loud, but my heart was always silent. I laughed with others, but cried when I was alone.",
      journeyToIslam: "Now, I wake up for Fajr in peace. I found purpose, boundaries, and the sweetness of talking to my Creator. For the first time, I feel seen — by Allah.",
      afterIslam: "I now help others find their way and share my story to inspire hope.",
      type: "video",
      mediaUrl: "https://mdkcqahrvtfgdhpvblfk.supabase.co/storage/v1/object/public/story/sotry1vid.mp4",
      quote: "We lived to tell the story.",
      SaveCount: "2",
      likeCount: "1",
      views: "1400",
      name: "Ahmad",
      country: "Palestine",
      tags: ["war", "survivor", "history"],
      createdAt: "2024-07-27T12:00:00.000Z",
    },
    {
      _id: "687ff156f3c51aa50b344976",
      title: "Finding Light in Darkness",
      description: "From despair to faith - a journey of redemption.",
      background: "I was lost in addiction and darkness. My family had given up on me, and I had given up on myself. Rock bottom became my starting point.",
      journeyToIslam: "A Muslim friend never stopped believing in me. Through his patience and the beauty of Islamic teachings, I found hope and strength to change.",
      afterIslam: "Today I'm 3 years clean, married, and working to help others who struggle with addiction. Allah gave me a second chance at life.",
      type: "text",
      quote: "Sometimes you have to hit rock bottom to find solid ground.",
      SaveCount: "45",
      likeCount: "234",
      views: "2100",
      name: "Sarah Johnson",
      country: "United States",
      tags: ["addiction", "recovery", "hope", "redemption"],
      createdAt: "2024-06-15T10:00:00Z",
    },
    {
      _id: "687ff156f3c51aa50b344977",
      title: "The Prayer That Changed Everything",
      description: "How five daily prayers transformed my chaotic life.",
      background: "I was a successful businesswoman, but my life was chaos. Stress, anxiety, and emptiness filled my days despite material success.",
      journeyToIslam: "I began learning about Islam from a colleague. The structure and peace of the five daily prayers drew me in. Each prayer became an anchor in my turbulent day.",
      afterIslam: "Prayer taught me presence, gratitude, and connection with Allah. My business is still successful, but now my heart is at peace.",
      type: "audio",
      mediaUrl: "/audio/prayer-story.mp3",
      quote: "In prostration, I found my true standing.",
      SaveCount: "67",
      likeCount: "189",
      views: "1850",
      name: "Michael Thompson",
      country: "Canada",
      tags: ["prayer", "peace", "business", "transformation"],
      createdAt: "2024-06-10T14:30:00Z",
    },
    {
      _id: "687ff156f3c51aa50b344978",
      title: "من الظلمة إلى النور",
      description: "رحلة من اليأس إلى الإيمان",
      background: "كنت أعيش في إسبانيا بلا هدف أو معنى. المادية والملذات لم تملأ الفراغ في قلبي.",
      journeyToIslam: "التقيت بأخت مسلمة في الجامعة غيرت نظرتي للحياة. القرآن والصلاة أصبحا نور حياتي.",
      afterIslam: "الآن أدرس العلوم الإسلامية وأساعد الفتيات الجدد في الإسلام. الحمد لله على هذه النعمة.",
      type: "video",
      mediaUrl: "/videos/maria-story.mp4",
      quote: "الهداية نور من الله ينير طريق الضالين",
      SaveCount: "89",
      likeCount: "312",
      views: "2850",
      name: "Maria Rodriguez",
      country: "Spain",
      tags: ["conversion", "arabic", "university", "guidance"],
      createdAt: "2024-06-08T16:20:00Z",
    },
    {
      _id: "687ff156f3c51aa50b344979",
      title: "When Family Turned Away",
      description: "Choosing faith over family approval.",
      background: "Growing up in a traditional Korean family, conformity was everything. When I announced my conversion to Islam, I was disowned.",
      journeyToIslam: "The loss was painful, but my faith in Allah sustained me. I found a new family in the Muslim community who embraced me with open arms.",
      afterIslam: "Years later, seeing my peace and happiness, some family members began asking questions about Islam. Allah works in mysterious ways.",
      type: "text",
      quote: "Sometimes losing everything is the only way to find yourself.",
      SaveCount: "156",
      likeCount: "445",
      views: "3200",
      name: "David Kim",
      country: "South Korea",
      tags: ["family", "challenges", "community", "perseverance"],
      createdAt: "2024-06-05T11:45:00Z",
    },
  ];

  const filteredStories = stories.filter((story) => {
    const matchesSearch = story.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         story.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         story.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesType = typeFilter === "all" || story.type === typeFilter;

    let matchesStatus = true;
    if (statusFilter === "featured") {
      matchesStatus = parseInt(story.SaveCount) > 50; // Featured if saves > 50
    } else if (statusFilter === "popular") {
      matchesStatus = parseInt(story.views) > 1000; // Popular if views > 1000
    }

    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusBadge = (story: Story) => {
    const saveCount = parseInt(story.SaveCount);
    const viewCount = parseInt(story.views);

    if (saveCount > 50) {
      return <Badge className="bg-yellow-100 text-yellow-800">Featured</Badge>;
    }
    if (viewCount > 1000) {
      return <Badge className="bg-green-100 text-green-800">Popular</Badge>;
    }
    return <Badge variant="secondary">Standard</Badge>;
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
      description: story.description,
      background: story.background,
      journeyToIslam: story.journeyToIslam,
      afterIslam: story.afterIslam,
      quote: story.quote,
      name: story.name,
      country: story.country,
      tags: story.tags.join(", "),
      type: story.type,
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
      description: "",
      background: "",
      journeyToIslam: "",
      afterIslam: "",
      quote: "",
      name: "",
      country: "",
      tags: "",
      type: "text",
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
                {stories.reduce((sum, story) => sum + parseInt(story.views), 0).toLocaleString()}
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
                {stories.reduce((sum, story) => sum + parseInt(story.likeCount), 0).toLocaleString()}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center p-6">
            <Bookmark className="h-8 w-8 text-yellow-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">Total Saves</p>
              <p className="text-2xl font-bold text-islamic-green-800">
                {stories.reduce((sum, story) => sum + parseInt(story.SaveCount), 0).toLocaleString()}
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
                <SelectItem value="all">All Stories</SelectItem>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="popular">Popular</SelectItem>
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
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Engagement</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStories.map((story) => (
                  <TableRow key={story._id}>
                    <TableCell className="max-w-md">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          {getMediaIcon(story.type)}
                          <p className="font-medium line-clamp-1">{story.title}</p>
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-1">{story.description}</p>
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
                            {story.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">{story.name}</p>
                          <p className="text-xs text-muted-foreground">{story.country}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{story.type}</Badge>
                    </TableCell>
                    <TableCell>{getStatusBadge(story)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Heart className="h-3 w-3" />
                          {story.likeCount}
                        </div>
                        <div className="flex items-center gap-1">
                          <Bookmark className="h-3 w-3" />
                          {story.SaveCount}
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
            description: "",
            background: "",
            journeyToIslam: "",
            afterIslam: "",
            quote: "",
            name: "",
            country: "",
            tags: "",
            type: "text",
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
                <Label htmlFor="type">Media Type</Label>
                <Select value={formData.type} onValueChange={(value: any) => setFormData(prev => ({ ...prev, type: value }))}>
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

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Brief description of the story..."
                rows={2}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Author Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter author name"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="country">Author Country</Label>
                <Input
                  id="country"
                  value={formData.country}
                  onChange={(e) => setFormData(prev => ({ ...prev, country: e.target.value }))}
                  placeholder="Enter author country"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="background">Background</Label>
              <Textarea
                id="background"
                value={formData.background}
                onChange={(e) => setFormData(prev => ({ ...prev, background: e.target.value }))}
                placeholder="Author's background before Islam..."
                rows={3}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="journeyToIslam">Journey to Islam</Label>
              <Textarea
                id="journeyToIslam"
                value={formData.journeyToIslam}
                onChange={(e) => setFormData(prev => ({ ...prev, journeyToIslam: e.target.value }))}
                placeholder="How they discovered and embraced Islam..."
                rows={3}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="afterIslam">After Islam</Label>
              <Textarea
                id="afterIslam"
                value={formData.afterIslam}
                onChange={(e) => setFormData(prev => ({ ...prev, afterIslam: e.target.value }))}
                placeholder="Life after accepting Islam..."
                rows={3}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="quote">Inspirational Quote</Label>
                <Input
                  id="quote"
                  value={formData.quote}
                  onChange={(e) => setFormData(prev => ({ ...prev, quote: e.target.value }))}
                  placeholder="A meaningful quote from the story"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tags">Tags (comma-separated)</Label>
                <Input
                  id="tags"
                  value={formData.tags}
                  onChange={(e) => setFormData(prev => ({ ...prev, tags: e.target.value }))}
                  placeholder="e.g. conversion, faith, journey"
                />
              </div>
            </div>

            {formData.type !== "text" && (
              <div className="space-y-2">
                <Label>Upload Media</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">
                    Click to upload or drag and drop your {formData.type} file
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
                  <p className="text-muted-foreground">{selectedStory.description}</p>
                  <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/placeholder.svg" />
                      <AvatarFallback className="bg-islamic-green-100 text-islamic-green-700">
                        {selectedStory.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{selectedStory.name}</p>
                      <p className="text-sm text-muted-foreground">{selectedStory.country}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {getStatusBadge(selectedStory)}
                    <div className="flex items-center gap-1">
                      {getMediaIcon(selectedStory.type)}
                      <Badge variant="outline">{selectedStory.type}</Badge>
                    </div>
                  </div>
                </div>
                <div className="text-right text-sm text-muted-foreground">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Heart className="h-4 w-4" />
                      {selectedStory.likeCount}
                    </div>
                    <div className="flex items-center gap-1">
                      <Bookmark className="h-4 w-4" />
                      {selectedStory.SaveCount}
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

              <div className="space-y-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-blue-900 mb-2">Background</h3>
                  <p className="text-blue-800 leading-relaxed">{selectedStory.background}</p>
                </div>

                <div className="bg-green-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-green-900 mb-2">Journey to Islam</h3>
                  <p className="text-green-800 leading-relaxed">{selectedStory.journeyToIslam}</p>
                </div>

                <div className="bg-purple-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-purple-900 mb-2">After Islam</h3>
                  <p className="text-purple-800 leading-relaxed">{selectedStory.afterIslam}</p>
                </div>

                <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-400">
                  <p className="text-yellow-800 font-medium italic">"{selectedStory.quote}"</p>
                </div>
              </div>

              <div className="text-sm">
                <label className="font-medium text-gray-600">Created</label>
                <p className="text-gray-800">{new Date(selectedStory.createdAt).toLocaleDateString()}</p>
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
