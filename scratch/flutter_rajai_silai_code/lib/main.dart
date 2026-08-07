import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

void main() {
  runApp(const RajaiSilaiApp());
}

class RajaiSilaiApp extends StatelessWidget {
  const RajaiSilaiApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Rajai Silai Pro',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFFFF9900),
          primary: const Color(0xFFFF9900),
          secondary: const Color(0xFF131921),
        ),
        textTheme: GoogleFonts.plusJakartaSansTextTheme(
          Theme.of(context).textTheme,
        ),
        useMaterial3: true,
      ),
      home: const MainNavigationScreen(),
    );
  }
}

class MainNavigationScreen extends StatefulWidget {
  const MainNavigationScreen({super.key});

  @override
  State<MainNavigationScreen> createState() => _MainNavigationScreenState();
}

class _MainNavigationScreenState extends State<MainNavigationScreen> {
  int _selectedIndex = 0;

  final List<Widget> _screens = [
    const CustomerAllInOneScreen(),
    const KarigarTrackerScreen(),
    const AdminDashboardScreen(),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: IndexedStack(
        index: _selectedIndex,
        children: _screens,
      ),
      bottomNavigationBar: NavigationBar(
        selectedIndex: _selectedIndex,
        onDestinationSelected: (index) {
          setState(() {
            _selectedIndex = index;
          });
        },
        destinations: const [
          NavigationDestination(
            icon: Icon(Icons.shopping_bag_outlined),
            selectedIcon: Icon(Icons.shopping_bag, color: Color(0xFFFF9900)),
            label: 'Customer App',
          ),
          NavigationDestination(
            icon: Icon(Icons.handyman_outlined),
            selectedIcon: Icon(Icons.handyman, color: Color(0xFFFF9900)),
            label: 'Karigar App',
          ),
          NavigationDestination(
            icon: Icon(Icons.admin_panel_settings_outlined),
            selectedIcon: Icon(Icons.admin_panel_settings, color: Color(0xFFFF9900)),
            label: 'Admin Panel',
          ),
        ],
      ),
    );
  }
}

// 1. CUSTOMER ALL-IN-ONE SCREEN
class CustomerAllInOneScreen extends StatefulWidget {
  const CustomerAllInOneScreen({super.key});

  @override
  State<CustomerAllInOneScreen> createState() => _CustomerAllInOneScreenState();
}

class _CustomerAllInOneScreenState extends State<CustomerAllInOneScreen> {
  String _selectedType = 'double';
  int _unitPrice = 300;
  int _quantity = 1;

  void _selectVariant(String type, int price) {
    setState(() {
      _selectedType = type;
      _unitPrice = price;
    });
  }

  @override
  Widget build(BuildContext context) {
    int totalPrice = _unitPrice * _quantity;

    return Scaffold(
      appBar: AppBar(
        backgroundColor: const Color(0xFF232F3E),
        foregroundColor: Colors.white,
        title: const Text('Rajai Silai Pro', style: TextStyle(fontWeight: FontWeight.bold)),
        actions: [
          IconButton(
            icon: const Badge(label: Text('1'), child: Icon(Icons.shopping_cart)),
            onPressed: () {},
          ),
        ],
      ),
      body: SingleChildScrollView(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // 4-Image Banner Carousel
            SizedBox(
              height: 220,
              child: PageView(
                children: [
                  Image.network('https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800', fit: BoxFit.cover),
                  Image.network('https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800', fit: BoxFit.cover),
                ],
              ),
            ),
            Padding(
              padding: const EdgeInsets.all(16.0),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('Premium Rajai Silai', style: TextStyle(fontSize: 22, fontWeight: FontWeight.bold)),
                  const Text('Custom Heavy Winter Quilt Hand Stitching with Free Doorstep Pickup', style: TextStyle(color: Colors.grey, fontSize: 12)),
                  const Divider(height: 24),
                  
                  const Text('Select Rajai Size / Type:', style: TextStyle(fontWeight: FontWeight.bold)),
                  const SizedBox(height: 8),

                  // One-Page Selector Chips
                  Row(
                    children: [
                      _buildChip('Single (₹200)', 'single', 200),
                      const SizedBox(width: 8),
                      _buildChip('Double (₹300)', 'double', 300),
                      const SizedBox(width: 8),
                      _buildChip('Urgent (₹399)', 'urgent', 399),
                    ],
                  ),
                  const SizedBox(height: 16),

                  // Price Box
                  Container(
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: Colors.grey.shade100,
                      borderRadius: BorderRadius.circular(8),
                    ),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text('Total Payable: ₹$totalPrice', style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: Colors.red)),
                        Row(
                          children: [
                            IconButton(onPressed: () => setState(() => _quantity = _quantity > 1 ? _quantity - 1 : 1), icon: const Icon(Icons.remove_circle_outline)),
                            Text('$_quantity', style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
                            IconButton(onPressed: () => setState(() => _quantity++), icon: const Icon(Icons.add_circle_outline)),
                          ],
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 20),

                  ElevatedButton.icon(
                    style: ElevatedButton.styleFrom(
                      backgroundColor: const Color(0xFFFFA41C),
                      foregroundColor: Colors.black,
                      minimumSize: const Size.fromHeight(50),
                    ),
                    onPressed: () {
                      ScaffoldMessenger.of(context).showSnackBar(
                        SnackBar(content: Text('Order Placed for $_selectedType Rajai (Total: ₹$totalPrice)!')),
                      );
                    },
                    icon: const Icon(Icons.bolt),
                    label: const Text('Book Now', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildChip(String label, String value, int price) {
    bool isSelected = _selectedType == value;
    return Expanded(
      child: ChoiceChip(
        label: Text(label, style: TextStyle(fontSize: 11, color: isSelected ? Colors.black : Colors.black87, fontWeight: FontWeight.bold)),
        selected: isSelected,
        selectedColor: const Color(0xFFFF9900),
        onSelected: (_) => _selectVariant(value, price),
      ),
    );
  }
}

// 2. KARIGAR TRACKER SCREEN
class KarigarTrackerScreen extends StatelessWidget {
  const KarigarTrackerScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Karigar Dashboard')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: const [
          Card(
            child: ListTile(
              leading: CircleAvatar(child: Icon(Icons.check)),
              title: Text('Total Stitching Completed'),
              trailing: Text('15 Jobs', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
            ),
          ),
          SizedBox(height: 16),
          Text('Assigned Orders Feed:', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
          Card(
            child: ListTile(
              title: Text('Premium Rajai Silai (#1003)'),
              subtitle: Text('Type: Double (₹300) | Customer: Priya Sharma'),
              trailing: Chip(label: Text('Double'), backgroundColor: Color(0xFFE9D5FF)),
            ),
          ),
        ],
      ),
    );
  }
}

// 3. ADMIN DASHBOARD SCREEN
class AdminDashboardScreen extends StatelessWidget {
  const AdminDashboardScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Admin Dashboard')),
      body: const Center(
        child: Text('Admin Control Panel & Payment Approvals Active'),
      ),
    );
  }
}
