import 'package:flutter/material.dart';

class PrayerTimesWidget extends StatefulWidget {
  const PrayerTimesWidget({Key? key}) : super(key: key);

  @override
  State<PrayerTimesWidget> createState() => _PrayerTimesWidgetState();
}

class _PrayerTimesWidgetState extends State<PrayerTimesWidget>
    with TickerProviderStateMixin {
  late AnimationController _animationController;
  late Animation<double> _scaleAnimation;
  late Animation<double> _rotationAnimation;

  // Islamic Color Palette matching the app
  static const Color islamicGreen50 = Color(0xFFF4FBF7);
  static const Color islamicGreen100 = Color(0xFFE6F4ED);
  static const Color islamicGreen200 = Color(0xFFCCE8D8);
  static const Color islamicGreen300 = Color(0xFFB3DCC3);
  static const Color islamicGreen400 = Color(0xFF7AC09A);
  static const Color islamicGreen500 = Color(0xFF2D7A47);
  static const Color islamicGreen600 = Color(0xFF235831);
  static const Color islamicGreen700 = Color(0xFF1A4025);
  static const Color islamicGreen800 = Color(0xFF142E1C);
  static const Color islamicWhite = Color(0xFFFFFFFF);
  static const Color islamicCream = Color(0xFFFDF8F0);

  // Prayer times data (placeholder static values)
  final List<PrayerTime> prayerTimes = [
    PrayerTime(name: 'Fajr', time: '05:12 AM', arabic: 'الفجر'),
    PrayerTime(name: 'Dhuhr', time: '12:45 PM', arabic: 'الظهر'),
    PrayerTime(name: 'Asr', time: '04:23 PM', arabic: 'العصر'),
    PrayerTime(name: 'Maghrib', time: '07:18 PM', arabic: 'المغرب'),
    PrayerTime(name: 'Isha', time: '08:45 PM', arabic: 'العشاء'),
  ];

  @override
  void initState() {
    super.initState();
    _animationController = AnimationController(
      duration: const Duration(milliseconds: 800),
      vsync: this,
    );

    _scaleAnimation = Tween<double>(
      begin: 1.0,
      end: 1.1,
    ).animate(CurvedAnimation(
      parent: _animationController,
      curve: Curves.elasticInOut,
    ));

    _rotationAnimation = Tween<double>(
      begin: 0.0,
      end: 0.1,
    ).animate(CurvedAnimation(
      parent: _animationController,
      curve: Curves.easeInOut,
    ));

    // Start a subtle pulsing animation
    _startPulseAnimation();
  }

  void _startPulseAnimation() {
    _animationController.repeat(reverse: true);
  }

  @override
  void dispose() {
    _animationController.dispose();
    super.dispose();
  }

  void _showPrayerTimesModal() {
    // Stop the pulse animation when modal opens
    _animationController.stop();
    _animationController.reset();

    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (context) => _buildPrayerTimesModal(),
    ).then((_) {
      // Resume pulse animation when modal closes
      _startPulseAnimation();
    });
  }

  Widget _buildPrayerTimesModal() {
    return AnimatedContainer(
      duration: const Duration(milliseconds: 300),
      curve: Curves.easeOutCubic,
      decoration: const BoxDecoration(
        color: islamicWhite,
        borderRadius: BorderRadius.only(
          topLeft: Radius.circular(24),
          topRight: Radius.circular(24),
        ),
        boxShadow: [
          BoxShadow(
            color: Colors.black26,
            blurRadius: 20,
            offset: Offset(0, -5),
          ),
        ],
      ),
      child: Container(
        height: MediaQuery.of(context).size.height * 0.6,
        child: Column(
          children: [
            // Header with close button
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
              decoration: const BoxDecoration(
                border: Border(
                  bottom: BorderSide(color: islamicGreen100, width: 1),
                ),
              ),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          Container(
                            padding: const EdgeInsets.all(8),
                            decoration: BoxDecoration(
                              color: islamicGreen500,
                              borderRadius: BorderRadius.circular(8),
                            ),
                            child: const Text(
                              '🕌',
                              style: TextStyle(fontSize: 16),
                            ),
                          ),
                          const SizedBox(width: 12),
                          const Text(
                            'Prayer Times',
                            style: TextStyle(
                              fontSize: 20,
                              fontWeight: FontWeight.bold,
                              color: islamicGreen800,
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 4),
                      Text(
                        'Today • ${_getCurrentDate()}',
                        style: const TextStyle(
                          fontSize: 14,
                          color: islamicGreen600,
                          fontWeight: FontWeight.w500,
                        ),
                      ),
                    ],
                  ),
                  GestureDetector(
                    onTap: () => Navigator.of(context).pop(),
                    child: Container(
                      padding: const EdgeInsets.all(8),
                      decoration: BoxDecoration(
                        color: islamicGreen50,
                        borderRadius: BorderRadius.circular(20),
                      ),
                      child: const Icon(
                        Icons.close,
                        color: islamicGreen600,
                        size: 20,
                      ),
                    ),
                  ),
                ],
              ),
            ),

            // Prayer times list
            Expanded(
              child: ListView.separated(
                padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
                itemCount: prayerTimes.length,
                separatorBuilder: (context, index) => const Divider(
                  color: islamicGreen100,
                  thickness: 1,
                  height: 1,
                ),
                itemBuilder: (context, index) {
                  final prayer = prayerTimes[index];
                  final isCurrentPrayer = _isCurrentPrayer(prayer);
                  
                  return AnimatedContainer(
                    duration: Duration(milliseconds: 300 + (index * 100)),
                    curve: Curves.easeOutBack,
                    transform: Matrix4.translationValues(
                      0,
                      index * 20.0,
                      0,
                    )..scale(1.0),
                    child: Container(
                      padding: const EdgeInsets.symmetric(vertical: 16),
                      decoration: BoxDecoration(
                        color: isCurrentPrayer ? islamicGreen50 : Colors.transparent,
                        borderRadius: BorderRadius.circular(12),
                      ),
                      child: Row(
                        children: [
                          // Prayer icon and name
                          Expanded(
                            flex: 2,
                            child: Row(
                              children: [
                                Container(
                                  width: 40,
                                  height: 40,
                                  decoration: BoxDecoration(
                                    color: isCurrentPrayer 
                                        ? islamicGreen500 
                                        : islamicGreen100,
                                    borderRadius: BorderRadius.circular(20),
                                  ),
                                  child: Icon(
                                    _getPrayerIcon(prayer.name),
                                    color: isCurrentPrayer 
                                        ? islamicWhite 
                                        : islamicGreen600,
                                    size: 20,
                                  ),
                                ),
                                const SizedBox(width: 16),
                                Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text(
                                      prayer.name,
                                      style: TextStyle(
                                        fontSize: 16,
                                        fontWeight: isCurrentPrayer 
                                            ? FontWeight.bold 
                                            : FontWeight.w600,
                                        color: isCurrentPrayer 
                                            ? islamicGreen800 
                                            : islamicGreen700,
                                      ),
                                    ),
                                    Text(
                                      prayer.arabic,
                                      style: TextStyle(
                                        fontSize: 12,
                                        color: islamicGreen500,
                                        fontFamily: 'Arabic', // You'd need to add Arabic font
                                      ),
                                    ),
                                  ],
                                ),
                              ],
                            ),
                          ),

                          // Prayer time
                          Container(
                            padding: const EdgeInsets.symmetric(
                              horizontal: 16,
                              vertical: 8,
                            ),
                            decoration: BoxDecoration(
                              color: isCurrentPrayer 
                                  ? islamicGreen500 
                                  : islamicGreen50,
                              borderRadius: BorderRadius.circular(20),
                            ),
                            child: Text(
                              prayer.time,
                              style: TextStyle(
                                fontSize: 16,
                                fontWeight: FontWeight.bold,
                                color: isCurrentPrayer 
                                    ? islamicWhite 
                                    : islamicGreen700,
                              ),
                            ),
                          ),
                        ],
                      ),
                    ),
                  );
                },
              ),
            ),

            // Footer with location info
            Container(
              padding: const EdgeInsets.all(20),
              decoration: const BoxDecoration(
                border: Border(
                  top: BorderSide(color: islamicGreen100, width: 1),
                ),
              ),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Icon(
                    Icons.location_on_outlined,
                    color: islamicGreen500,
                    size: 16,
                  ),
                  const SizedBox(width: 8),
                  const Text(
                    'Makkah, Saudi Arabia',
                    style: TextStyle(
                      fontSize: 14,
                      color: islamicGreen600,
                      fontWeight: FontWeight.w500,
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  IconData _getPrayerIcon(String prayerName) {
    switch (prayerName.toLowerCase()) {
      case 'fajr':
        return Icons.wb_twilight;
      case 'dhuhr':
        return Icons.wb_sunny;
      case 'asr':
        return Icons.wb_sunny_outlined;
      case 'maghrib':
        return Icons.wb_twilight;
      case 'isha':
        return Icons.nights_stay;
      default:
        return Icons.access_time;
    }
  }

  bool _isCurrentPrayer(PrayerTime prayer) {
    // For demo purposes, highlight Dhuhr as current prayer
    return prayer.name == 'Dhuhr';
  }

  String _getCurrentDate() {
    final now = DateTime.now();
    final months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    return '${months[now.month - 1]} ${now.day}, ${now.year}';
  }

  @override
  Widget build(BuildContext context) {
    return Positioned(
      bottom: 24,
      right: 24,
      child: AnimatedBuilder(
        animation: _animationController,
        builder: (context, child) {
          return Transform.scale(
            scale: _scaleAnimation.value,
            child: Transform.rotate(
              angle: _rotationAnimation.value,
              child: GestureDetector(
                onTap: _showPrayerTimesModal,
                child: Container(
                  width: 60,
                  height: 60,
                  decoration: BoxDecoration(
                    gradient: LinearGradient(
                      begin: Alignment.topLeft,
                      end: Alignment.bottomRight,
                      colors: [
                        islamicGreen500,
                        islamicGreen600,
                      ],
                    ),
                    borderRadius: BorderRadius.circular(30),
                    boxShadow: [
                      BoxShadow(
                        color: islamicGreen500.withOpacity(0.3),
                        blurRadius: 12,
                        offset: const Offset(0, 4),
                      ),
                      BoxShadow(
                        color: islamicGreen600.withOpacity(0.2),
                        blurRadius: 20,
                        offset: const Offset(0, 8),
                      ),
                    ],
                  ),
                  child: const Center(
                    child: Text(
                      '🕌',
                      style: TextStyle(
                        fontSize: 24,
                        color: islamicWhite,
                      ),
                    ),
                  ),
                ),
              ),
            ),
          );
        },
      ),
    );
  }
}

class PrayerTime {
  final String name;
  final String time;
  final String arabic;

  PrayerTime({
    required this.name,
    required this.time,
    required this.arabic,
  });
}

// Usage example widget showing how to integrate the prayer times widget
class HidayaAppWithPrayerTimes extends StatelessWidget {
  const HidayaAppWithPrayerTimes({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Hidaya'),
        backgroundColor: const Color(0xFF2D7A47), // islamicGreen500
        foregroundColor: Colors.white,
      ),
      body: Stack(
        children: [
          // Your main app content goes here
          Container(
            decoration: const BoxDecoration(
              gradient: LinearGradient(
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
                colors: [
                  Color(0xFFF4FBF7), // islamicGreen50
                  Color(0xFFFDF8F0), // islamicCream
                  Color(0xFFFEF9E6), // islamicGold50
                ],
              ),
            ),
            child: const Center(
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Text(
                    'Hidaya App',
                    style: TextStyle(
                      fontSize: 32,
                      fontWeight: FontWeight.bold,
                      color: Color(0xFF142E1C),
                    ),
                  ),
                  SizedBox(height: 16),
                  Text(
                    'هداية - Guidance in Faith',
                    style: TextStyle(
                      fontSize: 18,
                      color: Color(0xFF235831),
                      fontWeight: FontWeight.w500,
                    ),
                  ),
                ],
              ),
            ),
          ),
          
          // Prayer times widget overlay
          const PrayerTimesWidget(),
        ],
      ),
    );
  }
}
