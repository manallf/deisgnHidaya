import { useState, useRef, useEffect } from "react";
import { ChevronRight, Heart, Bookmark, RotateCcw, Play, Pause, Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";

interface Story {
  id: string;
  type: "image" | "video";
  title: string;
  quote: string;
  content: string;
  mediaUrl: string;
  thumbnailUrl?: string;
  author: string;
  likes: number;
  saves: number;
  isLiked: boolean;
  isSaved: boolean;
}

interface StoryCardProps {
  story: Story;
  isActive: boolean;
  onFlip: (id: string) => void;
  onLike: (id: string) => void;
  onSave: (id: string) => void;
  isFlipped: boolean;
  isFullPage: boolean;
}

const StoryCard = ({ story, isActive, onFlip, onLike, onSave, isFlipped, isFullPage }: StoryCardProps) => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (story.type === "video" && videoRef.current) {
      if (isActive && isVideoPlaying) {
        videoRef.current.play();
      } else {
        videoRef.current.pause();
      }
    }
  }, [isActive, isVideoPlaying, story.type]);

  const toggleVideo = () => {
    setIsVideoPlaying(!isVideoPlaying);
  };

  return (
    <div
      className={`relative mx-4 transition-all duration-700 ease-out ${
        isFullPage
          ? "fixed inset-0 z-50 w-screen h-screen mx-0"
          : "w-[85vw] sm:w-[400px]"
      }`}
      style={{
        perspective: "1000px",
        height: isFullPage ? "100vh" : "calc(100vh - 180px)",
        minHeight: isFullPage ? "100vh" : "600px"
      }}
    >
      <div
        className="relative w-full h-full transition-transform duration-700"
        style={{
          transformStyle: "preserve-3d",
          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)"
        }}
        onClick={() => !isFlipped && onFlip(story.id)}
      >
        {/* Front Side */}
        <div
          className="absolute inset-0 w-full h-full"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="relative w-full h-full rounded-3xl overflow-hidden bg-gray-900 shadow-2xl">
            {/* Background Media */}
            <div className="absolute inset-0">
              {story.type === "image" ? (
                <img
                  src={story.mediaUrl}
                  alt={story.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <video
                  src={story.mediaUrl}
                  poster={story.thumbnailUrl}
                  className="w-full h-full object-cover"
                  muted
                  loop
                />
              )}
              {/* Dark overlay for readability */}
              <div className="absolute inset-0 bg-black/40" />
              {/* Glassmorphic overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
            </div>

            {/* Quote Content */}
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <div className="text-center">
                <div className="backdrop-blur-md bg-white/10 rounded-2xl p-6 border border-white/20">
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4 leading-tight">
                    {story.title}
                  </h3>
                  <p className="text-lg sm:text-xl text-islamic-cream leading-relaxed arabic-text">
                    "{story.quote}"
                  </p>
                  <p className="text-sm text-islamic-green-200 mt-4 font-medium">
                    — {story.author}
                  </p>
                </div>
              </div>
            </div>

            {/* See More Indicator */}
            <div className="absolute bottom-6 right-6">
              <div className="flex items-center gap-2 backdrop-blur-md bg-white/20 rounded-full px-4 py-2 border border-white/30">
                <span className="text-white text-sm font-medium">See More</span>
                <ChevronRight className="w-4 h-4 text-white" />
              </div>
            </div>

            {/* Story Type Indicator */}
            {story.type === "video" && (
              <div className="absolute top-6 right-6">
                <div className="backdrop-blur-md bg-white/20 rounded-full p-2 border border-white/30">
                  <Play className="w-4 h-4 text-white" />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Back Side (Flipped) */}
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)"
          }}
        >
          <div className="relative w-full h-full rounded-3xl overflow-hidden bg-islamic-green-900 shadow-2xl">
            {/* Header with media */}
            <div className="relative h-64">
              {story.type === "image" ? (
                <img
                  src={story.mediaUrl}
                  alt={story.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="relative w-full h-full">
                  <video
                    ref={videoRef}
                    src={story.mediaUrl}
                    poster={story.thumbnailUrl}
                    className="w-full h-full object-cover"
                    muted
                    loop
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleVideo();
                    }}
                    className="absolute inset-0 flex items-center justify-center bg-black/20 transition-opacity hover:bg-black/40"
                  >
                    <div className="backdrop-blur-md bg-white/20 rounded-full p-4 border border-white/30">
                      {isVideoPlaying ? (
                        <Pause className="w-6 h-6 text-white" />
                      ) : (
                        <Play className="w-6 h-6 text-white" />
                      )}
                    </div>
                  </button>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-islamic-green-900 via-transparent to-transparent" />
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-6 bg-islamic-green-900">
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-islamic-white mb-2">
                    {story.title}
                  </h3>
                  <p className="text-islamic-green-200 text-sm mb-4">
                    by {story.author}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="backdrop-blur-md bg-white/10 rounded-xl p-4 border border-white/20">
                    <p className="text-islamic-cream italic text-lg leading-relaxed arabic-text">
                      "{story.quote}"
                    </p>
                  </div>

                  <div className="text-islamic-green-100 leading-relaxed">
                    <p className="whitespace-pre-line">{story.content}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Engagement Actions */}
            <div className="border-t border-islamic-green-700 bg-islamic-green-800/80 backdrop-blur-md p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onLike(story.id);
                    }}
                    className={`flex items-center gap-2 transition-colors ${
                      story.isLiked 
                        ? "text-red-400" 
                        : "text-islamic-green-200 hover:text-red-400"
                    }`}
                  >
                    <Heart 
                      className={`w-5 h-5 ${story.isLiked ? "fill-current" : ""}`} 
                    />
                    <span className="text-sm font-medium">{story.likes}</span>
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSave(story.id);
                    }}
                    className={`flex items-center gap-2 transition-colors ${
                      story.isSaved 
                        ? "text-islamic-gold-400" 
                        : "text-islamic-green-200 hover:text-islamic-gold-400"
                    }`}
                  >
                    <Bookmark 
                      className={`w-5 h-5 ${story.isSaved ? "fill-current" : ""}`} 
                    />
                    <span className="text-sm font-medium">{story.saves}</span>
                  </button>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onFlip(story.id);
                  }}
                  className="flex items-center gap-2 text-islamic-green-200 hover:text-islamic-white transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span className="text-sm">Back</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Stories() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flippedCards, setFlippedCards] = useState<Set<string>>(new Set());
  const [fullPageStory, setFullPageStory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Enhanced mock data with diverse Islamic stories
  const [stories, setStories] = useState<Story[]>([
    {
      id: "1",
      type: "image",
      title: "The Light of Faith",
      quote: "اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ",
      content: "This profound verse from Surah An-Nur speaks to the divine illumination that guides believers through life's journey. The metaphor of light represents knowledge, guidance, and spiritual clarity that comes from connecting with the Divine.\n\nWhen we reflect on this verse, we understand that true enlightenment comes not from worldly pursuits alone, but from aligning our hearts and minds with divine wisdom. This light penetrates the darkness of confusion, doubt, and despair, offering hope and direction to all who seek it.\n\nIn our daily lives, we can cultivate this light through prayer, reflection, charity, and acts of kindness. Each good deed adds to the brightness of this inner light, illuminating not only our own path but also serving as a beacon for others who may be struggling in darkness.\n\nThe verse continues to describe this light as being 'upon light' - indicating the layers of divine guidance available to those who seek it with sincerity.",
      mediaUrl: "https://images.unsplash.com/photo-1518732714860-b62714ce0c59?w=800&h=1200&fit=crop",
      author: "Quran 24:35",
      likes: 1247,
      saves: 892,
      isLiked: false,
      isSaved: false,
    },
    {
      id: "2",
      type: "image",
      title: "The Story of Prophet Yusuf",
      quote: "وَأُفَوِّضُ أَمْرِي إِلَى اللَّهِ",
      content: "The story of Prophet Yusuf (Joseph) is one of the most complete and beautiful narratives in the Quran. It teaches us about patience through trials, forgiveness, and trusting in Allah's plan even when we cannot see the wisdom behind our circumstances.\n\nFrom being thrown into a well by his brothers to becoming a ruler in Egypt, Yusuf's journey shows us that what appears to be a setback may actually be a setup for something greater. His unwavering faith and moral character throughout his trials make him a perfect example for believers.\n\nKey lessons from his story include:\n- Patience during hardship transforms us\n- Forgiveness liberates the heart\n- Divine wisdom often works in mysterious ways\n- Maintaining moral integrity regardless of circumstances\n- The power of interpreting dreams and trusting divine guidance\n\nYusuf's reunion with his family and his forgiveness of his brothers demonstrate the beauty of mercy and the completion of Allah's plan.",
      mediaUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=1200&fit=crop",
      author: "Quran 12 (Surah Yusuf)",
      likes: 3421,
      saves: 2156,
      isLiked: true,
      isSaved: false,
    },
    {
      id: "3",
      type: "video",
      title: "The Night Journey",
      quote: "سُبْحَانَ الَّذِي أَسْرَىٰ بِعَبْدِهِ لَيْلًا",
      content: "The Isra and Mi'raj - the Night Journey and Ascension of Prophet Muhammad (peace be upon him) - represents one of the most miraculous events in Islamic history. This journey from Mecca to Jerusalem and then to the heavens demonstrates the transcendent nature of prophetic experience.\n\nDuring this miraculous night, the Prophet traveled to Masjid al-Aqsa in Jerusalem, where he led all the previous prophets in prayer, symbolizing the unity of divine messages throughout history. Then, he ascended through the seven heavens, meeting various prophets and witnessing the magnificent creation of Allah.\n\nThis journey holds profound spiritual significance:\n- It validates the Prophet's mission with a divine miracle\n- Shows the connection between all prophetic traditions\n- Demonstrates the boundless nature of divine power\n- Establishes the importance of Masjid al-Aqsa in Islam\n- Reveals glimpses of the afterlife and divine realm\n\nThe Night Journey reminds us that faith transcends physical limitations and that Allah's power extends beyond our understanding of time and space.",
      mediaUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      thumbnailUrl: "https://images.unsplash.com/photo-1519817914152-22d216bb9170?w=800&h=1200&fit=crop",
      author: "Quran 17:1",
      likes: 2834,
      saves: 1923,
      isLiked: false,
      isSaved: true,
    },
    {
      id: "4",
      type: "image",
      title: "The Cave of Wonders",
      quote: "أَمْ حَسِبْتَ أَنَّ أَصْحَابَ الْكَهْفِ وَالرَّقِيمِ",
      content: "The story of the People of the Cave (Ashab al-Kahf) teaches us about the power of faith, divine protection, and the courage to stand for truth even when facing persecution. These young believers chose to flee to a cave rather than compromise their monotheistic beliefs.\n\nAllah caused them to sleep for over 300 years, protecting them from their oppressive society. When they awoke, they thought only a day had passed, demonstrating how time itself is under divine control. Their story became a sign for future generations about the resurrection and divine power over life and death.\n\nLessons from their story:\n- Sometimes isolation is necessary to preserve faith\n- Allah protects those who remain steadfast\n- Divine timing is perfect, even when we don't understand it\n- Faith requires courage to stand against social pressure\n- Allah can provide protection in the most unexpected ways\n\nTheir dog, mentioned in the Quran, also reminds us of Allah's mercy extending to all creation. The cave became a symbol of divine sanctuary for those who seek refuge in faith.",
      mediaUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=1200&fit=crop",
      author: "Quran 18:9",
      likes: 1567,
      saves: 981,
      isLiked: false,
      isSaved: false,
    },
    {
      id: "5",
      type: "image",
      title: "The Grateful Heart",
      quote: "لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ",
      content: "Gratitude (Shukr) is more than just saying 'thank you' - it's a way of life that transforms our entire perspective. This divine promise shows that gratitude is the key to increasing blessings and finding contentment in all circumstances.\n\nTrue gratitude involves three elements:\n1. Recognition - acknowledging blessings in our mind\n2. Expression - thanking Allah with our tongue\n3. Action - using blessings in ways that please Allah\n\nWhen we practice gratitude consistently, we begin to see blessings everywhere - in challenges that teach us patience, in provisions that sustain us, in relationships that enrich our lives, and in faith that gives meaning to our existence.\n\nThe grateful heart finds peace because it recognizes that everything comes from Allah's infinite mercy. Even during difficulties, gratitude helps us see the hidden wisdom and the potential for growth. This perspective shields us from despair and fills our hearts with hope.\n\nStart each morning by counting five blessings, and end each day reflecting on new mercies received. This practice will revolutionize your relationship with both joy and hardship.",
      mediaUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=1200&fit=crop",
      author: "Quran 14:7",
      likes: 2891,
      saves: 1834,
      isLiked: true,
      isSaved: true,
    },
    {
      id: "6",
      type: "video",
      title: "The Spider's Web",
      quote: "مَثَلُ الَّذِينَ اتَّخَذُوا مِن دُونِ اللَّهِ أَوْلِيَاءَ كَمَثَلِ الْعَنكَبُوتِ",
      content: "The Quran uses the metaphor of a spider's web to describe the fragility of false dependencies and misplaced trust. Though a spider's web appears intricate and purposeful, it's actually the weakest of all homes - easily torn by the slightest breeze.\n\nThis powerful analogy teaches us about placing our ultimate trust and reliance only in Allah. When we depend on wealth, status, people, or material things for our security and happiness, we build houses as fragile as spider webs. These false foundations will inevitably fail us when we need them most.\n\nThe lesson extends beyond material dependencies:\n- Emotional dependencies that make us lose our center\n- Ideological attachments that blind us to truth\n- Social pressures that compromise our values\n- Temporary pleasures that distract from eternal goals\n\nTrue strength comes from building our lives on the unshakeable foundation of faith in Allah. This doesn't mean we don't value relationships or work towards goals, but rather that our ultimate security and peace come from our connection with the Divine.\n\nWhen storms come - and they will - only those whose homes are built on the solid foundation of faith will remain standing.",
      mediaUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      thumbnailUrl: "https://images.unsplash.com/photo-1509146072238-13b88a9c2b3d?w=800&h=1200&fit=crop",
      author: "Quran 29:41",
      likes: 1923,
      saves: 1245,
      isLiked: false,
      isSaved: false,
    }
  ]);

  // Filter stories based on search query
  const filteredStories = stories.filter(story =>
    story.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    story.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    story.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
    story.quote.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const scrollLeft = container.scrollLeft;
    const containerWidth = container.clientWidth;
    const cardWidth = containerWidth * 0.85 + 32; // Card width + margins
    const newIndex = Math.round(scrollLeft / cardWidth);
    setCurrentIndex(Math.max(0, Math.min(newIndex, filteredStories.length - 1)));
  };

  const handleFlip = (id: string) => {
    if (fullPageStory === id) {
      // Closing full page view
      setFullPageStory(null);
      setTimeout(() => {
        setFlippedCards(prev => {
          const newSet = new Set(prev);
          newSet.delete(id);
          return newSet;
        });
      }, 300);
    } else if (flippedCards.has(id)) {
      // Card is flipped, expand to full page
      setFullPageStory(id);
    } else {
      // Initial flip
      setFlippedCards(prev => {
        const newSet = new Set(prev);
        newSet.add(id);
        return newSet;
      });
    }
  };

  const handleLike = (id: string) => {
    setStories(prev => prev.map(story => 
      story.id === id 
        ? { 
            ...story, 
            isLiked: !story.isLiked,
            likes: story.isLiked ? story.likes - 1 : story.likes + 1
          }
        : story
    ));
  };

  const handleSave = (id: string) => {
    setStories(prev => prev.map(story => 
      story.id === id 
        ? { 
            ...story, 
            isSaved: !story.isSaved,
            saves: story.isSaved ? story.saves - 1 : story.saves + 1
          }
        : story
    ));
  };

  return (
    <div className="h-screen bg-gradient-to-br from-gray-900 via-islamic-green-900 to-gray-800 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%" className="fill-current text-islamic-green-600 md:text-islamic-green-500">
          <defs>
            <pattern
              id="story-pattern"
              x="0"
              y="0"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="30" cy="30" r="2" />
              <path
                d="M15 15 L45 45 M45 15 L15 45"
                stroke="currentColor"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#story-pattern)" />
        </svg>
      </div>

      {/* Search Bar */}
      <div className="relative z-10 p-4">
        <div className="max-w-md mx-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-islamic-green-300" />
            <Input
              type="text"
              placeholder="Search stories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-10 bg-white/10 border-white/20 text-islamic-white placeholder:text-islamic-green-300 focus:bg-white/20 focus:border-islamic-green-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-islamic-green-300 hover:text-islamic-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="relative z-10 px-6 pb-4 text-center text-islamic-green-200 text-sm">
        {filteredStories.length > 0
          ? `${filteredStories.length} inspiring stories ${searchQuery ? 'found' : 'available'}`
          : searchQuery
            ? "No stories found. Try a different search term."
            : "Swipe to explore inspiring stories and wisdom"
        }
      </div>

      {/* Stories Container */}
      {filteredStories.length > 0 ? (
        <>
          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto h-[calc(100vh-180px)] items-center px-4"
            onScroll={handleScroll}
            style={{
              scrollSnapType: "x mandatory",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              WebkitOverflowScrolling: "touch"
            }}
          >
            {filteredStories.map((story, index) => (
              <div
                key={story.id}
                className="flex-shrink-0"
                style={{ scrollSnapAlign: "center" }}
              >
                <StoryCard
                  story={story}
                  isActive={index === currentIndex}
                  onFlip={handleFlip}
                  onLike={handleLike}
                  onSave={handleSave}
                  isFlipped={flippedCards.has(story.id)}
                  isFullPage={fullPageStory === story.id}
                />
              </div>
            ))}
          </div>

          {/* Progress Indicator */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2">
            {filteredStories.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentIndex
                    ? "bg-islamic-white"
                    : "bg-islamic-white/30"
                }`}
              />
            ))}
          </div>
        </>
      ) : (
        /* No Stories Found */
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center p-8">
            <Search className="w-16 h-16 text-islamic-green-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-islamic-white mb-2">
              No Stories Found
            </h3>
            <p className="text-islamic-green-200 mb-4">
              Try adjusting your search terms or browse all stories
            </p>
            <button
              onClick={() => setSearchQuery("")}
              className="px-4 py-2 bg-islamic-green-600 text-white rounded-lg hover:bg-islamic-green-700 transition-colors"
            >
              Clear Search
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
