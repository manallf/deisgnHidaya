import 'package:flutter/material.dart';
import 'package:google_maps_flutter/google_maps_flutter.dart';
import 'package:geolocator/geolocator.dart';
import 'package:url_launcher/url_launcher.dart';
import 'dart:async';
import 'dart:math';

class NearbyMosquesPage extends StatefulWidget {
  const NearbyMosquesPage({Key? key}) : super(key: key);

  @override
  State<NearbyMosquesPage> createState() => _NearbyMosquesPageState();
}

class _NearbyMosquesPageState extends State<NearbyMosquesPage>
    with TickerProviderStateMixin {
  late GoogleMapController _mapController;
  late AnimationController _animationController;
  late AnimationController _bottomSheetController;
  late Animation<double> _slideAnimation;
  late Animation<double> _fadeAnimation;
  
  // Islamic Color Palette matching Hidaya app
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

  LatLng _currentLocation = const LatLng(21.4225, 39.8262); // Makkah default
  Set<Marker> _markers = {};
  Mosque? _selectedMosque;
  bool _showBottomSheet = false;
  bool _isLoading = true;

  // Mock mosque data - in real app, this would come from API
  final List<Mosque> _mosques = [
    Mosque(
      id: '1',
      name: 'Masjid Al-Haram',
      address: 'Makkah Al Mukarramah, Saudi Arabia',
      location: const LatLng(21.4225, 39.8262),
      distance: 0.0,
    ),
    Mosque(
      id: '2',
      name: 'Masjid An-Nabawi',
      address: 'Medina, Saudi Arabia',
      location: const LatLng(24.4672, 39.6142),
      distance: 358.2,
    ),
    Mosque(
      id: '3',
      name: 'Al-Quba Mosque',
      address: 'Medina, Saudi Arabia',
      location: const LatLng(24.4370, 39.6184),
      distance: 362.1,
    ),
    Mosque(
      id: '4',
      name: 'Masjid Al-Qiblatayn',
      address: 'Medina, Saudi Arabia',
      location: const LatLng(24.4819, 39.5951),
      distance: 365.8,
    ),
    Mosque(
      id: '5',
      name: 'King Fahd Mosque',
      address: 'Jeddah, Saudi Arabia',
      location: const LatLng(21.5433, 39.1728),
      distance: 65.3,
    ),
  ];

  @override
  void initState() {
    super.initState();
    _initializeAnimations();
    _getCurrentLocation();
    _createMarkers();
  }

  void _initializeAnimations() {
    _animationController = AnimationController(
      duration: const Duration(milliseconds: 600),
      vsync: this,
    );

    _bottomSheetController = AnimationController(
      duration: const Duration(milliseconds: 400),
      vsync: this,
    );

    _slideAnimation = Tween<double>(
      begin: 1.0,
      end: 0.0,
    ).animate(CurvedAnimation(
      parent: _bottomSheetController,
      curve: Curves.easeOutCubic,
    ));

    _fadeAnimation = Tween<double>(
      begin: 0.0,
      end: 1.0,
    ).animate(CurvedAnimation(
      parent: _bottomSheetController,
      curve: Curves.easeInOut,
    ));

    _animationController.forward();
  }

  Future<void> _getCurrentLocation() async {
    try {
      LocationPermission permission = await Geolocator.checkPermission();
      if (permission == LocationPermission.denied) {
        permission = await Geolocator.requestPermission();
      }

      if (permission == LocationPermission.whileInUse ||
          permission == LocationPermission.always) {
        Position position = await Geolocator.getCurrentPosition(
          desiredAccuracy: LocationAccuracy.high,
        );
        
        setState(() {
          _currentLocation = LatLng(position.latitude, position.longitude);
          _isLoading = false;
        });
        
        _updateDistances();
        _createMarkers();
      } else {
        setState(() => _isLoading = false);
      }
    } catch (e) {
      setState(() => _isLoading = false);
    }
  }

  void _updateDistances() {
    for (var mosque in _mosques) {
      double distance = Geolocator.distanceBetween(
        _currentLocation.latitude,
        _currentLocation.longitude,
        mosque.location.latitude,
        mosque.location.longitude,
      ) / 1000; // Convert to kilometers
      mosque.distance = distance;
    }
    
    // Sort mosques by distance
    _mosques.sort((a, b) => a.distance.compareTo(b.distance));
  }

  void _createMarkers() {
    _markers.clear();
    
    // Add current location marker
    _markers.add(
      Marker(
        markerId: const MarkerId('current_location'),
        position: _currentLocation,
        icon: BitmapDescriptor.defaultMarkerWithHue(BitmapDescriptor.hueBlue),
        infoWindow: const InfoWindow(title: 'Your Location'),
      ),
    );

    // Add mosque markers
    for (var mosque in _mosques) {
      _markers.add(
        Marker(
          markerId: MarkerId(mosque.id),
          position: mosque.location,
          icon: BitmapDescriptor.defaultMarkerWithHue(BitmapDescriptor.hueGreen),
          infoWindow: InfoWindow(
            title: mosque.name,
            snippet: mosque.address,
          ),
          onTap: () => _onMosqueMarkerTapped(mosque),
        ),
      );
    }
    
    setState(() {});
  }

  void _onMosqueMarkerTapped(Mosque mosque) {
    setState(() {
      _selectedMosque = mosque;
      _showBottomSheet = true;
    });
    _bottomSheetController.forward();
  }

  void _hideBottomSheet() {
    _bottomSheetController.reverse().then((_) {
      setState(() {
        _showBottomSheet = false;
        _selectedMosque = null;
      });
    });
  }

  void _recenterMap() async {
    await _getCurrentLocation();
    _mapController.animateCamera(
      CameraUpdate.newCameraPosition(
        CameraPosition(
          target: _currentLocation,
          zoom: 14.0,
        ),
      ),
    );
  }

  void _openDirections(Mosque mosque) async {
    final url = 'https://www.google.com/maps/dir/?api=1&destination=${mosque.location.latitude},${mosque.location.longitude}&travelmode=driving';
    if (await canLaunch(url)) {
      await launch(url);
    }
  }

  @override
  void dispose() {
    _animationController.dispose();
    _bottomSheetController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: islamicCream,
      appBar: AppBar(
        title: const Text(
          'Nearby Mosques',
          style: TextStyle(
            fontWeight: FontWeight.bold,
            color: islamicWhite,
          ),
        ),
        backgroundColor: islamicGreen600,
        elevation: 0,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back, color: islamicWhite),
          onPressed: () => Navigator.of(context).pop(),
        ),
      ),
      body: Stack(
        children: [
          // Google Map
          AnimatedBuilder(
            animation: _animationController,
            builder: (context, child) {
              return Transform.scale(
                scale: _animationController.value,
                child: _isLoading
                    ? _buildLoadingIndicator()
                    : GoogleMap(
                        initialCameraPosition: CameraPosition(
                          target: _currentLocation,
                          zoom: 14.0,
                        ),
                        markers: _markers,
                        onMapCreated: (GoogleMapController controller) {
                          _mapController = controller;
                        },
                        myLocationEnabled: true,
                        myLocationButtonEnabled: false,
                        compassEnabled: true,
                        mapToolbarEnabled: false,
                        zoomControlsEnabled: false,
                        style: _getMapStyle(),
                      ),
              );
            },
          ),

          // GPS Re-center Button
          Positioned(
            top: 16,
            right: 16,
            child: AnimatedBuilder(
              animation: _animationController,
              builder: (context, child) {
                return Transform.scale(
                  scale: _animationController.value,
                  child: Container(
                    decoration: BoxDecoration(
                      color: islamicWhite,
                      borderRadius: BorderRadius.circular(25),
                      boxShadow: [
                        BoxShadow(
                          color: Colors.black.withOpacity(0.2),
                          blurRadius: 8,
                          offset: const Offset(0, 2),
                        ),
                      ],
                    ),
                    child: Material(
                      color: Colors.transparent,
                      child: InkWell(
                        borderRadius: BorderRadius.circular(25),
                        onTap: _recenterMap,
                        child: Container(
                          width: 50,
                          height: 50,
                          decoration: BoxDecoration(
                            borderRadius: BorderRadius.circular(25),
                          ),
                          child: Icon(
                            Icons.my_location,
                            color: islamicGreen600,
                            size: 24,
                          ),
                        ),
                      ),
                    ),
                  ),
                );
              },
            ),
          ),

          // Bottom Sheet
          if (_showBottomSheet && _selectedMosque != null)
            AnimatedBuilder(
              animation: _slideAnimation,
              builder: (context, child) {
                return Transform.translate(
                  offset: Offset(
                    0,
                    MediaQuery.of(context).size.height * 0.4 * _slideAnimation.value,
                  ),
                  child: Align(
                    alignment: Alignment.bottomCenter,
                    child: Container(
                      height: MediaQuery.of(context).size.height * 0.4,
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
                      child: _buildBottomSheetContent(),
                    ),
                  ),
                );
              },
            ),
        ],
      ),
    );
  }

  Widget _buildLoadingIndicator() {
    return Container(
      color: islamicCream,
      child: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: islamicGreen500,
                borderRadius: BorderRadius.circular(50),
              ),
              child: const Text(
                '🕌',
                style: TextStyle(fontSize: 32),
              ),
            ),
            const SizedBox(height: 24),
            CircularProgressIndicator(
              valueColor: AlwaysStoppedAnimation<Color>(islamicGreen500),
            ),
            const SizedBox(height: 16),
            Text(
              'Finding nearby mosques...',
              style: TextStyle(
                fontSize: 16,
                color: islamicGreen700,
                fontWeight: FontWeight.w500,
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildBottomSheetContent() {
    if (_selectedMosque == null) return const SizedBox.shrink();

    return AnimatedBuilder(
      animation: _fadeAnimation,
      builder: (context, child) {
        return Opacity(
          opacity: _fadeAnimation.value,
          child: Column(
            children: [
              // Handle bar
              Container(
                margin: const EdgeInsets.symmetric(vertical: 12),
                width: 40,
                height: 4,
                decoration: BoxDecoration(
                  color: islamicGreen200,
                  borderRadius: BorderRadius.circular(2),
                ),
              ),

              // Header with close button
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 20),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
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
                        Text(
                          'Mosque Details',
                          style: TextStyle(
                            fontSize: 18,
                            fontWeight: FontWeight.bold,
                            color: islamicGreen800,
                          ),
                        ),
                      ],
                    ),
                    GestureDetector(
                      onTap: _hideBottomSheet,
                      child: Container(
                        padding: const EdgeInsets.all(8),
                        decoration: BoxDecoration(
                          color: islamicGreen50,
                          borderRadius: BorderRadius.circular(20),
                        ),
                        child: Icon(
                          Icons.close,
                          color: islamicGreen600,
                          size: 20,
                        ),
                      ),
                    ),
                  ],
                ),
              ),

              const SizedBox(height: 20),

              // Mosque Information
              Expanded(
                child: Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 20),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      // Mosque Name
                      Text(
                        _selectedMosque!.name,
                        style: TextStyle(
                          fontSize: 22,
                          fontWeight: FontWeight.bold,
                          color: islamicGreen800,
                        ),
                      ),
                      const SizedBox(height: 8),

                      // Address
                      Row(
                        children: [
                          Icon(
                            Icons.location_on_outlined,
                            color: islamicGreen500,
                            size: 16,
                          ),
                          const SizedBox(width: 8),
                          Expanded(
                            child: Text(
                              _selectedMosque!.address,
                              style: TextStyle(
                                fontSize: 14,
                                color: islamicGreen600,
                              ),
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 12),

                      // Distance
                      Container(
                        padding: const EdgeInsets.symmetric(
                          horizontal: 12,
                          vertical: 6,
                        ),
                        decoration: BoxDecoration(
                          color: islamicGreen50,
                          borderRadius: BorderRadius.circular(20),
                        ),
                        child: Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            Icon(
                              Icons.near_me_outlined,
                              color: islamicGreen600,
                              size: 16,
                            ),
                            const SizedBox(width: 6),
                            Text(
                              '${_selectedMosque!.distance.toStringAsFixed(1)} km away',
                              style: TextStyle(
                                fontSize: 14,
                                fontWeight: FontWeight.w600,
                                color: islamicGreen700,
                              ),
                            ),
                          ],
                        ),
                      ),

                      const SizedBox(height: 24),

                      // Prayer Times Section
                      Container(
                        padding: const EdgeInsets.all(16),
                        decoration: BoxDecoration(
                          color: islamicGreen50,
                          borderRadius: BorderRadius.circular(12),
                        ),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              'Next Prayer Time',
                              style: TextStyle(
                                fontSize: 14,
                                fontWeight: FontWeight.w600,
                                color: islamicGreen700,
                              ),
                            ),
                            const SizedBox(height: 8),
                            Row(
                              children: [
                                Text(
                                  'Maghrib',
                                  style: TextStyle(
                                    fontSize: 16,
                                    fontWeight: FontWeight.bold,
                                    color: islamicGreen800,
                                  ),
                                ),
                                const Spacer(),
                                Text(
                                  '6:42 PM',
                                  style: TextStyle(
                                    fontSize: 16,
                                    fontWeight: FontWeight.bold,
                                    color: islamicGreen800,
                                  ),
                                ),
                              ],
                            ),
                          ],
                        ),
                      ),

                      const Spacer(),

                      // Get Directions Button
                      SizedBox(
                        width: double.infinity,
                        child: ElevatedButton.icon(
                          onPressed: () => _openDirections(_selectedMosque!),
                          icon: const Icon(Icons.directions, size: 20),
                          label: const Text(
                            'Get Directions',
                            style: TextStyle(
                              fontSize: 16,
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                          style: ElevatedButton.styleFrom(
                            backgroundColor: islamicGreen600,
                            foregroundColor: islamicWhite,
                            padding: const EdgeInsets.symmetric(vertical: 16),
                            shape: RoundedRectangleBorder(
                              borderRadius: BorderRadius.circular(12),
                            ),
                            elevation: 2,
                          ),
                        ),
                      ),

                      const SizedBox(height: 20),
                    ],
                  ),
                ),
              ),
            ],
          ),
        );
      },
    );
  }

  String _getMapStyle() {
    return '''
    [
      {
        "featureType": "all",
        "elementType": "geometry",
        "stylers": [{"color": "#f5f5f5"}]
      },
      {
        "featureType": "water",
        "elementType": "geometry",
        "stylers": [{"color": "#c9e7f0"}]
      },
      {
        "featureType": "road",
        "elementType": "geometry",
        "stylers": [{"color": "#ffffff"}]
      }
    ]
    ''';
  }
}

class Mosque {
  final String id;
  final String name;
  final String address;
  final LatLng location;
  double distance;

  Mosque({
    required this.id,
    required this.name,
    required this.address,
    required this.location,
    required this.distance,
  });
}
