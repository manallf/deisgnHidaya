import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Send, Mic, Bot, User, Loader2, Maximize2 } from "lucide-react";

interface ChatMessage {
  id: string;
  type: "user" | "ai";
  content: string;
  timestamp: Date;
}

interface ChatSession {
  sessionId: string;
  userId: string;
}

export default function AIChatAssistant() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [session, setSession] = useState<ChatSession | null>(null);
  const [typingText, setTypingText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Initialize chat session on component mount
  useEffect(() => {
    initializeChatSession();
  }, []);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom();
  }, [messages, typingText]);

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
        localStorage.setItem("chatSessionId", sessionData.sessionId);
      } else {
        // Fallback session for demo
        const fallbackSession = {
          sessionId: generateSessionId(),
          userId,
        };
        setSession(fallbackSession);
        localStorage.setItem("chatSessionId", fallbackSession.sessionId);
      }
    } catch (error) {
      console.error("Failed to initialize chat session:", error);
      // Create fallback session
      const userId = localStorage.getItem("userId") || generateUserId();
      const fallbackSession = {
        sessionId: generateSessionId(),
        userId,
      };
      setSession(fallbackSession);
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
    setIsLoading(true);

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
        // Fallback response for demo
        await typeAIResponse(generateFallbackResponse(userMessage.content));
      }
    } catch (error) {
      console.error("Failed to send message:", error);
      await typeAIResponse(generateFallbackResponse(userMessage.content));
    } finally {
      setIsLoading(false);
    }
  };

  const generateFallbackResponse = (userMessage: string): string => {
    const responses = [
      "Peace be upon you! Thank you for your question about Islam. I'm here to help guide you with Islamic knowledge and principles.",
      "In Islam, we believe that seeking knowledge is a sacred duty. Your question shows a sincere desire to learn, which is commendable.",
      "The Quran and Sunnah provide guidance for all aspects of life. Let me help you understand this from an Islamic perspective.",
      "May Allah guide us all to the straight path. I'll do my best to provide you with authentic Islamic guidance on this matter.",
      "This is an important question in Islamic teachings. Let me share some insights based on Islamic scholarship and tradition.",
    ];

    // Simple keyword-based responses for demo
    const lowerMessage = userMessage.toLowerCase();
    if (lowerMessage.includes("prayer") || lowerMessage.includes("salah")) {
      return "Prayer (Salah) is one of the Five Pillars of Islam and is performed five times daily. It's our direct connection with Allah (SWT). Would you like to know about the prayer times, how to perform prayer, or its spiritual significance?";
    }
    if (lowerMessage.includes("quran") || lowerMessage.includes("qur'an")) {
      return "The Quran is the holy book of Islam, revealed to Prophet Muhammad (PBUH) over 23 years. It contains guidance for all aspects of life. Are you interested in learning about a specific chapter, verses, or how to start reading the Quran?";
    }
    if (lowerMessage.includes("pilgrimage") || lowerMessage.includes("hajj")) {
      return "Hajj is the pilgrimage to Mecca and one of the Five Pillars of Islam. Every able-bodied Muslim who can afford it should perform Hajj at least once in their lifetime. Would you like to know about the rituals, preparation, or spiritual significance of Hajj?";
    }

    return responses[Math.floor(Math.random() * responses.length)];
  };

  const typeAIResponse = async (response: string): Promise<void> => {
    setIsTyping(true);
    setTypingText("");

    // Simulate typing effect
    for (let i = 0; i <= response.length; i++) {
      setTypingText(response.slice(0, i));
      await new Promise((resolve) => setTimeout(resolve, 30));
    }

    // Add complete message to chat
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

  const handleVoiceInput = () => {
    // Placeholder for future voice input implementation
    console.log("Voice input clicked - to be implemented");
  };

  return (
    <div className="w-full bg-gradient-to-br from-islamic-green-50 via-islamic-cream to-islamic-gold-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg
          width="100%"
          height="100%"
          className="fill-current text-islamic-green-600"
        >
          <defs>
            <pattern
              id="chat-pattern"
              x="0"
              y="0"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="30" cy="30" r="3" />
              <path
                d="M15 15 L45 45 M45 15 L15 45"
                stroke="currentColor"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#chat-pattern)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto p-6">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-4 mb-4">
            <h2 className="text-3xl font-bold text-islamic-green-800">
              AI Chat Assistant
            </h2>
            <Button
              onClick={() => navigate("/immersive-chat")}
              variant="outline"
              size="sm"
              className="border-islamic-green-300 text-islamic-green-700 hover:bg-islamic-green-50"
            >
              <Maximize2 className="w-4 h-4 mr-2" />
              Full Screen
            </Button>
          </div>
          <p className="text-islamic-green-600 text-lg">Ask about Islam</p>
        </div>

        {/* AI Voice Sphere */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div
              className={`w-32 h-32 rounded-full bg-gradient-to-br from-islamic-green-400 to-islamic-green-600 shadow-xl flex items-center justify-center transition-all duration-500 ${
                isTyping || isLoading
                  ? "animate-pulse scale-110 shadow-2xl"
                  : "scale-100"
              }`}
              style={{
                boxShadow: isTyping
                  ? "0 0 40px rgba(45, 134, 98, 0.6), 0 0 80px rgba(45, 134, 98, 0.3)"
                  : "0 10px 30px rgba(0, 0, 0, 0.2)",
              }}
            >
              <Bot className="w-12 h-12 text-white" />
            </div>

            {/* Pulsating rings when AI is active */}
            {(isTyping || isLoading) && (
              <>
                <div className="absolute inset-0 w-32 h-32 rounded-full border-2 border-islamic-green-400 animate-ping opacity-50"></div>
                <div className="absolute inset-[-8px] w-40 h-40 rounded-full border border-islamic-green-300 animate-ping opacity-30 animation-delay-150"></div>
                <div className="absolute inset-[-16px] w-48 h-48 rounded-full border border-islamic-green-200 animate-ping opacity-20 animation-delay-300"></div>
              </>
            )}
          </div>
        </div>

        {/* Chat Container */}
        <Card className="bg-islamic-white/80 backdrop-blur-sm border-islamic-green-200 shadow-xl mb-6">
          <CardContent className="p-0">
            <div
              ref={chatContainerRef}
              className="h-96 overflow-y-auto p-6 space-y-4"
            >
              {messages.length === 0 && !isTyping && (
                <div className="text-center py-12">
                  <div className="mb-4">
                    <div className="w-16 h-16 mx-auto bg-islamic-green-100 rounded-full flex items-center justify-center mb-4">
                      <Bot className="w-8 h-8 text-islamic-green-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-islamic-green-800 mb-2">
                      Welcome to AI Islamic Assistant
                    </h3>
                    <p className="text-islamic-green-600 max-w-md mx-auto">
                      Ask me anything about Islam, Islamic teachings, prayers,
                      Quran, Hadith, or Islamic way of life. I'm here to help
                      guide you.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg mx-auto">
                    {[
                      "How do I perform Wudu?",
                      "Tell me about the Five Pillars",
                      "When are prayer times?",
                      "What is Ramadan?",
                    ].map((suggestion, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        onClick={() => setInputValue(suggestion)}
                        className="text-islamic-green-700 border-islamic-green-300 hover:bg-islamic-green-50"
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
                  } animate-slide-in-${message.type === "user" ? "right" : "left"}`}
                  style={{
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl shadow-lg ${
                      message.type === "user"
                        ? "bg-islamic-green-500 text-white rounded-br-sm"
                        : "bg-islamic-white text-islamic-green-800 border border-islamic-green-200 rounded-bl-sm"
                    }`}
                  >
                    <div className="flex items-start gap-2 mb-1">
                      {message.type === "ai" && (
                        <div className="w-5 h-5 bg-islamic-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Bot className="w-3 h-3 text-islamic-green-600" />
                        </div>
                      )}
                      {message.type === "user" && (
                        <div className="w-5 h-5 bg-islamic-green-300 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <User className="w-3 h-3 text-islamic-green-700" />
                        </div>
                      )}
                      <div className="flex-1">
                        <p className="text-sm leading-relaxed whitespace-pre-wrap">
                          {message.content}
                        </p>
                        <p
                          className={`text-xs mt-1 ${
                            message.type === "user"
                              ? "text-islamic-green-100"
                              : "text-islamic-green-500"
                          }`}
                        >
                          {message.timestamp.toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex justify-start animate-slide-in-left">
                  <div className="max-w-xs lg:max-w-md px-4 py-3 bg-islamic-white text-islamic-green-800 border border-islamic-green-200 rounded-2xl rounded-bl-sm shadow-lg">
                    <div className="flex items-start gap-2 mb-1">
                      <div className="w-5 h-5 bg-islamic-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Bot className="w-3 h-3 text-islamic-green-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm leading-relaxed whitespace-pre-wrap">
                          {typingText}
                          <span className="animate-pulse">|</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Loading indicator */}
              {isLoading && !isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-2 px-4 py-3 bg-islamic-white border border-islamic-green-200 rounded-2xl rounded-bl-sm shadow-lg">
                    <div className="w-5 h-5 bg-islamic-green-100 rounded-full flex items-center justify-center">
                      <Bot className="w-3 h-3 text-islamic-green-600" />
                    </div>
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-islamic-green-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-islamic-green-400 rounded-full animate-bounce animation-delay-100"></div>
                      <div className="w-2 h-2 bg-islamic-green-400 rounded-full animate-bounce animation-delay-200"></div>
                    </div>
                    <span className="text-sm text-islamic-green-600">
                      AI is thinking...
                    </span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </CardContent>
        </Card>

        {/* Input Area */}
        <Card className="bg-islamic-white/90 backdrop-blur-sm border-islamic-green-200 shadow-xl">
          <CardContent className="p-4">
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about Islam..."
                  className="pr-12 h-12 border-islamic-green-200 focus:ring-islamic-green-500 focus:border-islamic-green-500 text-base"
                  disabled={isLoading}
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleVoiceInput}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 text-islamic-green-500 hover:text-islamic-green-600 hover:bg-islamic-green-50"
                  disabled={isLoading}
                >
                  <Mic className="w-4 h-4" />
                </Button>
              </div>
              <Button
                onClick={sendMessage}
                disabled={!inputValue.trim() || isLoading}
                className="h-12 px-6 bg-gradient-to-r from-islamic-green-500 to-islamic-green-600 hover:from-islamic-green-600 hover:to-islamic-green-700 text-white disabled:opacity-50"
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
