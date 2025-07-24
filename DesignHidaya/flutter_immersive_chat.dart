import 'dart:convert';
import 'dart:math';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';

class ChatMessage {
  final String id;
  final String type; // 'user' or 'ai'
  final String content;
  final DateTime timestamp;

  ChatMessage({
    required this.id,
    required this.type,
    required this.content,
    required this.timestamp,
  });
}

class ImmersiveAIChat extends StatefulWidget {
  final VoidCallback? onClose;

  const ImmersiveAIChat({Key? key, this.onClose}) : super(key: key);

  @override
  State<ImmersiveAIChat> createState() => _ImmersiveAIChatState();
}

class _ImmersiveAIChatState extends State<ImmersiveAIChat>
    with TickerProviderStateMixin {
  final List<ChatMessage> _messages = [];
  final TextEditingController _inputController = TextEditingController();
  final ScrollController _scrollController = ScrollController();
  
  bool _isResponding = false;
  bool _isTyping = false;
  String _typingText = "";
  Map<String, dynamic>? _session;
  bool _isDarkMode = false;
  bool _isMuted = true;
  bool _showSettings = false;

  // Animation properties
  late AnimationController _waveController;
  late AnimationController _pulseController;
  double _waveAmplitude = 0.3;
  double _waveFrequency = 1.0;

  @override
  void initState() {
    super.initState();
    _initializeAnimations();
    _initializeChatSession();
  }

  void _initializeAnimations() {
    _waveController = AnimationController(
      duration: const Duration(milliseconds: 2000),
      vsync: this,
    )..repeat();

    _pulseController = AnimationController(
      duration: const Duration(milliseconds: 1500),
      vsync: this,
    )..repeat(reverse: true);
  }

  @override
  void dispose() {
    _waveController.dispose();
    _pulseController.dispose();
    _inputController.dispose();
    _scrollController.dispose();
    super.dispose();
  }

  Future<void> _initializeChatSession() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      String userId = prefs.getString('userId') ?? _generateUserId();
      await prefs.setString('userId', userId);

      // Simulate API call
      await Future.delayed(const Duration(milliseconds: 500));
      
      setState(() {
        _session = {
          'sessionId': _generateSessionId(),
          'userId': userId,
        };
      });
    } catch (e) {
      debugPrint('Failed to initialize chat session: $e');
      setState(() {
        _session = {
          'sessionId': _generateSessionId(),
          'userId': _generateUserId(),
        };
      });
    }
  }

  String _generateUserId() {
    return 'user_${_generateRandomString(9)}';
  }

  String _generateSessionId() {
    return 'session_${_generateRandomString(9)}';
  }

  String _generateMessageId() {
    return 'msg_${_generateRandomString(9)}';
  }

  String _generateRandomString(int length) {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    return String.fromCharCodes(Iterable.generate(
      length,
      (_) => chars.codeUnitAt(Random().nextInt(chars.length)),
    ));
  }

  Future<void> _sendMessage() async {
    if (_inputController.text.trim().isEmpty || _session == null) return;

    final userMessage = ChatMessage(
      id: _generateMessageId(),
      type: 'user',
      content: _inputController.text.trim(),
      timestamp: DateTime.now(),
    );

    setState(() {
      _messages.add(userMessage);
      _isResponding = true;
      _waveAmplitude = 0.8;
      _waveFrequency = 2.0;
    });

    _inputController.clear();
    _scrollToBottom();

    try {
      // Simulate API call
      await Future.delayed(const Duration(seconds: 1));
      final response = _generateFallbackResponse(userMessage.content);
      await _typeAIResponse(response);
    } catch (e) {
      debugPrint('Failed to send message: $e');
      await _typeAIResponse(_generateFallbackResponse(userMessage.content));
    } finally {
      setState(() {
        _isResponding = false;
        _waveAmplitude = 0.3;
        _waveFrequency = 1.0;
      });
    }
  }

  String _generateFallbackResponse(String userMessage) {
    final responses = [
      "Peace be upon you! Thank you for your question about Islam. I'm here to help guide you with Islamic knowledge and principles.",
      "In Islam, we believe that seeking knowledge is a sacred duty. Your question shows a sincere desire to learn, which is commendable.",
      "The Quran and Sunnah provide guidance for all aspects of life. Let me help you understand this from an Islamic perspective.",
    ];

    final lowerMessage = userMessage.toLowerCase();
    if (lowerMessage.contains('prayer') || lowerMessage.contains('salah')) {
      return "Prayer (Salah) is one of the Five Pillars of Islam and is performed five times daily. It's our direct connection with Allah (SWT). Would you like to know about the prayer times, how to perform prayer, or its spiritual significance?";
    }

    return responses[Random().nextInt(responses.length)];
  }

  Future<void> _typeAIResponse(String response) async {
    setState(() {
      _isTyping = true;
      _typingText = "";
      _waveAmplitude = 0.6;
      _waveFrequency = 1.5;
    });

    for (int i = 0; i <= response.length; i++) {
      if (mounted) {
        setState(() {
          _typingText = response.substring(0, i);
        });
        await Future.delayed(const Duration(milliseconds: 30));
      }
    }

    final aiMessage = ChatMessage(
      id: _generateMessageId(),
      type: 'ai',
      content: response,
      timestamp: DateTime.now(),
    );

    if (mounted) {
      setState(() {
        _messages.add(aiMessage);
        _isTyping = false;
        _typingText = "";
        _waveAmplitude = 0.3;
        _waveFrequency = 1.0;
      });
      _scrollToBottom();
    }
  }

  void _scrollToBottom() {
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (_scrollController.hasClients) {
        _scrollController.animateTo(
          _scrollController.position.maxScrollExtent,
          duration: const Duration(milliseconds: 300),
          curve: Curves.easeOut,
        );
      }
    });
  }

  Widget _buildAnimatedWaveform() {
    return Container(
      width: double.infinity,
      height: 128,
      child: AnimatedBuilder(
        animation: _waveController,
        builder: (context, child) {
          return CustomPaint(
            painter: WaveformPainter(
              progress: _waveController.value,
              amplitude: _waveAmplitude,
              frequency: _waveFrequency,
              isDarkMode: _isDarkMode,
              isResponding: _isResponding,
            ),
            size: Size.infinite,
          );
        },
      ),
    );
  }

  Widget _buildMessageBubble(ChatMessage message, int index) {
    final isUser = message.type == 'user';
    return Container(
      margin: const EdgeInsets.symmetric(vertical: 4),
      child: Row(
        mainAxisAlignment: isUser ? MainAxisAlignment.end : MainAxisAlignment.start,
        children: [
          Container(
            constraints: BoxConstraints(
              maxWidth: MediaQuery.of(context).size.width * 0.75,
            ),
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
            decoration: BoxDecoration(
              color: isUser
                  ? (_isDarkMode ? Colors.green.shade600.withOpacity(0.8) : const Color(0xFF059669).withOpacity(0.9))
                  : (_isDarkMode ? Colors.grey.shade800.withOpacity(0.8) : Colors.white.withOpacity(0.8)),
              borderRadius: BorderRadius.circular(24).copyWith(
                bottomRight: isUser ? const Radius.circular(8) : null,
                bottomLeft: !isUser ? const Radius.circular(8) : null,
              ),
              border: !isUser ? Border.all(
                color: _isDarkMode ? Colors.green.shade600.withOpacity(0.3) : const Color(0xFF059669).withOpacity(0.2),
                width: 1,
              ) : null,
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  message.content,
                  style: TextStyle(
                    color: isUser 
                        ? Colors.white 
                        : (_isDarkMode ? Colors.grey.shade100 : const Color(0xFF064E3B)),
                    fontSize: 16,
                    height: 1.4,
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  "${message.timestamp.hour.toString().padLeft(2, '0')}:${message.timestamp.minute.toString().padLeft(2, '0')}",
                  style: TextStyle(
                    color: (isUser ? Colors.white : (_isDarkMode ? Colors.grey.shade100 : const Color(0xFF064E3B))).withOpacity(0.7),
                    fontSize: 12,
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildTypingIndicator() {
    return Container(
      margin: const EdgeInsets.symmetric(vertical: 4),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.start,
        children: [
          Container(
            constraints: BoxConstraints(
              maxWidth: MediaQuery.of(context).size.width * 0.75,
            ),
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
            decoration: BoxDecoration(
              color: _isDarkMode ? Colors.grey.shade800.withOpacity(0.8) : Colors.white.withOpacity(0.8),
              borderRadius: BorderRadius.circular(24).copyWith(
                bottomLeft: const Radius.circular(8),
              ),
              border: Border.all(
                color: _isDarkMode ? Colors.green.shade600.withOpacity(0.3) : const Color(0xFF059669).withOpacity(0.2),
                width: 1,
              ),
            ),
            child: Text(
              _typingText + ((_typingText.isNotEmpty) ? "|" : ""),
              style: TextStyle(
                color: _isDarkMode ? Colors.grey.shade100 : const Color(0xFF064E3B),
                fontSize: 16,
                height: 1.4,
              ),
            ),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        decoration: BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
            colors: _isDarkMode
                ? [
                    const Color(0xFF111827),
                    const Color(0xFF064E3B),
                    const Color(0xFF1F2937),
                  ]
                : [
                    const Color(0xFFF0FDF4),
                    const Color(0xFFFFFBEB),
                    const Color(0xFFFEFCE8),
                  ],
          ),
        ),
        child: SafeArea(
          child: Column(
            children: [
              // Header
              Container(
                padding: const EdgeInsets.all(16),
                child: Row(
                  children: [
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'Ask About Islam',
                          style: TextStyle(
                            fontSize: 24,
                            fontWeight: FontWeight.bold,
                            color: _isDarkMode ? Colors.white : const Color(0xFF064E3B),
                          ),
                        ),
                        Container(
                          margin: const EdgeInsets.only(top: 4),
                          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
                          decoration: BoxDecoration(
                            color: _isDarkMode 
                                ? Colors.green.shade800 
                                : const Color(0xFF059669).withOpacity(0.1),
                            borderRadius: BorderRadius.circular(12),
                          ),
                          child: Text(
                            'AI Islamic Guide',
                            style: TextStyle(
                              fontSize: 12,
                              color: _isDarkMode 
                                  ? Colors.green.shade100 
                                  : const Color(0xFF059669),
                            ),
                          ),
                        ),
                      ],
                    ),
                    const Spacer(),
                    IconButton(
                      onPressed: () {
                        setState(() {
                          _isMuted = !_isMuted;
                        });
                      },
                      icon: Icon(
                        _isMuted ? Icons.volume_off : Icons.volume_up,
                        color: _isDarkMode ? Colors.white : const Color(0xFF059669),
                      ),
                    ),
                    IconButton(
                      onPressed: () {
                        setState(() {
                          _isDarkMode = !_isDarkMode;
                        });
                      },
                      icon: Icon(
                        _isDarkMode ? Icons.light_mode : Icons.dark_mode,
                        color: _isDarkMode ? Colors.white : const Color(0xFF059669),
                      ),
                    ),
                    IconButton(
                      onPressed: () {
                        setState(() {
                          _showSettings = !_showSettings;
                        });
                      },
                      icon: Icon(
                        Icons.settings,
                        color: _isDarkMode ? Colors.white : const Color(0xFF059669),
                      ),
                    ),
                    if (widget.onClose != null)
                      IconButton(
                        onPressed: widget.onClose,
                        icon: Icon(
                          Icons.close,
                          color: _isDarkMode ? Colors.white : const Color(0xFF059669),
                        ),
                      ),
                  ],
                ),
              ),

              // Main Content
              Expanded(
                child: Column(
                  children: [
                    // Waveform Section
                    Expanded(
                      child: Center(
                        child: Column(
                          mainAxisAlignment: MainAxisAlignment.center,
                          children: [
                            _buildAnimatedWaveform(),
                            const SizedBox(height: 32),
                            if (_isResponding)
                              Text(
                                'AI is responding...',
                                style: TextStyle(
                                  fontSize: 18,
                                  fontWeight: FontWeight.w500,
                                  color: _isDarkMode ? Colors.green.shade300 : const Color(0xFF059669),
                                ),
                              )
                            else if (_isTyping)
                              Text(
                                'Typing response...',
                                style: TextStyle(
                                  fontSize: 18,
                                  fontWeight: FontWeight.w500,
                                  color: _isDarkMode ? Colors.green.shade300 : const Color(0xFF059669),
                                ),
                              )
                            else if (_messages.isEmpty)
                              Column(
                                children: [
                                  Text(
                                    'Welcome to the immersive Islamic AI experience',
                                    textAlign: TextAlign.center,
                                    style: TextStyle(
                                      fontSize: 20,
                                      fontWeight: FontWeight.w500,
                                      color: _isDarkMode ? Colors.white : const Color(0xFF064E3B),
                                    ),
                                  ),
                                  const SizedBox(height: 8),
                                  Text(
                                    'Ask me anything about Islam, and I\'ll guide you with wisdom from the Quran and Sunnah',
                                    textAlign: TextAlign.center,
                                    style: TextStyle(
                                      fontSize: 16,
                                      color: _isDarkMode ? Colors.grey.shade300 : const Color(0xFF059669),
                                    ),
                                  ),
                                ],
                              ),
                          ],
                        ),
                      ),
                    ),

                    // Chat Section
                    Container(
                      height: 400,
                      decoration: BoxDecoration(
                        color: (_isDarkMode ? Colors.black : Colors.white).withOpacity(0.2),
                        borderRadius: const BorderRadius.vertical(top: Radius.circular(20)),
                      ),
                      child: Column(
                        children: [
                          // Messages
                          Expanded(
                            child: _messages.isEmpty && !_isTyping
                                ? _buildSuggestions()
                                : ListView.builder(
                                    controller: _scrollController,
                                    padding: const EdgeInsets.all(16),
                                    itemCount: _messages.length + (_isTyping ? 1 : 0),
                                    itemBuilder: (context, index) {
                                      if (index < _messages.length) {
                                        return _buildMessageBubble(_messages[index], index);
                                      } else {
                                        return _buildTypingIndicator();
                                      }
                                    },
                                  ),
                          ),

                          // Input Area
                          Container(
                            padding: const EdgeInsets.all(16),
                            decoration: BoxDecoration(
                              color: (_isDarkMode ? Colors.black : Colors.white).withOpacity(0.3),
                              border: Border(
                                top: BorderSide(
                                  color: _isDarkMode 
                                      ? Colors.green.shade600.withOpacity(0.3) 
                                      : const Color(0xFF059669).withOpacity(0.2),
                                ),
                              ),
                            ),
                            child: Row(
                              children: [
                                Expanded(
                                  child: Container(
                                    decoration: BoxDecoration(
                                      color: (_isDarkMode ? Colors.grey.shade800 : Colors.white).withOpacity(0.5),
                                      borderRadius: BorderRadius.circular(24),
                                      border: Border.all(
                                        color: _isDarkMode 
                                            ? Colors.green.shade600.withOpacity(0.3) 
                                            : const Color(0xFF059669).withOpacity(0.2),
                                      ),
                                    ),
                                    child: TextField(
                                      controller: _inputController,
                                      decoration: InputDecoration(
                                        hintText: 'Ask a question about Islam...',
                                        hintStyle: TextStyle(
                                          color: _isDarkMode ? Colors.grey.shade400 : Colors.grey.shade600,
                                        ),
                                        border: InputBorder.none,
                                        contentPadding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
                                        suffixIcon: IconButton(
                                          onPressed: () {
                                            // Voice input functionality
                                          },
                                          icon: Icon(
                                            Icons.mic,
                                            color: _isDarkMode ? Colors.green.shade400 : const Color(0xFF059669),
                                          ),
                                        ),
                                      ),
                                      style: TextStyle(
                                        color: _isDarkMode ? Colors.white : const Color(0xFF064E3B),
                                        fontSize: 16,
                                      ),
                                      enabled: !_isResponding,
                                      onSubmitted: (_) => _sendMessage(),
                                    ),
                                  ),
                                ),
                                const SizedBox(width: 12),
                                Container(
                                  decoration: BoxDecoration(
                                    color: _isDarkMode ? Colors.green.shade600 : const Color(0xFF059669),
                                    borderRadius: BorderRadius.circular(24),
                                  ),
                                  child: IconButton(
                                    onPressed: _inputController.text.trim().isEmpty || _isResponding 
                                        ? null 
                                        : _sendMessage,
                                    icon: const Icon(
                                      Icons.send,
                                      color: Colors.white,
                                    ),
                                  ),
                                ),
                              ],
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildSuggestions() {
    final suggestions = [
      "How do I perform Wudu?",
      "Tell me about the Five Pillars",
      "When are the prayer times?",
      "What is the significance of Ramadan?",
    ];

    return Center(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Wrap(
          spacing: 8,
          runSpacing: 8,
          children: suggestions.map((suggestion) {
            return OutlinedButton(
              onPressed: () {
                _inputController.text = suggestion;
              },
              style: OutlinedButton.styleFrom(
                side: BorderSide(
                  color: _isDarkMode 
                      ? Colors.green.shade600 
                      : const Color(0xFF059669).withOpacity(0.3),
                ),
                foregroundColor: _isDarkMode 
                    ? Colors.green.shade100 
                    : const Color(0xFF059669),
                padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
              ),
              child: Text(suggestion),
            );
          }).toList(),
        ),
      ),
    );
  }
}

class WaveformPainter extends CustomPainter {
  final double progress;
  final double amplitude;
  final double frequency;
  final bool isDarkMode;
  final bool isResponding;

  WaveformPainter({
    required this.progress,
    required this.amplitude,
    required this.frequency,
    required this.isDarkMode,
    required this.isResponding,
  });

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = isDarkMode ? Colors.green.shade400 : const Color(0xFF059669)
      ..strokeWidth = 3
      ..style = PaintingStyle.stroke;

    final secondaryPaint = Paint()
      ..color = (isDarkMode ? Colors.green.shade300 : const Color(0xFF6EE7B7)).withOpacity(0.6)
      ..strokeWidth = 2
      ..style = PaintingStyle.stroke;

    final tertiaryPaint = Paint()
      ..color = (isDarkMode ? Colors.green.shade200 : const Color(0xFFA7F3D0)).withOpacity(0.4)
      ..strokeWidth = 1
      ..style = PaintingStyle.stroke;

    final path = Path();
    final secondaryPath = Path();
    final tertiaryPath = Path();

    final centerY = size.height / 2;
    final timeOffset = progress * 2 * pi * frequency;

    for (double x = 0; x <= size.width; x += 2) {
      final normalizedX = (x / size.width) * 4 * pi * frequency;
      
      final y = centerY +
          sin(normalizedX + timeOffset) * amplitude * 20 +
          sin(normalizedX * 2 + timeOffset * 1.5) * amplitude * 10 +
          sin(normalizedX * 0.5 + timeOffset * 0.8) * amplitude * 15;

      final secondaryY = centerY +
          sin(normalizedX + timeOffset + pi / 3) * amplitude * 0.6 * 20 +
          sin(normalizedX * 2 + timeOffset * 1.5 + pi / 3) * amplitude * 0.6 * 10;

      final tertiaryY = centerY +
          sin(normalizedX + timeOffset + pi / 6) * amplitude * 0.3 * 20 +
          sin(normalizedX * 2 + timeOffset * 1.5 + pi / 6) * amplitude * 0.3 * 10;

      if (x == 0) {
        path.moveTo(x, y);
        secondaryPath.moveTo(x, secondaryY);
        tertiaryPath.moveTo(x, tertiaryY);
      } else {
        path.lineTo(x, y);
        secondaryPath.lineTo(x, secondaryY);
        tertiaryPath.lineTo(x, tertiaryY);
      }
    }

    canvas.drawPath(tertiaryPath, tertiaryPaint);
    canvas.drawPath(secondaryPath, secondaryPaint);
    canvas.drawPath(path, paint);

    // Draw pulsing dots when responding
    if (isResponding) {
      final dotPaint = Paint()
        ..color = isDarkMode ? Colors.green.shade400 : const Color(0xFF059669)
        ..style = PaintingStyle.fill;

      final positions = [0.25, 0.5, 0.75];
      for (int i = 0; i < positions.length; i++) {
        final opacity = (sin(progress * 2 * pi + i * pi / 2) + 1) / 2;
        dotPaint.color = (isDarkMode ? Colors.green.shade400 : const Color(0xFF059669))
            .withOpacity(opacity * 0.8);
        canvas.drawCircle(
          Offset(size.width * positions[i], centerY),
          4,
          dotPaint,
        );
      }
    }
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => true;
}
