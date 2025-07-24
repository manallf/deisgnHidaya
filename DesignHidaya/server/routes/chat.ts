import { RequestHandler } from "express";

interface ChatSession {
  sessionId: string;
  userId: string;
  createdAt: Date;
  messages: Array<{
    id: string;
    type: "user" | "ai";
    content: string;
    timestamp: Date;
  }>;
}

// In-memory storage for demo purposes
// In production, use a proper database
const chatSessions = new Map<string, ChatSession>();

const generateSessionId = (): string => {
  return (
    "session_" + Math.random().toString(36).substr(2, 9) + "_" + Date.now()
  );
};

const generateMessageId = (): string => {
  return "msg_" + Math.random().toString(36).substr(2, 9);
};

// Simulate AI response with Islamic knowledge
const generateAIResponse = (userMessage: string): string => {
  const lowerMessage = userMessage.toLowerCase();

  // Islamic greetings
  if (lowerMessage.includes("salam") || lowerMessage.includes("peace")) {
    return "Wa alaykumu as-salaam wa rahmatullahi wa barakatuh! Peace be upon you too. How may I assist you with your Islamic questions today?";
  }

  // Prayer related questions
  if (
    lowerMessage.includes("prayer") ||
    lowerMessage.includes("salah") ||
    lowerMessage.includes("namaz")
  ) {
    return "Prayer (Salah) is one of the Five Pillars of Islam and our direct connection with Allah (SWT). Muslims pray five times daily: Fajr (dawn), Dhuhr (midday), Asr (afternoon), Maghrib (sunset), and Isha (night). Each prayer has specific times and consists of units called Rak'ahs. Would you like to know more about prayer times, how to perform Wudu (ablution), or the prayer procedure?";
  }

  // Wudu questions
  if (
    lowerMessage.includes("wudu") ||
    lowerMessage.includes("ablution") ||
    lowerMessage.includes("purification")
  ) {
    return "Wudu (ablution) is the ritual purification required before prayer. The steps are:\n1. Make intention (Niyyah)\n2. Say 'Bismillah'\n3. Wash hands 3 times\n4. Rinse mouth 3 times\n5. Rinse nose 3 times\n6. Wash face 3 times\n7. Wash arms up to elbows 3 times (right then left)\n8. Wipe head once\n9. Wipe ears\n10. Wash feet up to ankles 3 times (right then left)\n\nThis purification is both physical and spiritual preparation for standing before Allah.";
  }

  // Quran questions
  if (
    lowerMessage.includes("quran") ||
    lowerMessage.includes("qur'an") ||
    lowerMessage.includes("holy book")
  ) {
    return "The Quran is the holy book of Islam, revealed to Prophet Muhammad (PBUH) through the Angel Jibreel (Gabriel) over 23 years. It contains 114 chapters (Surahs) and over 6,000 verses (Ayahs). The Quran is considered the final revelation from Allah, preserved in its original Arabic form. It provides guidance for all aspects of life including worship, morality, personal conduct, and social justice. Would you like to know about a specific chapter or how to start reading the Quran?";
  }

  // Five Pillars
  if (
    lowerMessage.includes("five pillars") ||
    lowerMessage.includes("pillars of islam")
  ) {
    return "The Five Pillars of Islam are the foundation of a Muslim's faith and practice:\n\n1. **Shahada** - Declaration of faith: 'There is no god but Allah, and Muhammad is His messenger'\n2. **Salah** - Five daily prayers\n3. **Zakat** - Giving charity to those in need (2.5% of wealth annually)\n4. **Sawm** - Fasting during the month of Ramadan\n5. **Hajj** - Pilgrimage to Mecca for those who are able\n\nThese pillars represent the core obligations that guide a Muslim's spiritual and practical life.";
  }

  // Ramadan questions
  if (
    lowerMessage.includes("ramadan") ||
    lowerMessage.includes("fasting") ||
    lowerMessage.includes("sawm")
  ) {
    return "Ramadan is the ninth month of the Islamic lunar calendar and a time of spiritual reflection, self-discipline, and increased devotion. Muslims fast from dawn (Fajr) to sunset (Maghrib), abstaining from food, drink, and intimate relations. Fasting teaches empathy for the less fortunate, self-control, and spiritual purification. The month concludes with Eid al-Fitr, a joyous celebration. Those who are ill, traveling, pregnant, or have other valid reasons are exempt and can make up the fasts later.";
  }

  // Hajj questions
  if (
    lowerMessage.includes("hajj") ||
    lowerMessage.includes("pilgrimage") ||
    lowerMessage.includes("mecca")
  ) {
    return "Hajj is the annual pilgrimage to Mecca and one of the Five Pillars of Islam. Every able-bodied Muslim who can afford it should perform Hajj at least once in their lifetime. It takes place during the Islamic month of Dhul-Hijjah and involves specific rituals including:\n- Ihram (sacred state of purity)\n- Tawaf (circling the Kaaba)\n- Sa'i (walking between Safa and Marwah)\n- Standing at Arafat\n- Symbolic stoning of the devil\n\nHajj represents unity, equality, and submission to Allah, bringing together Muslims from all backgrounds.";
  }

  // Prophet Muhammad questions
  if (
    lowerMessage.includes("prophet") ||
    lowerMessage.includes("muhammad") ||
    lowerMessage.includes("messenger")
  ) {
    return "Prophet Muhammad (Peace Be Upon Him) was the final messenger of Allah, born in Mecca around 570 CE. He received the first revelation at age 40 and spent 23 years spreading the message of Islam. Known for his honesty, compassion, and justice even before his prophethood, he was called 'Al-Amin' (the trustworthy). His teachings and example (Sunnah) complement the Quran and guide Muslims in all aspects of life. He emphasized kindness, social justice, and the importance of seeking knowledge.";
  }

  // General Islamic knowledge
  if (lowerMessage.includes("islam") || lowerMessage.includes("muslim")) {
    return "Islam is a monotheistic faith that teaches submission to Allah (God). The word 'Islam' means 'peace' and 'submission' in Arabic. Muslims believe in one God (Allah), angels, prophets, holy books, the Day of Judgment, and divine predestination. Islam emphasizes justice, compassion, knowledge, and care for others. It provides guidance for both this life and the hereafter, promoting a balanced approach to spiritual and worldly matters.";
  }

  // Zakat questions
  if (
    lowerMessage.includes("zakat") ||
    lowerMessage.includes("charity") ||
    lowerMessage.includes("donation")
  ) {
    return "Zakat is one of the Five Pillars of Islam and refers to obligatory charity. Muslims who meet certain wealth criteria must give 2.5% of their savings annually to those in need. Zakat purifies wealth and helps reduce inequality in society. It's given to eight categories of recipients mentioned in the Quran, including the poor, needy, and those in debt. Beyond Zakat, voluntary charity (Sadaqah) is also highly encouraged in Islam.";
  }

  // Ethics and conduct
  if (
    lowerMessage.includes("ethics") ||
    lowerMessage.includes("behavior") ||
    lowerMessage.includes("conduct")
  ) {
    return "Islamic ethics emphasize excellent character (Akhlaq). The Prophet Muhammad (PBUH) said he was sent to perfect good character. Key principles include:\n- Honesty and truthfulness\n- Justice and fairness\n- Compassion and mercy\n- Humility and modesty\n- Patience and gratitude\n- Respect for parents and elders\n- Kindness to neighbors and all creation\n\nIslam teaches that good character is a means of drawing closer to Allah and creating harmony in society.";
  }

  // Default responses for general questions
  const generalResponses = [
    "Thank you for your question about Islam. I'm here to help you understand Islamic teachings based on the Quran and Sunnah. Could you please be more specific about what aspect of Islam you'd like to learn about?",
    "Peace be upon you! I'd be happy to help you learn about Islam. Whether you're asking about worship, beliefs, history, or daily practice, I'm here to provide authentic guidance based on Islamic sources.",
    "This is a wonderful opportunity to learn about Islam. Islamic teachings emphasize seeking knowledge as a sacred duty. What specific aspect of Islamic faith, practice, or teachings would you like to explore?",
    "May Allah guide us all to beneficial knowledge. I'm here to help answer your questions about Islam using authentic sources from the Quran and Hadith. Please feel free to ask about any aspect of Islamic faith or practice.",
  ];

  return generalResponses[Math.floor(Math.random() * generalResponses.length)];
};

export const handleChatStart: RequestHandler = (req, res) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ error: "User ID is required" });
    }

    // Check if user already has an active session
    let existingSession: ChatSession | undefined;
    for (const [sessionId, session] of chatSessions.entries()) {
      if (session.userId === userId) {
        existingSession = session;
        break;
      }
    }

    if (existingSession) {
      return res.json({
        sessionId: existingSession.sessionId,
        userId: existingSession.userId,
        message: "Session resumed",
      });
    }

    // Create new session
    const sessionId = generateSessionId();
    const newSession: ChatSession = {
      sessionId,
      userId,
      createdAt: new Date(),
      messages: [],
    };

    chatSessions.set(sessionId, newSession);

    res.json({
      sessionId,
      userId,
      message: "New chat session created",
    });
  } catch (error) {
    console.error("Error starting chat session:", error);
    res.status(500).json({ error: "Failed to start chat session" });
  }
};

export const handleChatSend: RequestHandler = async (req, res) => {
  try {
    const { userId, sessionId, message } = req.body;

    if (!userId || !sessionId || !message) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const session = chatSessions.get(sessionId);
    if (!session || session.userId !== userId) {
      return res.status(404).json({ error: "Session not found" });
    }

    // Add user message to session
    const userMessage = {
      id: generateMessageId(),
      type: "user" as const,
      content: message.trim(),
      timestamp: new Date(),
    };

    session.messages.push(userMessage);

    // Generate AI response
    const aiResponse = generateAIResponse(message);

    // Add AI response to session
    const aiMessage = {
      id: generateMessageId(),
      type: "ai" as const,
      content: aiResponse,
      timestamp: new Date(),
    };

    session.messages.push(aiMessage);

    // Simulate thinking delay for better UX
    await new Promise((resolve) =>
      setTimeout(resolve, 1000 + Math.random() * 2000),
    );

    res.json({
      reply: aiResponse,
      messageId: aiMessage.id,
      timestamp: aiMessage.timestamp,
    });
  } catch (error) {
    console.error("Error processing chat message:", error);
    res.status(500).json({ error: "Failed to process message" });
  }
};

export const handleChatHistory: RequestHandler = (req, res) => {
  try {
    const { sessionId } = req.params;
    const { userId } = req.query;

    const session = chatSessions.get(sessionId);
    if (!session || session.userId !== userId) {
      return res.status(404).json({ error: "Session not found" });
    }

    res.json({
      sessionId: session.sessionId,
      messages: session.messages,
    });
  } catch (error) {
    console.error("Error retrieving chat history:", error);
    res.status(500).json({ error: "Failed to retrieve chat history" });
  }
};
