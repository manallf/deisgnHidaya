import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Send,
  Mic,
  X,
  Settings,
  VolumeX,
  Volume2,
  Moon,
  Sun,
} from "lucide-react";

interface ChatMessage {
  id: string;
  type: "user" | "ai";
  content: string;
  timestamp: Date;
}

interface ImmersiveAIChatProps {
  onClose?: () => void;
}

export default function ImmersiveAIChat({ onClose }: ImmersiveAIChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isResponding, setIsResponding] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [typingText, setTypingText] = useState("");
  const [session, setSession] = useState<any>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [showSettings, setShowSettings] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Animation state
  const [waveAmplitude, setWaveAmplitude] = useState(0.3);
  const [waveFrequency, setWaveFrequency] = useState(1);

  useEffect(() => {
    initializeChatSession();

    // Initialize ambient audio
    if (audioRef.current) {
      audioRef.current.volume = 0.1;
      audioRef.current.loop = true;
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, typingText]);

  // Animate waveform based on state
  useEffect(() => {
    if (isResponding) {
      setWaveAmplitude(0.8);
      setWaveFrequency(2);
    } else if (isTyping) {
      setWaveAmplitude(0.6);
      setWaveFrequency(1.5);
    } else {
      setWaveAmplitude(0.3);
      setWaveFrequency(1);
    }
  }, [isResponding, isTyping]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const initializeChatSession = async () => {
    try {
      const userId = localStorage.getItem("userId") || generateUserId();
      localStorage.setItem("userId", userId);

      const response = await fetch("/api/chat/start", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userId }),
      });

      if (response.ok) {
        const sessionData = await response.json();
        setSession(sessionData);
      } else {
        const fallbackSession = {
          sessionId: generateSessionId(),
          userId,
        };
        setSession(fallbackSession);
      }
    } catch (error) {
      console.error("Failed to initialize chat session:", error);
      const userId = localStorage.getItem("userId") || generateUserId();
      setSession({
        sessionId: generateSessionId(),
        userId,
      });
    }
  };

  const generateUserId = () => {
    return "user_" + Math.random().toString(36).substr(2, 9);
  };

  const generateSessionId = () => {
    return "session_" + Math.random().toString(36).substr(2, 9);
  };

  const generateMessageId = () => {
    return "msg_" + Math.random().toString(36).substr(2, 9);
  };

  const sendMessage = async () => {
    if (!inputValue.trim() || !session) return;

    const userMessage: ChatMessage = {
      id: generateMessageId(),
      type: "user",
      content: inputValue.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsResponding(true);

    try {
      const response = await fetch("/api/chat/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: session.userId,
          sessionId: session.sessionId,
          message: userMessage.content,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        await typeAIResponse(data.reply);
      } else {
        await typeAIResponse(generateFallbackResponse(userMessage.content));
      }
    } catch (error) {
      console.error("Failed to send message:", error);
      await typeAIResponse(generateFallbackResponse(userMessage.content));
    } finally {
      setIsResponding(false);
    }
  };

  const generateFallbackResponse = (userMessage: string): string => {
    const responses = [
      "Peace be upon you! Thank you for your question about Islam. I'm here to help guide you with Islamic knowledge and principles.",
      "In Islam, we believe that seeking knowledge is a sacred duty. Your question shows a sincere desire to learn, which is commendable.",
      "The Quran and Sunnah provide guidance for all aspects of life. Let me help you understand this from an Islamic perspective.",
    ];

    const lowerMessage = userMessage.toLowerCase();
    if (lowerMessage.includes("prayer") || lowerMessage.includes("salah")) {
      return "Prayer (Salah) is one of the Five Pillars of Islam and is performed five times daily. It's our direct connection with Allah (SWT). Would you like to know about the prayer times, how to perform prayer, or its spiritual significance?";
    }

    return responses[Math.floor(Math.random() * responses.length)];
  };

  const typeAIResponse = async (response: string): Promise<void> => {
    setIsTyping(true);
    setTypingText("");

    for (let i = 0; i <= response.length; i++) {
      setTypingText(response.slice(0, i));
      await new Promise((resolve) => setTimeout(resolve, 30));
    }

    const aiMessage: ChatMessage = {
      id: generateMessageId(),
      type: "ai",
      content: response,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, aiMessage]);
    setIsTyping(false);
    setTypingText("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const toggleAmbientAudio = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.play().catch(console.error);
      } else {
        audioRef.current.pause();
      }
      setIsMuted(!isMuted);
    }
  };

  // Animated waveform component
  const AnimatedWaveform = () => {
    return (
      <div className="w-full h-32 flex items-center justify-center overflow-hidden">
        <svg
          width="100%"
          height="128"
          viewBox="0 0 800 128"
          className="w-full max-w-4xl"
        >
          {/* Background gradient */}
          <defs>
            <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop
                offset="0%"
                stopColor={isDarkMode ? "#166534" : "#2d8662"}
                stopOpacity={0.2}
              />
              <stop
                offset="50%"
                stopColor={isDarkMode ? "#15803d" : "#10b981"}
                stopOpacity={0.8}
              />
              <stop
                offset="100%"
                stopColor={isDarkMode ? "#166534" : "#2d8662"}
                stopOpacity={0.2}
              />
            </linearGradient>

            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Main waveform */}
          <path
            d={generateWavePath(800, 64, waveAmplitude, waveFrequency)}
            fill="none"
            stroke="url(#waveGradient)"
            strokeWidth="3"
            filter="url(#glow)"
            className="transition-all duration-1000 ease-out"
          />

          {/* Secondary wave for depth */}
          <path
            d={generateWavePath(
              800,
              64,
              waveAmplitude * 0.6,
              waveFrequency * 1.3,
              Math.PI / 3,
            )}
            fill="none"
            stroke={isDarkMode ? "#10b981" : "#6ee7b7"}
            strokeWidth="2"
            opacity="0.6"
            className="transition-all duration-1000 ease-out"
          />

          {/* Tertiary wave */}
          <path
            d={generateWavePath(
              800,
              64,
              waveAmplitude * 0.3,
              waveFrequency * 0.8,
              Math.PI / 6,
            )}
            fill="none"
            stroke={isDarkMode ? "#34d399" : "#a7f3d0"}
            strokeWidth="1"
            opacity="0.4"
            className="transition-all duration-1000 ease-out"
          />

          {/* Pulsing dots when active */}
          {isResponding && (
            <>
              <circle
                cx="200"
                cy="64"
                r="4"
                fill={isDarkMode ? "#10b981" : "#2d8662"}
                opacity="0.8"
                className="animate-pulse"
              />
              <circle
                cx="400"
                cy="64"
                r="4"
                fill={isDarkMode ? "#10b981" : "#2d8662"}
                opacity="0.8"
                className="animate-pulse"
                style={{ animationDelay: "0.5s" }}
              />
              <circle
                cx="600"
                cy="64"
                r="4"
                fill={isDarkMode ? "#10b981" : "#2d8662"}
                opacity="0.8"
                className="animate-pulse"
                style={{ animationDelay: "1s" }}
              />
            </>
          )}
        </svg>
      </div>
    );
  };

  const generateWavePath = (
    width: number,
    centerY: number,
    amplitude: number,
    frequency: number,
    phase: number = 0,
  ): string => {
    const points: string[] = [];
    const resolution = 2;
    const timeOffset = Date.now() * 0.001 * frequency;

    for (let x = 0; x <= width; x += resolution) {
      const normalizedX = (x / width) * 4 * Math.PI * frequency;
      const y =
        centerY +
        Math.sin(normalizedX + timeOffset + phase) * amplitude * 20 +
        Math.sin(normalizedX * 2 + timeOffset * 1.5 + phase) * amplitude * 10 +
        Math.sin(normalizedX * 0.5 + timeOffset * 0.8 + phase) * amplitude * 15;

      if (x === 0) {
        points.push(`M ${x} ${y}`);
      } else {
        points.push(`L ${x} ${y}`);
      }
    }

    return points.join(" ");
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col transition-all duration-500 ${
        isDarkMode
          ? "bg-gradient-to-br from-gray-900 via-green-900 to-gray-800"
          : "bg-gradient-to-br from-islamic-green-50 via-islamic-cream to-islamic-gold-50"
      }`}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg
          width="100%"
          height="100%"
          className="fill-current text-islamic-green-600"
        >
          <defs>
            <pattern
              id="immersive-pattern"
              x="0"
              y="0"
              width="100"
              height="100"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="50" cy="50" r="2" />
              <path
                d="M25 25 L75 75 M75 25 L25 75 M50 0 L50 100 M0 50 L100 50"
                stroke="currentColor"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#immersive-pattern)" />
        </svg>
      </div>

      {/* Ambient Audio */}
      <audio ref={audioRef} preload="auto" muted={isMuted}>
        <source src="data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmYeAzuD0fPTgjMGHm/A7+OZURE..."></source>
      </audio>

      {/* Header Controls */}
      <div className="absolute top-0 left-0 right-0 z-10 flex justify-between items-center p-6">
        <div className="flex items-center gap-4">
          <h1
            className={`text-3xl font-bold ${
              isDarkMode ? "text-white" : "text-islamic-green-800"
            }`}
          >
            Ask About Islam
          </h1>
          <span
            className={`text-sm px-3 py-1 rounded-full ${
              isDarkMode
                ? "bg-green-800 text-green-100"
                : "bg-islamic-green-100 text-islamic-green-700"
            }`}
          >
            AI Islamic Guide
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleAmbientAudio}
            className={`${
              isDarkMode
                ? "text-white hover:bg-white/10"
                : "text-islamic-green-700 hover:bg-islamic-green-100"
            }`}
          >
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`${
              isDarkMode
                ? "text-white hover:bg-white/10"
                : "text-islamic-green-700 hover:bg-islamic-green-100"
            }`}
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowSettings(!showSettings)}
            className={`${
              isDarkMode
                ? "text-white hover:bg-white/10"
                : "text-islamic-green-700 hover:bg-islamic-green-100"
            }`}
          >
            <Settings size={20} />
          </Button>

          {onClose && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className={`${
                isDarkMode
                  ? "text-white hover:bg-white/10"
                  : "text-islamic-green-700 hover:bg-islamic-green-100"
              }`}
            >
              <X size={20} />
            </Button>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Animated Waveform - Top Section */}
        <div className="flex-1 flex items-center justify-center relative">
          <div className="w-full max-w-6xl mx-auto px-6">
            <AnimatedWaveform />

            {/* Status Text */}
            <div className="text-center mt-8">
              {isResponding && (
                <p
                  className={`text-lg font-medium animate-pulse ${
                    isDarkMode ? "text-green-300" : "text-islamic-green-600"
                  }`}
                >
                  AI is responding...
                </p>
              )}
              {isTyping && !isResponding && (
                <p
                  className={`text-lg font-medium ${
                    isDarkMode ? "text-green-300" : "text-islamic-green-600"
                  }`}
                >
                  Typing response...
                </p>
              )}
              {!isResponding && !isTyping && messages.length === 0 && (
                <div className="space-y-4">
                  <p
                    className={`text-xl font-medium ${
                      isDarkMode ? "text-white" : "text-islamic-green-800"
                    }`}
                  >
                    Welcome to the immersive Islamic AI experience
                  </p>
                  <p
                    className={`text-lg ${
                      isDarkMode ? "text-gray-300" : "text-islamic-green-600"
                    }`}
                  >
                    Ask me anything about Islam, and I'll guide you with wisdom
                    from the Quran and Sunnah
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Chat Interface - Bottom Section */}
        <div className="h-96 flex flex-col">
          {/* Messages Container */}
          <div
            className={`flex-1 overflow-y-auto px-6 py-4 ${
              isDarkMode ? "bg-black/20" : "bg-white/20"
            } backdrop-blur-md`}
          >
            <div className="max-w-4xl mx-auto space-y-4">
              {messages.length === 0 && !isTyping && (
                <div className="text-center py-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl mx-auto">
                    {[
                      "How do I perform Wudu?",
                      "Tell me about the Five Pillars",
                      "When are the prayer times?",
                      "What is the significance of Ramadan?",
                    ].map((suggestion, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        onClick={() => setInputValue(suggestion)}
                        className={`text-left p-4 h-auto ${
                          isDarkMode
                            ? "border-green-600 text-green-100 hover:bg-green-800/50"
                            : "border-islamic-green-300 text-islamic-green-700 hover:bg-islamic-green-50"
                        }`}
                      >
                        {suggestion}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((message, index) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.type === "user" ? "justify-end" : "justify-start"
                  }`}
                  style={{
                    animation: `slideIn${message.type === "user" ? "Right" : "Left"} 0.3s ease-out`,
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  <div
                    className={`max-w-xs md:max-w-2xl px-6 py-4 rounded-3xl shadow-lg backdrop-blur-sm ${
                      message.type === "user"
                        ? isDarkMode
                          ? "bg-green-600/80 text-white rounded-br-lg"
                          : "bg-islamic-green-500/90 text-white rounded-br-lg"
                        : isDarkMode
                          ? "bg-gray-800/80 text-gray-100 border border-green-600/30 rounded-bl-lg"
                          : "bg-white/80 text-islamic-green-800 border border-islamic-green-200 rounded-bl-lg"
                    }`}
                  >
                    <p className="text-base leading-relaxed whitespace-pre-wrap">
                      {message.content}
                    </p>
                    <p className={`text-sm mt-2 opacity-70`}>
                      {message.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div
                    className={`max-w-xs md:max-w-2xl px-6 py-4 backdrop-blur-sm ${
                      isDarkMode
                        ? "bg-gray-800/80 text-gray-100 border border-green-600/30"
                        : "bg-white/80 text-islamic-green-800 border border-islamic-green-200"
                    } rounded-3xl rounded-bl-lg shadow-lg`}
                  >
                    <p className="text-base leading-relaxed whitespace-pre-wrap">
                      {typingText}
                      <span className="animate-pulse">|</span>
                    </p>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Input Area */}
          <div
            className={`p-6 ${
              isDarkMode ? "bg-black/30" : "bg-white/30"
            } backdrop-blur-md border-t ${
              isDarkMode ? "border-green-600/30" : "border-islamic-green-200"
            }`}
          >
            <div className="max-w-4xl mx-auto flex gap-4 items-end">
              <div className="flex-1 relative">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask a question about Islam..."
                  className={`h-14 pr-14 text-lg rounded-2xl ${
                    isDarkMode
                      ? "bg-gray-800/50 border-green-600/30 text-white placeholder-gray-400"
                      : "bg-white/50 border-islamic-green-200 text-islamic-green-800"
                  }`}
                  disabled={isResponding}
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => console.log("Voice input")}
                  className={`absolute right-2 top-1/2 transform -translate-y-1/2 ${
                    isDarkMode
                      ? "text-green-400 hover:bg-green-800/50"
                      : "text-islamic-green-500 hover:bg-islamic-green-50"
                  }`}
                  disabled={isResponding}
                >
                  <Mic size={20} />
                </Button>
              </div>
              <Button
                onClick={sendMessage}
                disabled={!inputValue.trim() || isResponding}
                size="lg"
                className={`h-14 px-8 rounded-2xl ${
                  isDarkMode
                    ? "bg-green-600 hover:bg-green-700"
                    : "bg-islamic-green-500 hover:bg-islamic-green-600"
                } text-white disabled:opacity-50`}
              >
                <Send size={20} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
