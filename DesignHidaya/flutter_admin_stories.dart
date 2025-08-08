import 'package:flutter/material.dart';

class Story {
  final String id;
  final String title;
  final String description;
  final String background;
  final String journeyToIslam;
  final String afterIslam;
  final String type; // "text", "audio", "video"
  final String? mediaUrl;
  final String quote;
  final String saveCount;
  final String likeCount;
  final String views;
  final String name;
  final String country;
  final List<String> tags;
  final DateTime createdAt;

  Story({
    required this.id,
    required this.title,
    required this.description,
    required this.background,
    required this.journeyToIslam,
    required this.afterIslam,
    required this.type,
    this.mediaUrl,
    required this.quote,
    required this.saveCount,
    required this.likeCount,
    required this.views,
    required this.name,
    required this.country,
    required this.tags,
    required this.createdAt,
  });
}

class AdminStoriesPage extends StatefulWidget {
  const AdminStoriesPage({Key? key}) : super(key: key);

  @override
  State<AdminStoriesPage> createState() => _AdminStoriesPageState();
}

class _AdminStoriesPageState extends State<AdminStoriesPage> {
  String _searchQuery = '';
  String _typeFilter = 'All Types';
  String _statusFilter = 'All Stories';
  Story? _selectedStory;

  // Islamic Color Palette - Exact match from design
  static const Color islamicGreen50 = Color(0xFFF4FBF7);
  static const Color islamicGreen100 = Color(0xFFE6F4ED);
  static const Color islamicGreen200 = Color(0xFFCCE8D8);
  static const Color islamicGreen300 = Color(0xFFB3DCC3);
  static const Color islamicGreen400 = Color(0xFF7AC09A);
  static const Color islamicGreen500 = Color(0xFF2D7A47);
  static const Color islamicGreen600 = Color(0xFF235831);
  static const Color islamicGreen700 = Color(0xFF1A4025);
  static const Color islamicGreen800 = Color(0xFF142E1C);
  static const Color islamicGreen900 = Color(0xFF0C1C12);
  static const Color islamicCream = Color(0xFFFDF8F0);

  // Mock data based on database structure
  final List<Story> _stories = [
    Story(
      id: "687ff156f3c51aa50b344975",
      title: "Survivor Testimony1",
      description: "A story of loss and hope.",
      background: "I used to chase parties, people, and approval. The nights were loud, but my heart was always silent. I laughed with others, but cried when I was alone.",
      journeyToIslam: "Now, I wake up for Fajr in peace. I found purpose, boundaries, and the sweetness of talking to my Creator. For the first time, I feel seen — by Allah.",
      afterIslam: "I now help others find their way and share my story to inspire hope.",
      type: "video",
      mediaUrl: "https://mdkcqahrvtfgdhpvblfk.supabase.co/storage/v1/object/public/story/sotry1vid.mp4",
      quote: "We lived to tell the story.",
      saveCount: "2",
      likeCount: "1",
      views: "1400",
      name: "Ahmad",
      country: "Palestine",
      tags: ["war", "survivor", "history"],
      createdAt: DateTime.parse("2024-07-27T12:00:00.000Z"),
    ),
    Story(
      id: "687ff156f3c51aa50b344976",
      title: "Finding Light in Darkness",
      description: "From despair to faith - a journey of redemption.",
      background: "I was lost in addiction and darkness. My family had given up on me, and I had given up on myself. Rock bottom became my starting point.",
      journeyToIslam: "A Muslim friend never stopped believing in me. Through his patience and the beauty of Islamic teachings, I found hope and strength to change.",
      afterIslam: "Today I'm 3 years clean, married, and working to help others who struggle with addiction. Allah gave me a second chance at life.",
      type: "text",
      quote: "Sometimes you have to hit rock bottom to find solid ground.",
      saveCount: "45",
      likeCount: "234",
      views: "2100",
      name: "Sarah Johnson",
      country: "United States",
      tags: ["addiction", "recovery", "hope", "redemption"],
      createdAt: DateTime.parse("2024-06-15T10:00:00Z"),
    ),
    Story(
      id: "687ff156f3c51aa50b344977",
      title: "The Prayer That Changed Everything",
      description: "How five daily prayers transformed my chaotic life.",
      background: "I was a successful businesswoman, but my life was chaos. Stress, anxiety, and emptiness filled my days despite material success.",
      journeyToIslam: "I began learning about Islam from a colleague. The structure and peace of the five daily prayers drew me in. Each prayer became an anchor in my turbulent day.",
      afterIslam: "Prayer taught me presence, gratitude, and connection with Allah. My business is still successful, but now my heart is at peace.",
      type: "audio",
      quote: "In prostration, I found my true standing.",
      saveCount: "67",
      likeCount: "189",
      views: "1850",
      name: "Michael Thompson",
      country: "Canada",
      tags: ["prayer", "peace", "business", "transformation"],
      createdAt: DateTime.parse("2024-06-10T14:30:00Z"),
    ),
    Story(
      id: "687ff156f3c51aa50b344978",
      title: "من الظلمة إلى النور",
      description: "رحلة من اليأس إلى الإيمان",
      background: "كنت أعيش في إسبانيا بلا هدف أو معنى. المادية والملذات لم تملأ الفراغ في قلبي.",
      journeyToIslam: "التقيت بأخت مسلمة في الجامعة غيرت نظرتي للحياة. القرآن والصلاة أصبحا نور حياتي.",
      afterIslam: "الآن أدرس العلوم الإسلامية وأساعد الفتيات الجدد في الإسلام. الحمد لله على هذه النعمة.",
      type: "video",
      quote: "الهداية نور من الله ينير طريق الضالين",
      saveCount: "89",
      likeCount: "312",
      views: "2850",
      name: "Maria Rodriguez",
      country: "Spain",
      tags: ["conversion", "arabic", "university", "guidance"],
      createdAt: DateTime.parse("2024-06-08T16:20:00Z"),
    ),
    Story(
      id: "687ff156f3c51aa50b344979",
      title: "When Family Turned Away",
      description: "Choosing faith over family approval.",
      background: "Growing up in a traditional Korean family, conformity was everything. When I announced my conversion to Islam, I was disowned.",
      journeyToIslam: "The loss was painful, but my faith in Allah sustained me. I found a new family in the Muslim community who embraced me with open arms.",
      afterIslam: "Years later, seeing my peace and happiness, some family members began asking questions about Islam. Allah works in mysterious ways.",
      type: "text",
      quote: "Sometimes losing everything is the only way to find yourself.",
      saveCount: "156",
      likeCount: "445",
      views: "3200",
      name: "David Kim",
      country: "South Korea",
      tags: ["family", "challenges", "community", "perseverance"],
      createdAt: DateTime.parse("2024-06-05T11:45:00Z"),
    ),
  ];

  List<Story> get _filteredStories {
    return _stories.where((story) {
      final matchesSearch = story.title.toLowerCase().contains(_searchQuery.toLowerCase()) ||
          story.name.toLowerCase().contains(_searchQuery.toLowerCase()) ||
          story.tags.any((tag) => tag.toLowerCase().contains(_searchQuery.toLowerCase()));
      
      final matchesType = _typeFilter == 'All Types' || story.type == _typeFilter.toLowerCase();
      
      bool matchesStatus = true;
      if (_statusFilter == 'Featured') {
        matchesStatus = int.parse(story.saveCount) > 50;
      } else if (_statusFilter == 'Popular') {
        matchesStatus = int.parse(story.views) > 1000;
      }
      
      return matchesSearch && matchesType && matchesStatus;
    }).toList();
  }

  @override
  Widget build(BuildContext context) {
    final isMobile = MediaQuery.of(context).size.width < 768;

    return Scaffold(
      backgroundColor: islamicCream,
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(24.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Header
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Revert Stories',
                        style: TextStyle(
                          fontSize: 30,
                          fontWeight: FontWeight.bold,
                          color: islamicGreen800,
                        ),
                      ),
                      const SizedBox(height: 4),
                      Text(
                        'Manage and curate inspiring conversion stories',
                        style: TextStyle(
                          fontSize: 16,
                          color: islamicGreen600,
                        ),
                      ),
                    ],
                  ),
                  ElevatedButton.icon(
                    onPressed: () => _showAddStoryDialog(),
                    icon: const Icon(Icons.add, size: 16),
                    label: const Text('Add Story'),
                    style: ElevatedButton.styleFrom(
                      backgroundColor: islamicGreen600,
                      foregroundColor: Colors.white,
                      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                      textStyle: const TextStyle(fontSize: 14, fontWeight: FontWeight.w500),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 24),

              // Stats Cards
              _buildStatsCards(),
              const SizedBox(height: 24),

              // Filter Section
              Container(
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(8),
                  boxShadow: [
                    BoxShadow(
                      color: Colors.black.withOpacity(0.05),
                      blurRadius: 4,
                      offset: const Offset(0, 2),
                    ),
                  ],
                ),
                child: Column(
                  children: [
                    Container(
                      padding: const EdgeInsets.all(16),
                      decoration: const BoxDecoration(
                        border: Border(bottom: BorderSide(color: Color(0xFFE5E7EB))),
                      ),
                      child: Row(
                        children: [
                          Text(
                            'Filter Stories',
                            style: TextStyle(
                              fontSize: 18,
                              fontWeight: FontWeight.w600,
                              color: islamicGreen800,
                            ),
                          ),
                        ],
                      ),
                    ),
                    Padding(
                      padding: const EdgeInsets.all(16),
                      child: _buildSearchAndFilters(),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 24),

              // Stories Table
              Expanded(
                child: Container(
                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(8),
                    boxShadow: [
                      BoxShadow(
                        color: Colors.black.withOpacity(0.05),
                        blurRadius: 4,
                        offset: const Offset(0, 2),
                      ),
                    ],
                  ),
                  child: Column(
                    children: [
                      // Section Header
                      Container(
                        padding: const EdgeInsets.all(16),
                        decoration: const BoxDecoration(
                          border: Border(bottom: BorderSide(color: Color(0xFFE5E7EB))),
                        ),
                        child: Row(
                          children: [
                            Text(
                              'Stories (${_filteredStories.length})',
                              style: TextStyle(
                                fontSize: 18,
                                fontWeight: FontWeight.w600,
                                color: islamicGreen800,
                              ),
                            ),
                          ],
                        ),
                      ),
                      
                      // Table Header
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                        decoration: const BoxDecoration(
                          border: Border(bottom: BorderSide(color: Color(0xFFE5E7EB))),
                        ),
                        child: _buildTableHeader(),
                      ),

                      // Table Content
                      Expanded(
                        child: ListView.builder(
                          itemCount: _filteredStories.length,
                          itemBuilder: (context, index) {
                            return _buildStoryRow(_filteredStories[index], index);
                          },
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildStatsCards() {
    final totalViews = _stories.fold(0, (sum, story) => sum + int.parse(story.views));
    final totalLikes = _stories.fold(0, (sum, story) => sum + int.parse(story.likeCount));
    final totalSaves = _stories.fold(0, (sum, story) => sum + int.parse(story.saveCount));

    final stats = [
      {
        'title': 'Total Stories',
        'value': _stories.length.toString(),
        'icon': Icons.bookmark_outlined,
        'color': islamicGreen600,
      },
      {
        'title': 'Total Views',
        'value': totalViews.toString(),
        'icon': Icons.visibility_outlined,
        'color': Colors.blue,
      },
      {
        'title': 'Total Likes',
        'value': totalLikes.toString(),
        'icon': Icons.favorite_outline,
        'color': Colors.red,
      },
      {
        'title': 'Total Saves',
        'value': totalSaves.toString(),
        'icon': Icons.bookmark_add_outlined,
        'color': Colors.orange,
      },
    ];

    return Row(
      children: stats.asMap().entries.map((entry) {
        final stat = entry.value;
        return Expanded(
          child: Container(
            margin: EdgeInsets.only(right: entry.key < stats.length - 1 ? 16 : 0),
            child: _buildStatCard(stat),
          ),
        );
      }).toList(),
    );
  }

  Widget _buildStatCard(Map<String, dynamic> stat) {
    return Container(
      padding: const EdgeInsets.all(24),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(8),
        border: Border.all(color: const Color(0xFFE5E7EB)),
      ),
      child: Row(
        children: [
          Icon(
            stat['icon'],
            size: 32,
            color: stat['color'],
          ),
          const SizedBox(width: 16),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  stat['title'],
                  style: const TextStyle(
                    fontSize: 14,
                    color: Color(0xFF6B7280),
                    fontWeight: FontWeight.w500,
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  stat['value'],
                  style: TextStyle(
                    fontSize: 30,
                    fontWeight: FontWeight.bold,
                    color: islamicGreen800,
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildSearchAndFilters() {
    return Row(
      children: [
        // Search Bar
        Expanded(
          flex: 2,
          child: TextField(
            onChanged: (value) => setState(() => _searchQuery = value),
            decoration: InputDecoration(
              hintText: 'Search stories, authors, or tags...',
              prefixIcon: const Icon(Icons.search, color: Color(0xFF6B7280)),
              border: OutlineInputBorder(
                borderRadius: BorderRadius.circular(8),
                borderSide: const BorderSide(color: Color(0xFFD1D5DB)),
              ),
              enabledBorder: OutlineInputBorder(
                borderRadius: BorderRadius.circular(8),
                borderSide: const BorderSide(color: Color(0xFFD1D5DB)),
              ),
              focusedBorder: OutlineInputBorder(
                borderRadius: BorderRadius.circular(8),
                borderSide: BorderSide(color: islamicGreen600),
              ),
              filled: true,
              fillColor: Colors.white,
              contentPadding: const EdgeInsets.symmetric(horizontal: 12, vertical: 12),
            ),
          ),
        ),
        const SizedBox(width: 16),
        // Type Filter
        _buildFilterDropdown('Type', _typeFilter, ['All Types', 'Text', 'Audio', 'Video'], (value) => setState(() => _typeFilter = value!)),
        const SizedBox(width: 16),
        // Status Filter
        _buildFilterDropdown('Status', _statusFilter, ['All Stories', 'Featured', 'Popular'], (value) => setState(() => _statusFilter = value!)),
      ],
    );
  }

  Widget _buildFilterDropdown(String label, String value, List<String> options, Function(String?) onChanged) {
    return SizedBox(
      width: 150,
      child: DropdownButtonFormField<String>(
        value: value,
        onChanged: onChanged,
        decoration: InputDecoration(
          border: OutlineInputBorder(
            borderRadius: BorderRadius.circular(8),
            borderSide: const BorderSide(color: Color(0xFFD1D5DB)),
          ),
          enabledBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(8),
            borderSide: const BorderSide(color: Color(0xFFD1D5DB)),
          ),
          focusedBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(8),
            borderSide: BorderSide(color: islamicGreen600),
          ),
          filled: true,
          fillColor: Colors.white,
          contentPadding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
        ),
        items: options.map((option) => DropdownMenuItem(
          value: option,
          child: Text(option, style: const TextStyle(fontSize: 14)),
        )).toList(),
      ),
    );
  }

  Widget _buildTableHeader() {
    return Row(
      children: [
        Expanded(flex: 3, child: _buildHeaderCell('Story')),
        Expanded(flex: 2, child: _buildHeaderCell('Author')),
        Expanded(flex: 1, child: _buildHeaderCell('Type')),
        Expanded(flex: 1, child: _buildHeaderCell('Status')),
        Expanded(flex: 2, child: _buildHeaderCell('Engagement')),
        Expanded(flex: 1, child: _buildHeaderCell('Created')),
        const SizedBox(width: 40), // Actions column
      ],
    );
  }

  Widget _buildHeaderCell(String text) {
    return Text(
      text,
      style: const TextStyle(
        fontSize: 12,
        fontWeight: FontWeight.w500,
        color: Color(0xFF6B7280),
        letterSpacing: 0.5,
      ),
    );
  }

  Widget _buildStoryRow(Story story, int index) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
      decoration: BoxDecoration(
        color: index % 2 == 0 ? Colors.white : const Color(0xFFFAFAFA),
        border: const Border(bottom: BorderSide(color: Color(0xFFE5E7EB))),
      ),
      child: InkWell(
        onTap: () => _showStoryDetails(story),
        child: Row(
          children: [
            // Story Column
            Expanded(
              flex: 3,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      _getMediaIcon(story.type),
                      const SizedBox(width: 8),
                      Expanded(
                        child: Text(
                          story.title,
                          style: const TextStyle(
                            fontWeight: FontWeight.w500,
                            fontSize: 14,
                          ),
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 4),
                  Text(
                    story.description,
                    style: const TextStyle(
                      fontSize: 12,
                      color: Color(0xFF6B7280),
                    ),
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                  ),
                  const SizedBox(height: 4),
                  Wrap(
                    spacing: 4,
                    children: story.tags.take(3).map((tag) => _buildBadge(tag, outlined: true)).toList(),
                  ),
                ],
              ),
            ),
            
            // Author Column
            Expanded(
              flex: 2,
              child: Row(
                children: [
                  CircleAvatar(
                    radius: 12,
                    backgroundColor: islamicGreen100,
                    child: Text(
                      story.name.split(' ').map((n) => n[0]).join(''),
                      style: TextStyle(
                        color: islamicGreen600,
                        fontSize: 10,
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          story.name,
                          style: const TextStyle(
                            fontSize: 14,
                            fontWeight: FontWeight.w500,
                          ),
                          overflow: TextOverflow.ellipsis,
                        ),
                        Text(
                          story.country,
                          style: const TextStyle(
                            fontSize: 12,
                            color: Color(0xFF6B7280),
                          ),
                          overflow: TextOverflow.ellipsis,
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
            
            // Type Column
            Expanded(
              flex: 1,
              child: _buildBadge(story.type, outlined: true),
            ),
            
            // Status Column
            Expanded(
              flex: 1,
              child: _buildStatusBadge(story),
            ),
            
            // Engagement Column
            Expanded(
              flex: 2,
              child: Row(
                children: [
                  _buildEngagementStat(Icons.favorite_outline, story.likeCount),
                  const SizedBox(width: 12),
                  _buildEngagementStat(Icons.bookmark_outline, story.saveCount),
                  const SizedBox(width: 12),
                  _buildEngagementStat(Icons.visibility_outlined, story.views),
                ],
              ),
            ),
            
            // Created Column
            Expanded(
              flex: 1,
              child: Text(
                _formatDate(story.createdAt),
                style: const TextStyle(
                  fontSize: 12,
                  color: Color(0xFF6B7280),
                ),
              ),
            ),
            
            // Actions
            PopupMenuButton<String>(
              onSelected: (value) => _handleStoryAction(value, story),
              itemBuilder: (context) => [
                const PopupMenuItem(value: 'view', child: Text('View Story')),
                const PopupMenuItem(value: 'edit', child: Text('Edit Story')),
                const PopupMenuItem(value: 'feature', child: Text('Toggle Featured')),
                const PopupMenuItem(value: 'delete', child: Text('Delete Story')),
              ],
              child: const Icon(Icons.more_vert, color: Color(0xFF6B7280)),
            ),
          ],
        ),
      ),
    );
  }

  Widget _getMediaIcon(String type) {
    IconData iconData;
    switch (type) {
      case 'video':
        iconData = Icons.play_circle_outline;
        break;
      case 'audio':
        iconData = Icons.play_circle_outline;
        break;
      default:
        iconData = Icons.bookmark_outline;
    }
    return Icon(iconData, size: 16, color: const Color(0xFF6B7280));
  }

  Widget _buildBadge(String text, {bool outlined = false}) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
      decoration: BoxDecoration(
        color: outlined ? Colors.transparent : const Color(0xFFF3F4F6),
        border: outlined ? Border.all(color: const Color(0xFFD1D5DB)) : null,
        borderRadius: BorderRadius.circular(6),
      ),
      child: Text(
        text,
        style: TextStyle(
          color: outlined ? const Color(0xFF6B7280) : const Color(0xFF374151),
          fontSize: 12,
          fontWeight: FontWeight.w500,
        ),
      ),
    );
  }

  Widget _buildStatusBadge(Story story) {
    final saveCount = int.parse(story.saveCount);
    final viewCount = int.parse(story.views);
    
    String status;
    Color color;
    
    if (saveCount > 50) {
      status = 'Featured';
      color = Colors.yellow.shade700;
    } else if (viewCount > 1000) {
      status = 'Popular';
      color = Colors.green;
    } else {
      status = 'Standard';
      color = Colors.grey;
    }

    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
      decoration: BoxDecoration(
        color: color.withOpacity(0.1),
        borderRadius: BorderRadius.circular(6),
      ),
      child: Text(
        status,
        style: TextStyle(
          color: color,
          fontSize: 12,
          fontWeight: FontWeight.w500,
        ),
      ),
    );
  }

  Widget _buildEngagementStat(IconData icon, String count) {
    return Row(
      children: [
        Icon(icon, size: 14, color: const Color(0xFF6B7280)),
        const SizedBox(width: 4),
        Text(
          count,
          style: const TextStyle(
            color: Color(0xFF6B7280),
            fontSize: 12,
          ),
        ),
      ],
    );
  }

  void _handleStoryAction(String action, Story story) {
    switch (action) {
      case 'view':
        _showStoryDetails(story);
        break;
      case 'edit':
        _showEditStoryDialog(story);
        break;
      case 'feature':
        _showSnackbar('Story featured status toggled');
        break;
      case 'delete':
        _showDeleteConfirmation(story);
        break;
    }
  }

  void _showStoryDetails(Story story) {
    showDialog(
      context: context,
      builder: (context) => Dialog(
        child: Container(
          constraints: BoxConstraints(
            maxHeight: MediaQuery.of(context).size.height * 0.8,
            maxWidth: 800,
          ),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Container(
                padding: const EdgeInsets.all(20),
                decoration: const BoxDecoration(
                  border: Border(bottom: BorderSide(color: Color(0xFFE5E7EB))),
                ),
                child: Row(
                  children: [
                    const Expanded(
                      child: Text(
                        'Story Details',
                        style: TextStyle(
                          fontSize: 18,
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                    ),
                    IconButton(
                      onPressed: () => Navigator.pop(context),
                      icon: const Icon(Icons.close),
                    ),
                  ],
                ),
              ),
              Expanded(
                child: SingleChildScrollView(
                  padding: const EdgeInsets.all(20),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      // Header Info
                      Row(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(
                                  story.title,
                                  style: const TextStyle(
                                    fontSize: 24,
                                    fontWeight: FontWeight.bold,
                                  ),
                                ),
                                const SizedBox(height: 8),
                                Text(
                                  story.description,
                                  style: const TextStyle(
                                    fontSize: 16,
                                    color: Color(0xFF6B7280),
                                  ),
                                ),
                                const SizedBox(height: 12),
                                Row(
                                  children: [
                                    CircleAvatar(
                                      radius: 16,
                                      backgroundColor: islamicGreen100,
                                      child: Text(
                                        story.name.split(' ').map((n) => n[0]).join(''),
                                        style: TextStyle(
                                          color: islamicGreen600,
                                          fontWeight: FontWeight.w600,
                                        ),
                                      ),
                                    ),
                                    const SizedBox(width: 8),
                                    Column(
                                      crossAxisAlignment: CrossAxisAlignment.start,
                                      children: [
                                        Text(
                                          story.name,
                                          style: const TextStyle(fontWeight: FontWeight.w500),
                                        ),
                                        Text(
                                          story.country,
                                          style: const TextStyle(
                                            fontSize: 12,
                                            color: Color(0xFF6B7280),
                                          ),
                                        ),
                                      ],
                                    ),
                                  ],
                                ),
                              ],
                            ),
                          ),
                          Column(
                            children: [
                              _buildEngagementStat(Icons.favorite_outline, story.likeCount),
                              const SizedBox(height: 8),
                              _buildEngagementStat(Icons.bookmark_outline, story.saveCount),
                              const SizedBox(height: 8),
                              _buildEngagementStat(Icons.visibility_outlined, story.views),
                            ],
                          ),
                        ],
                      ),
                      const SizedBox(height: 20),
                      
                      // Tags
                      Wrap(
                        spacing: 8,
                        children: story.tags.map((tag) => _buildBadge(tag, outlined: true)).toList(),
                      ),
                      const SizedBox(height: 20),
                      
                      // Story Sections
                      _buildStorySection('Background', story.background, Colors.blue),
                      const SizedBox(height: 16),
                      _buildStorySection('Journey to Islam', story.journeyToIslam, Colors.green),
                      const SizedBox(height: 16),
                      _buildStorySection('After Islam', story.afterIslam, Colors.purple),
                      const SizedBox(height: 16),
                      
                      // Quote
                      Container(
                        width: double.infinity,
                        padding: const EdgeInsets.all(16),
                        decoration: BoxDecoration(
                          color: Colors.yellow.shade50,
                          borderRadius: BorderRadius.circular(8),
                          border: Border(left: BorderSide(color: Colors.yellow.shade400, width: 4)),
                        ),
                        child: Text(
                          '"${story.quote}"',
                          style: TextStyle(
                            color: Colors.yellow.shade800,
                            fontWeight: FontWeight.w500,
                            fontStyle: FontStyle.italic,
                          ),
                        ),
                      ),
                      const SizedBox(height: 16),
                      
                      // Created Date
                      Text(
                        'Created: ${_formatDate(story.createdAt)}',
                        style: const TextStyle(
                          fontSize: 12,
                          color: Color(0xFF6B7280),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
              Container(
                padding: const EdgeInsets.all(20),
                decoration: const BoxDecoration(
                  border: Border(top: BorderSide(color: Color(0xFFE5E7EB))),
                ),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.end,
                  children: [
                    OutlinedButton(
                      onPressed: () => Navigator.pop(context),
                      child: const Text('Close'),
                    ),
                    const SizedBox(width: 8),
                    ElevatedButton(
                      onPressed: () {
                        Navigator.pop(context);
                        _showEditStoryDialog(story);
                      },
                      style: ElevatedButton.styleFrom(
                        backgroundColor: islamicGreen600,
                        foregroundColor: Colors.white,
                      ),
                      child: const Text('Edit Story'),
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

  Widget _buildStorySection(String title, String content, Color color) {
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: color.withOpacity(0.05),
        borderRadius: BorderRadius.circular(8),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            title,
            style: TextStyle(
              fontSize: 16,
              fontWeight: FontWeight.w600,
              color: color.shade800,
            ),
          ),
          const SizedBox(height: 8),
          Text(
            content,
            style: TextStyle(
              color: color.shade700,
              height: 1.5,
            ),
          ),
        ],
      ),
    );
  }

  void _showAddStoryDialog() {
    final titleController = TextEditingController();
    final descriptionController = TextEditingController();
    final backgroundController = TextEditingController();
    final journeyController = TextEditingController();
    final afterIslamController = TextEditingController();
    final quoteController = TextEditingController();
    final nameController = TextEditingController();
    final countryController = TextEditingController();
    final tagsController = TextEditingController();

    String selectedType = 'text';
    final formKey = GlobalKey<FormState>();

    showDialog(
      context: context,
      builder: (context) => Dialog(
        child: Container(
          constraints: BoxConstraints(
            maxHeight: MediaQuery.of(context).size.height * 0.9,
            maxWidth: 600,
          ),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              // Header
              Container(
                padding: const EdgeInsets.all(20),
                decoration: const BoxDecoration(
                  border: Border(bottom: BorderSide(color: Color(0xFFE5E7EB))),
                ),
                child: Row(
                  children: [
                    const Expanded(
                      child: Text(
                        'Add New Story',
                        style: TextStyle(
                          fontSize: 18,
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                    ),
                    IconButton(
                      onPressed: () => Navigator.pop(context),
                      icon: const Icon(Icons.close),
                    ),
                  ],
                ),
              ),

              // Form Content
              Expanded(
                child: SingleChildScrollView(
                  padding: const EdgeInsets.all(20),
                  child: Form(
                    key: formKey,
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        // Title and Type Row
                        Row(
                          children: [
                            Expanded(
                              flex: 2,
                              child: _buildFormField(
                                'Story Title',
                                titleController,
                                'Enter story title',
                                required: true,
                              ),
                            ),
                            const SizedBox(width: 16),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  const Text(
                                    'Media Type *',
                                    style: TextStyle(
                                      fontSize: 14,
                                      fontWeight: FontWeight.w500,
                                    ),
                                  ),
                                  const SizedBox(height: 8),
                                  StatefulBuilder(
                                    builder: (context, setState) => DropdownButtonFormField<String>(
                                      value: selectedType,
                                      onChanged: (value) {
                                        setState(() => selectedType = value!);
                                      },
                                      decoration: InputDecoration(
                                        border: OutlineInputBorder(
                                          borderRadius: BorderRadius.circular(8),
                                        ),
                                        contentPadding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                                      ),
                                      items: ['text', 'audio', 'video'].map((type) => DropdownMenuItem(
                                        value: type,
                                        child: Text(type.toUpperCase()),
                                      )).toList(),
                                    ),
                                  ),
                                ],
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 16),

                        // Description
                        _buildFormField(
                          'Description',
                          descriptionController,
                          'Brief description of the story...',
                          maxLines: 2,
                          required: true,
                        ),
                        const SizedBox(height: 16),

                        // Author Information Row
                        Row(
                          children: [
                            Expanded(
                              child: _buildFormField(
                                'Author Name',
                                nameController,
                                'Enter author name',
                                required: true,
                              ),
                            ),
                            const SizedBox(width: 16),
                            Expanded(
                              child: _buildFormField(
                                'Country',
                                countryController,
                                'Enter author country',
                                required: true,
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 16),

                        // Background
                        _buildFormField(
                          'Background',
                          backgroundController,
                          'Author\'s background before Islam...',
                          maxLines: 3,
                          required: true,
                        ),
                        const SizedBox(height: 16),

                        // Journey to Islam
                        _buildFormField(
                          'Journey to Islam',
                          journeyController,
                          'How they discovered and embraced Islam...',
                          maxLines: 3,
                          required: true,
                        ),
                        const SizedBox(height: 16),

                        // After Islam
                        _buildFormField(
                          'After Islam',
                          afterIslamController,
                          'Life after accepting Islam...',
                          maxLines: 3,
                          required: true,
                        ),
                        const SizedBox(height: 16),

                        // Quote and Tags Row
                        Row(
                          children: [
                            Expanded(
                              flex: 2,
                              child: _buildFormField(
                                'Inspirational Quote',
                                quoteController,
                                'A meaningful quote from the story',
                                required: true,
                              ),
                            ),
                            const SizedBox(width: 16),
                            Expanded(
                              child: _buildFormField(
                                'Tags',
                                tagsController,
                                'e.g. conversion, faith, journey',
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 16),

                        // Media Upload Section (if not text)
                        StatefulBuilder(
                          builder: (context, setState) => selectedType != 'text'
                            ? Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  const Text(
                                    'Upload Media',
                                    style: TextStyle(
                                      fontSize: 14,
                                      fontWeight: FontWeight.w500,
                                    ),
                                  ),
                                  const SizedBox(height: 8),
                                  Container(
                                    width: double.infinity,
                                    height: 120,
                                    decoration: BoxDecoration(
                                      border: Border.all(
                                        color: const Color(0xFFD1D5DB),
                                        style: BorderStyle.solid,
                                        width: 2,
                                      ),
                                      borderRadius: BorderRadius.circular(8),
                                    ),
                                    child: InkWell(
                                      onTap: () => _showSnackbar('File upload functionality would be implemented here'),
                                      child: Column(
                                        mainAxisAlignment: MainAxisAlignment.center,
                                        children: [
                                          Icon(
                                            Icons.cloud_upload_outlined,
                                            size: 48,
                                            color: Colors.grey.shade400,
                                          ),
                                          const SizedBox(height: 8),
                                          Text(
                                            'Click to upload or drag and drop your ${selectedType} file',
                                            style: TextStyle(
                                              fontSize: 14,
                                              color: Colors.grey.shade600,
                                            ),
                                            textAlign: TextAlign.center,
                                          ),
                                        ],
                                      ),
                                    ),
                                  ),
                                  const SizedBox(height: 16),
                                ],
                              )
                            : const SizedBox.shrink(),
                        ),
                      ],
                    ),
                  ),
                ),
              ),

              // Footer Actions
              Container(
                padding: const EdgeInsets.all(20),
                decoration: const BoxDecoration(
                  border: Border(top: BorderSide(color: Color(0xFFE5E7EB))),
                ),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.end,
                  children: [
                    OutlinedButton(
                      onPressed: () => Navigator.pop(context),
                      child: const Text('Cancel'),
                    ),
                    const SizedBox(width: 12),
                    ElevatedButton(
                      onPressed: () {
                        if (formKey.currentState!.validate()) {
                          // Here you would typically create a new story
                          final newStory = Story(
                            id: DateTime.now().millisecondsSinceEpoch.toString(),
                            title: titleController.text,
                            description: descriptionController.text,
                            background: backgroundController.text,
                            journeyToIslam: journeyController.text,
                            afterIslam: afterIslamController.text,
                            type: selectedType,
                            mediaUrl: null, // Would be set after file upload
                            quote: quoteController.text,
                            saveCount: '0',
                            likeCount: '0',
                            views: '0',
                            name: nameController.text,
                            country: countryController.text,
                            tags: tagsController.text.split(',').map((e) => e.trim()).where((e) => e.isNotEmpty).toList(),
                            createdAt: DateTime.now(),
                          );

                          Navigator.pop(context);
                          _showSnackbar('Story "${newStory.title}" created successfully');
                        }
                      },
                      style: ElevatedButton.styleFrom(
                        backgroundColor: islamicGreen600,
                        foregroundColor: Colors.white,
                        padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 12),
                      ),
                      child: const Text(
                        'Create Story',
                        style: TextStyle(fontWeight: FontWeight.w500),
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

  void _showEditStoryDialog(Story story) {
    final titleController = TextEditingController(text: story.title);
    final descriptionController = TextEditingController(text: story.description);
    final backgroundController = TextEditingController(text: story.background);
    final journeyController = TextEditingController(text: story.journeyToIslam);
    final afterIslamController = TextEditingController(text: story.afterIslam);
    final quoteController = TextEditingController(text: story.quote);
    final nameController = TextEditingController(text: story.name);
    final countryController = TextEditingController(text: story.country);
    final tagsController = TextEditingController(text: story.tags.join(', '));

    String selectedType = story.type;
    final formKey = GlobalKey<FormState>();

    showDialog(
      context: context,
      builder: (context) => Dialog(
        child: Container(
          constraints: BoxConstraints(
            maxHeight: MediaQuery.of(context).size.height * 0.9,
            maxWidth: 600,
          ),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              // Header
              Container(
                padding: const EdgeInsets.all(20),
                decoration: const BoxDecoration(
                  border: Border(bottom: BorderSide(color: Color(0xFFE5E7EB))),
                ),
                child: Row(
                  children: [
                    const Expanded(
                      child: Text(
                        'Edit Story',
                        style: TextStyle(
                          fontSize: 18,
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                    ),
                    IconButton(
                      onPressed: () => Navigator.pop(context),
                      icon: const Icon(Icons.close),
                    ),
                  ],
                ),
              ),

              // Form Content
              Expanded(
                child: SingleChildScrollView(
                  padding: const EdgeInsets.all(20),
                  child: Form(
                    key: formKey,
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        // Title and Type Row
                        Row(
                          children: [
                            Expanded(
                              flex: 2,
                              child: _buildFormField(
                                'Story Title',
                                titleController,
                                'Enter story title',
                                required: true,
                              ),
                            ),
                            const SizedBox(width: 16),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  const Text(
                                    'Media Type',
                                    style: TextStyle(
                                      fontSize: 14,
                                      fontWeight: FontWeight.w500,
                                    ),
                                  ),
                                  const SizedBox(height: 8),
                                  StatefulBuilder(
                                    builder: (context, setState) => DropdownButtonFormField<String>(
                                      value: selectedType,
                                      onChanged: (value) {
                                        setState(() => selectedType = value!);
                                      },
                                      decoration: InputDecoration(
                                        border: OutlineInputBorder(
                                          borderRadius: BorderRadius.circular(8),
                                        ),
                                        contentPadding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                                      ),
                                      items: ['text', 'audio', 'video'].map((type) => DropdownMenuItem(
                                        value: type,
                                        child: Text(type.toUpperCase()),
                                      )).toList(),
                                    ),
                                  ),
                                ],
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 16),

                        // Description
                        _buildFormField(
                          'Description',
                          descriptionController,
                          'Brief description of the story...',
                          maxLines: 2,
                          required: true,
                        ),
                        const SizedBox(height: 16),

                        // Author Information Row
                        Row(
                          children: [
                            Expanded(
                              child: _buildFormField(
                                'Author Name',
                                nameController,
                                'Enter author name',
                                required: true,
                              ),
                            ),
                            const SizedBox(width: 16),
                            Expanded(
                              child: _buildFormField(
                                'Country',
                                countryController,
                                'Enter author country',
                                required: true,
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 16),

                        // Background
                        _buildFormField(
                          'Background',
                          backgroundController,
                          'Author\'s background before Islam...',
                          maxLines: 3,
                          required: true,
                        ),
                        const SizedBox(height: 16),

                        // Journey to Islam
                        _buildFormField(
                          'Journey to Islam',
                          journeyController,
                          'How they discovered and embraced Islam...',
                          maxLines: 3,
                          required: true,
                        ),
                        const SizedBox(height: 16),

                        // After Islam
                        _buildFormField(
                          'After Islam',
                          afterIslamController,
                          'Life after accepting Islam...',
                          maxLines: 3,
                          required: true,
                        ),
                        const SizedBox(height: 16),

                        // Quote and Tags Row
                        Row(
                          children: [
                            Expanded(
                              flex: 2,
                              child: _buildFormField(
                                'Inspirational Quote',
                                quoteController,
                                'A meaningful quote from the story',
                                required: true,
                              ),
                            ),
                            const SizedBox(width: 16),
                            Expanded(
                              child: _buildFormField(
                                'Tags',
                                tagsController,
                                'e.g. conversion, faith, journey',
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 16),

                        // Media Upload Section (if not text)
                        StatefulBuilder(
                          builder: (context, setState) => selectedType != 'text'
                            ? Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  const Text(
                                    'Upload Media',
                                    style: TextStyle(
                                      fontSize: 14,
                                      fontWeight: FontWeight.w500,
                                    ),
                                  ),
                                  const SizedBox(height: 8),
                                  Container(
                                    width: double.infinity,
                                    height: 120,
                                    decoration: BoxDecoration(
                                      border: Border.all(
                                        color: const Color(0xFFD1D5DB),
                                        style: BorderStyle.solid,
                                        width: 2,
                                      ),
                                      borderRadius: BorderRadius.circular(8),
                                    ),
                                    child: InkWell(
                                      onTap: () => _showSnackbar('File upload functionality would be implemented here'),
                                      child: Column(
                                        mainAxisAlignment: MainAxisAlignment.center,
                                        children: [
                                          Icon(
                                            Icons.cloud_upload_outlined,
                                            size: 48,
                                            color: Colors.grey.shade400,
                                          ),
                                          const SizedBox(height: 8),
                                          Text(
                                            'Click to upload or drag and drop your ${selectedType} file',
                                            style: TextStyle(
                                              fontSize: 14,
                                              color: Colors.grey.shade600,
                                            ),
                                            textAlign: TextAlign.center,
                                          ),
                                          if (story.mediaUrl != null) ...[
                                            const SizedBox(height: 8),
                                            Text(
                                              'Current file: ${story.mediaUrl!.split('/').last}',
                                              style: TextStyle(
                                                fontSize: 12,
                                                color: islamicGreen600,
                                                fontWeight: FontWeight.w500,
                                              ),
                                            ),
                                          ],
                                        ],
                                      ),
                                    ),
                                  ),
                                  const SizedBox(height: 16),
                                ],
                              )
                            : const SizedBox.shrink(),
                        ),
                      ],
                    ),
                  ),
                ),
              ),

              // Footer Actions
              Container(
                padding: const EdgeInsets.all(20),
                decoration: const BoxDecoration(
                  border: Border(top: BorderSide(color: Color(0xFFE5E7EB))),
                ),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.end,
                  children: [
                    OutlinedButton(
                      onPressed: () => Navigator.pop(context),
                      child: const Text('Cancel'),
                    ),
                    const SizedBox(width: 12),
                    ElevatedButton(
                      onPressed: () {
                        if (formKey.currentState!.validate()) {
                          // Here you would typically update the story
                          final updatedStory = Story(
                            id: story.id,
                            title: titleController.text,
                            description: descriptionController.text,
                            background: backgroundController.text,
                            journeyToIslam: journeyController.text,
                            afterIslam: afterIslamController.text,
                            type: selectedType,
                            mediaUrl: story.mediaUrl,
                            quote: quoteController.text,
                            saveCount: story.saveCount,
                            likeCount: story.likeCount,
                            views: story.views,
                            name: nameController.text,
                            country: countryController.text,
                            tags: tagsController.text.split(',').map((e) => e.trim()).where((e) => e.isNotEmpty).toList(),
                            createdAt: story.createdAt,
                          );

                          Navigator.pop(context);
                          _showSnackbar('Story "${updatedStory.title}" updated successfully');
                        }
                      },
                      style: ElevatedButton.styleFrom(
                        backgroundColor: islamicGreen600,
                        foregroundColor: Colors.white,
                        padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 12),
                      ),
                      child: const Text(
                        'Update Story',
                        style: TextStyle(fontWeight: FontWeight.w500),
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

  Widget _buildFormField(
    String label,
    TextEditingController controller,
    String hint, {
    int maxLines = 1,
    bool required = false,
  }) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        RichText(
          text: TextSpan(
            text: label,
            style: const TextStyle(
              fontSize: 14,
              fontWeight: FontWeight.w500,
              color: Colors.black,
            ),
            children: required ? [
              const TextSpan(
                text: ' *',
                style: TextStyle(color: Colors.red),
              ),
            ] : [],
          ),
        ),
        const SizedBox(height: 8),
        TextFormField(
          controller: controller,
          maxLines: maxLines,
          decoration: InputDecoration(
            hintText: hint,
            border: OutlineInputBorder(
              borderRadius: BorderRadius.circular(8),
              borderSide: const BorderSide(color: Color(0xFFD1D5DB)),
            ),
            enabledBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(8),
              borderSide: const BorderSide(color: Color(0xFFD1D5DB)),
            ),
            focusedBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(8),
              borderSide: BorderSide(color: islamicGreen600),
            ),
            errorBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(8),
              borderSide: const BorderSide(color: Colors.red),
            ),
            contentPadding: const EdgeInsets.symmetric(horizontal: 12, vertical: 12),
          ),
          validator: required ? (value) {
            if (value == null || value.trim().isEmpty) {
              return '$label is required';
            }
            return null;
          } : null,
        ),
      ],
    );
  }

  void _showDeleteConfirmation(Story story) {
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Delete Story'),
        content: Text('Are you sure you want to delete "${story.title}"? This action cannot be undone.'),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('Cancel'),
          ),
          ElevatedButton(
            onPressed: () {
              Navigator.pop(context);
              _showSnackbar('Story deleted successfully');
            },
            style: ElevatedButton.styleFrom(
              backgroundColor: Colors.red,
              foregroundColor: Colors.white,
            ),
            child: const Text('Delete'),
          ),
        ],
      ),
    );
  }

  void _showSnackbar(String message) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(message),
        backgroundColor: islamicGreen600,
      ),
    );
  }

  String _formatDate(DateTime date) {
    return '${date.month}/${date.day}/${date.year}';
  }
}
