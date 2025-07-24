import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BookOpen,
  Search,
  Clock,
  Star,
  Play,
  Bookmark,
  Filter,
  Users,
  Award,
} from "lucide-react";
import LessonPlayer from "@/components/LessonPlayer";

export default function Lessons() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLevel, setSelectedLevel] = useState("all");
  const [isLessonPlayerOpen, setIsLessonPlayerOpen] = useState(false);
  const [selectedLessonData, setSelectedLessonData] = useState(null);

  // Sample lesson data structure - this would come from your server
  const sampleLessonData = {
    "How to Pray - Step by Step": {
      lessonTitle: "How to Pray - Step by Step",
      steps: [
        {
          title: "Step 1: Facing the Qibla",
          description:
            "Stand upright facing the direction of the Kaaba (Qibla). This is the first requirement for prayer and ensures we are oriented towards the sacred direction.",
          mediaType: "video",
          mediaUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        },
        {
          title: "Step 2: Making the Niyyah",
          description:
            "Internally intend which prayer you are going to perform. No need to say it aloud. This intention is made in your heart and is essential for the validity of the prayer.",
          mediaType: "video",
          mediaUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        },
        {
          title: "Step 3: Raising Hands (Takbeer)",
          description:
            "Raise your hands to shoulder level and say 'Allahu Akbar' to begin the prayer. This marks the official start of your connection with Allah.",
          mediaType: "video",
          mediaUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        },
        {
          title: "Step 4: Reciting Al-Fatiha",
          description:
            "Recite the opening chapter of the Quran, Al-Fatiha, which is required in every unit of prayer.",
          mediaType: "video",
          mediaUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
        },
      ],
    },
    "Understanding Prayer (Salah)": {
      lessonTitle: "Understanding Prayer (Salah)",
      steps: [
        {
          title: "The Importance of Prayer",
          description:
            "Learn why prayer is one of the Five Pillars of Islam and its significance in a Muslim's daily life.",
          mediaType: "video",
          mediaUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
        },
        {
          title: "The Five Daily Prayers",
          description:
            "Understand the timing and names of the five daily prayers: Fajr, Dhuhr, Asr, Maghrib, and Isha.",
          mediaType: "video",
          mediaUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
        },
        {
          title: "Preparing for Prayer",
          description:
            "Learn about the prerequisites for prayer including purification, appropriate clothing, and finding the Qibla.",
          mediaType: "video",
          mediaUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
        },
      ],
    },
  };

  const handleStartLesson = (lessonTitle) => {
    const lessonData = sampleLessonData[lessonTitle];
    if (lessonData) {
      setSelectedLessonData(lessonData);
      setIsLessonPlayerOpen(true);
    } else {
      // Fallback lesson data
      setSelectedLessonData({
        lessonTitle: lessonTitle,
        steps: [
          {
            title: "Introduction",
            description:
              "Welcome to this Islamic lesson. This is a demo of the interactive lesson player.",
            mediaType: "video",
            mediaUrl:
              "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
          },
        ],
      });
      setIsLessonPlayerOpen(true);
    }
  };

  const categories = [
    { id: "all", name: "All Categories" },
    { id: "fundamentals", name: "Islamic Fundamentals" },
    { id: "worship", name: "Worship & Prayer" },
    { id: "quran", name: "Quran Studies" },
    { id: "hadith", name: "Hadith & Sunnah" },
    { id: "history", name: "Islamic History" },
    { id: "ethics", name: "Islamic Ethics" },
    { id: "family", name: "Family & Marriage" },
    { id: "finance", name: "Islamic Finance" },
  ];

  const levels = [
    { id: "all", name: "All Levels" },
    { id: "beginner", name: "Beginner" },
    { id: "intermediate", name: "Intermediate" },
    { id: "advanced", name: "Advanced" },
  ];

  const lessons = [
    {
      id: 1,
      title: "The Five Pillars of Islam",
      description:
        "A comprehensive guide to the fundamental pillars of Islamic faith and practice.",
      category: "Islamic Fundamentals",
      level: "Beginner",
      duration: "25 min",
      rating: 4.9,
      students: 1247,
      instructor: "Sheikh Ahmad Ali",
      isBookmarked: false,
      image: "🕌",
    },
    {
      id: 2,
      title: "Understanding Salah (Prayer)",
      description:
        "Learn the proper way to perform the five daily prayers with detailed explanations.",
      category: "Worship & Prayer",
      level: "Beginner",
      duration: "18 min",
      rating: 4.8,
      students: 892,
      instructor: "Sister Aisha Rahman",
      isBookmarked: true,
      image: "🤲",
    },
    {
      id: 3,
      title: "Quranic Arabic Basics",
      description:
        "Start your journey in understanding the Quran in its original language.",
      category: "Quran Studies",
      level: "Intermediate",
      duration: "32 min",
      rating: 4.7,
      students: 654,
      instructor: "Dr. Mohamed Hassan",
      isBookmarked: false,
      image: "📖",
    },
    {
      id: 4,
      title: "Islamic Ethics in Business",
      description:
        "Apply Islamic principles in modern business and financial dealings.",
      category: "Islamic Ethics",
      level: "Advanced",
      duration: "28 min",
      rating: 4.6,
      students: 423,
      instructor: "Prof. Omar Malik",
      isBookmarked: true,
      image: "💼",
    },
    {
      id: 5,
      title: "History of the Prophet (PBUH)",
      description:
        "Explore the life and teachings of Prophet Muhammad (Peace Be Upon Him).",
      category: "Islamic History",
      level: "Intermediate",
      duration: "45 min",
      rating: 4.9,
      students: 1456,
      instructor: "Dr. Fatima Al-Zahra",
      isBookmarked: false,
      image: "🌟",
    },
    {
      id: 6,
      title: "Islamic Marriage and Family",
      description:
        "Understanding the Islamic perspective on marriage, family, and relationships.",
      category: "Family & Marriage",
      level: "Beginner",
      duration: "22 min",
      rating: 4.8,
      students: 789,
      instructor: "Sister Khadija Ibrahim",
      isBookmarked: false,
      image: "👨‍👩‍👧‍👦",
    },
  ];

  const filteredLessons = lessons.filter((lesson) => {
    const matchesSearch =
      lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" ||
      lesson.category.toLowerCase().includes(selectedCategory);
    const matchesLevel =
      selectedLevel === "all" || lesson.level.toLowerCase() === selectedLevel;

    return matchesSearch && matchesCategory && matchesLevel;
  });

  const getLevelColor = (level: string) => {
    switch (level.toLowerCase()) {
      case "beginner":
        return "bg-islamic-green-100 text-islamic-green-700";
      case "intermediate":
        return "bg-islamic-gold-100 text-islamic-gold-700";
      case "advanced":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center py-6">
        <h1 className="text-3xl font-bold text-islamic-green-800 mb-2">
          Islamic Lessons
        </h1>
        <p className="text-islamic-green-600">
          Learn and grow in your Islamic knowledge
        </p>
      </div>

      {/* Search and Filters */}
      <Card className="bg-islamic-white/80 border-islamic-green-200 shadow-lg">
        <CardContent className="pt-6">
          <div className="space-y-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-islamic-green-500 w-4 h-4" />
              <Input
                placeholder="Search lessons..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 border-islamic-green-200 focus:ring-islamic-green-500"
              />
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Select
                  value={selectedCategory}
                  onValueChange={setSelectedCategory}
                >
                  <SelectTrigger className="h-11 border-islamic-green-200">
                    <Filter className="w-4 h-4 mr-2 text-islamic-green-500" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                  <SelectTrigger className="h-11 border-islamic-green-200">
                    <Award className="w-4 h-4 mr-2 text-islamic-green-500" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {levels.map((level) => (
                      <SelectItem key={level.id} value={level.id}>
                        {level.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results Count */}
      <div className="flex justify-between items-center">
        <p className="text-islamic-green-600">
          {filteredLessons.length} lesson
          {filteredLessons.length !== 1 ? "s" : ""} found
        </p>
      </div>

      {/* Lessons Grid */}
      <div className="grid grid-cols-1 gap-6">
        {filteredLessons.map((lesson) => (
          <Card
            key={lesson.id}
            className="bg-islamic-white/80 border-islamic-green-200 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
          >
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                {/* Lesson Icon */}
                <div className="w-16 h-16 bg-gradient-to-br from-islamic-green-500 to-islamic-green-600 rounded-lg flex items-center justify-center text-white text-2xl flex-shrink-0">
                  {lesson.image}
                </div>

                {/* Lesson Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-semibold text-islamic-green-800 line-clamp-1">
                      {lesson.title}
                    </h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      className={`ml-2 ${
                        lesson.isBookmarked
                          ? "text-islamic-gold-600 hover:text-islamic-gold-700"
                          : "text-islamic-green-500 hover:text-islamic-green-600"
                      }`}
                    >
                      <Bookmark
                        className={`w-4 h-4 ${lesson.isBookmarked ? "fill-current" : ""}`}
                      />
                    </Button>
                  </div>

                  <p className="text-islamic-green-600 text-sm mb-3 line-clamp-2">
                    {lesson.description}
                  </p>

                  {/* Lesson Meta */}
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <Badge
                      variant="secondary"
                      className="bg-islamic-green-100 text-islamic-green-700"
                    >
                      {lesson.category}
                    </Badge>
                    <Badge
                      variant="secondary"
                      className={getLevelColor(lesson.level)}
                    >
                      {lesson.level}
                    </Badge>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-4 text-sm text-islamic-green-600 mb-4">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {lesson.duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-current text-islamic-gold-500" />
                      {lesson.rating}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {lesson.students.toLocaleString()}
                    </div>
                  </div>

                  {/* Instructor */}
                  <p className="text-sm text-islamic-green-600 mb-4">
                    By {lesson.instructor}
                  </p>

                  {/* Action Button */}
                  <Button
                    onClick={() => handleStartLesson(lesson.title)}
                    className="w-full sm:w-auto bg-gradient-to-r from-islamic-green-500 to-islamic-green-600 hover:from-islamic-green-600 hover:to-islamic-green-700 text-white"
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Start Lesson
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredLessons.length === 0 && (
        <Card className="bg-islamic-white/80 border-islamic-green-200 shadow-lg">
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <BookOpen className="w-16 h-16 text-islamic-green-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-islamic-green-800 mb-2">
                No lessons found
              </h3>
              <p className="text-islamic-green-600 mb-4">
                Try adjusting your search or filter criteria
              </p>
              <Button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                  setSelectedLevel("all");
                }}
                variant="outline"
                className="border-islamic-green-300 text-islamic-green-700 hover:bg-islamic-green-50"
              >
                Clear Filters
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Lesson Player Modal */}
      {selectedLessonData && (
        <LessonPlayer
          isOpen={isLessonPlayerOpen}
          onClose={() => {
            setIsLessonPlayerOpen(false);
            setSelectedLessonData(null);
          }}
          lessonData={selectedLessonData}
        />
      )}
    </div>
  );
}
