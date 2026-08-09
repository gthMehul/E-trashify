/**
 * E-Trashify Database Service
 * Client-Side LocalStorage Data Management with Auto-Seeding
 */

const STORAGE_KEYS = {
  USERS: 'etrashify_users',
  CURRENT_USER: 'etrashify_current_user',
  DUMP_YARDS: 'etrashify_dump_yards',
  LISTINGS: 'etrashify_listings',
  REWARDS: 'etrashify_rewards',
  TRANSACTIONS: 'etrashify_transactions',
  DISPOSALS: 'etrashify_disposals'
};

// Initial Seed Data
const DEFAULT_SEED_DATA = {
  dumpYards: [
    {
      id: "yard_1",
      name: "EcoRecycle Tech Center",
      address: "104 Tech Boulevard, Metro District",
      lat: 28.6139,
      lng: 77.2090,
      phone: "+1 (555) 234-5678",
      email: "contact@ecorecycletech.org",
      hours: "Mon-Sat: 08:00 AM - 07:00 PM",
      acceptedMaterials: ["Laptops", "Smartphones", "Batteries", "Circuit Boards", "Monitors"],
      rating: 4.9,
      totalRecycledTons: 142.5
    },
    {
      id: "yard_2",
      name: "GreenEarth E-Waste Hub",
      address: "45 Circular Avenue, Industrial Zone",
      lat: 28.6250,
      lng: 77.2180,
      phone: "+1 (555) 345-6789",
      email: "info@greenearthhub.com",
      hours: "Mon-Sun: 09:00 AM - 06:00 PM",
      acceptedMaterials: ["Large Appliances", "Televisions", "Batteries", "Cable Wires"],
      rating: 4.7,
      totalRecycledTons: 210.8
    },
    {
      id: "yard_3",
      name: "CleanVolt Battery & Mobile Depot",
      address: "88 Electric Way, North Park",
      lat: 28.6050,
      lng: 77.1950,
      phone: "+1 (555) 456-7890",
      email: "recycle@cleanvolt.io",
      hours: "Tue-Sun: 10:00 AM - 08:00 PM",
      acceptedMaterials: ["Batteries", "Smartphones", "Audio Gear", "Power Banks"],
      rating: 4.8,
      totalRecycledTons: 85.3
    },
    {
      id: "yard_4",
      name: "CyberDump Safe Recycling Yard",
      address: "12 Innovation Road, West End",
      lat: 28.6320,
      lng: 77.1850,
      phone: "+1 (555) 567-8901",
      email: "support@cyberdump.org",
      hours: "Mon-Fri: 08:30 AM - 05:30 PM",
      acceptedMaterials: ["Laptops", "Servers", "Circuit Boards", "Hard Drives", "Printers"],
      rating: 4.6,
      totalRecycledTons: 310.2
    },
    {
      id: "yard_5",
      name: "BioCircuit E-Solvers Facility",
      address: "502 Green Park Ave, South Metro",
      lat: 28.5900,
      lng: 77.2250,
      phone: "+1 (555) 678-9012",
      email: "pickup@biocircuit.org",
      hours: "Mon-Sat: 09:00 AM - 06:30 PM",
      acceptedMaterials: ["Smartphones", "Solar Panels", "Laptops", "Gaming Consoles"],
      rating: 4.9,
      totalRecycledTons: 98.4
    },
    {
      id: "yard_6",
      name: "Apex Electronics Salvage & Recycle",
      address: "71 Heavy Industry Ring, Eastside",
      lat: 28.6410,
      lng: 77.2350,
      phone: "+1 (555) 789-0123",
      email: "salvage@apexelectronics.com",
      hours: "Mon-Sat: 07:00 AM - 06:00 PM",
      acceptedMaterials: ["Large Appliances", "Televisions", "Transformers", "Cable Wires"],
      rating: 4.5,
      totalRecycledTons: 420.0
    }
  ],
  listings: [
    {
      id: "list_1",
      title: "Dell XPS 13 i7 Laptop (Working, Great Condition)",
      description: "Fast Dell XPS 13 with 16GB RAM and 512GB SSD. Minor scratch on bottom case, battery life 85%. Perfect for students or office work.",
      category: "Laptops",
      price: 280,
      isDonation: false,
      condition: "Good",
      location: "Metro District",
      contactInfo: "alex.tech@gmail.com | (555) 987-6543",
      imageUrl: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80",
      status: "Available",
      createdAt: "2026-08-05"
    },
    {
      id: "list_2",
      title: "Sony WH-1000XM4 Noise Canceling Headphones",
      description: "Slightly used Sony headphones. Audio quality is crystal clear. Comes with original carrying case and USB-C cable.",
      category: "Audio Gear",
      price: 120,
      isDonation: false,
      condition: "Like New",
      location: "West End",
      contactInfo: "sarah.music@yahoo.com",
      imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
      status: "Available",
      createdAt: "2026-08-06"
    },
    {
      id: "list_3",
      title: "Mechanical Keyboard & Gaming Mouse Setup",
      description: "RGB Cherry MX Red mechanical keyboard paired with Logitech G502 gaming mouse. Giving away for free to someone in need!",
      category: "Gaming Accessories",
      price: 0,
      isDonation: true,
      condition: "Fair",
      location: "North Park",
      contactInfo: "gamer_eco@outlook.com",
      imageUrl: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80",
      status: "Available",
      createdAt: "2026-08-07"
    },
    {
      id: "list_4",
      title: "Samsung Galaxy Tab S7 128GB with S-Pen",
      description: "Great Android tablet for digital drawing and note taking. Includes magnetic case and screen protector.",
      category: "Tablets",
      price: 190,
      isDonation: false,
      condition: "Like New",
      location: "South Metro",
      contactInfo: "art_tablet@gmail.com",
      imageUrl: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80",
      status: "Available",
      createdAt: "2026-08-08"
    },
    {
      id: "list_5",
      title: "Lot of 50 Pin Internal Cables & PC Power Supply",
      description: "Free spare computer parts! Ideal for PC builders, electronics hobbyists, or repair shops.",
      category: "Components",
      price: 0,
      isDonation: true,
      condition: "Parts Only",
      location: "Industrial Zone",
      contactInfo: "hardware_tinker@gmail.com",
      imageUrl: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=600&q=80",
      status: "Available",
      createdAt: "2026-08-09"
    }
  ],
  rewards: [
    {
      id: "rew_1",
      title: "$15 Amazon Eco-Gift Card",
      description: "Digital gift code redeemable for any eco-certified product on Amazon.",
      category: "Gift Card",
      pointCost: 300,
      voucherCodePrefix: "AMZ-ECO-",
      imageUrl: "https://images.unsplash.com/photo-1556742049-0a67daf40954?auto=format&fit=crop&w=400&q=80",
      discountValue: "$15.00"
    },
    {
      id: "rew_2",
      title: "Plant 5 Native Trees Certificate",
      description: "We will plant 5 native trees on your behalf through our verified Reforestation Partner.",
      category: "Sustainability",
      pointCost: 200,
      voucherCodePrefix: "TREE-PLANT-",
      imageUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=400&q=80",
      discountValue: "5 Trees Planted"
    },
    {
      id: "rew_3",
      title: "25% Off GreenTech Certified Refurbished",
      description: "Get 25% off laptops, smartphones, and monitors at GreenTech Refurbished Store.",
      category: "Discount Coupon",
      pointCost: 150,
      voucherCodePrefix: "GREENTECH-25-",
      imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80",
      discountValue: "25% OFF"
    },
    {
      id: "rew_4",
      title: "$25 iFixit Electronics Repair Voucher",
      description: "Voucher valid for repair kits, toolsets, and replacement batteries on iFixit.",
      category: "Repair Credit",
      pointCost: 400,
      voucherCodePrefix: "FIXIT-25-",
      imageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=400&q=80",
      discountValue: "$25.00"
    },
    {
      id: "rew_5",
      title: "Free E-Waste Home Pickup Pass",
      description: "Schedule a free priority home pickup for bulky electronic appliances up to 50kg.",
      category: "Service Pass",
      pointCost: 100,
      voucherCodePrefix: "PICKUP-FREE-",
      imageUrl: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=400&q=80",
      discountValue: "Free Pickup"
    }
  ],
  defaultUser: {
    id: "user_eco_1",
    name: "Eco Pioneer",
    email: "hero@etrashify.org",
    creditPoints: 350,
    totalRecycledKg: 18.5,
    badgeTitle: "Green Champion",
    joinedDate: "2026-06-15"
  },
  initialTransactions: [
    {
      id: "tx_101",
      amount: 150,
      type: "earned",
      description: "Recycled 3.0 kg Laptops & PCB at EcoRecycle Tech Center",
      date: "2026-08-01 14:22"
    },
    {
      id: "tx_102",
      amount: 200,
      type: "earned",
      description: "Recycled 10.0 kg Bulky Appliances at GreenEarth Hub",
      date: "2026-08-04 11:05"
    }
  ],
  initialDisposals: [
    {
      id: "disp_1",
      yardName: "EcoRecycle Tech Center",
      category: "Laptops & Circuit Boards",
      weightKg: 3.0,
      pointsEarned: 150,
      status: "Verified",
      date: "2026-08-01"
    },
    {
      id: "disp_2",
      yardName: "GreenEarth E-Waste Hub",
      category: "Televisions & Cables",
      weightKg: 10.0,
      pointsEarned: 200,
      status: "Verified",
      date: "2026-08-04"
    }
  ]
};

class ETrashifyDB {
  constructor() {
    this.init();
  }

  init() {
    if (!localStorage.getItem(STORAGE_KEYS.DUMP_YARDS)) {
      localStorage.setItem(STORAGE_KEYS.DUMP_YARDS, JSON.stringify(DEFAULT_SEED_DATA.dumpYards));
    }
    if (!localStorage.getItem(STORAGE_KEYS.LISTINGS)) {
      localStorage.setItem(STORAGE_KEYS.LISTINGS, JSON.stringify(DEFAULT_SEED_DATA.listings));
    }
    if (!localStorage.getItem(STORAGE_KEYS.REWARDS)) {
      localStorage.setItem(STORAGE_KEYS.REWARDS, JSON.stringify(DEFAULT_SEED_DATA.rewards));
    }
    if (!localStorage.getItem(STORAGE_KEYS.CURRENT_USER)) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(DEFAULT_SEED_DATA.defaultUser));
    }
    if (!localStorage.getItem(STORAGE_KEYS.TRANSACTIONS)) {
      localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(DEFAULT_SEED_DATA.initialTransactions));
    }
    if (!localStorage.getItem(STORAGE_KEYS.DISPOSALS)) {
      localStorage.setItem(STORAGE_KEYS.DISPOSALS, JSON.stringify(DEFAULT_SEED_DATA.initialDisposals));
    }
  }

  // Dump Yards
  getDumpYards() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.DUMP_YARDS)) || [];
  }

  getDumpYardById(id) {
    return this.getDumpYards().find(y => y.id === id);
  }

  // Marketplace Listings
  getListings() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.LISTINGS)) || [];
  }

  addListing(listingData) {
    const listings = this.getListings();
    const newListing = {
      id: 'list_' + Date.now(),
      title: listingData.title,
      description: listingData.description,
      category: listingData.category,
      price: parseFloat(listingData.price) || 0,
      isDonation: listingData.price == 0 || listingData.isDonation,
      condition: listingData.condition,
      location: listingData.location || "Metro Area",
      contactInfo: listingData.contactInfo,
      imageUrl: listingData.imageUrl || 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=600&q=80',
      status: "Available",
      createdAt: new Date().toISOString().split('T')[0]
    };
    listings.unshift(newListing);
    localStorage.setItem(STORAGE_KEYS.LISTINGS, JSON.stringify(listings));
    return newListing;
  }

  // Rewards
  getRewards() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.REWARDS)) || [];
  }

  redeemReward(rewardId) {
    const user = this.getUser();
    const rewards = this.getRewards();
    const reward = rewards.find(r => r.id === rewardId);

    if (!reward) throw new Error("Reward not found");
    if (user.creditPoints < reward.pointCost) {
      throw new Error(`Insufficient Credit Points! You need ${reward.pointCost} points, but have ${user.creditPoints}.`);
    }

    // Atomic Deduction
    user.creditPoints -= reward.pointCost;
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));

    const code = reward.voucherCodePrefix + Math.random().toString(36).substring(2, 8).toUpperCase();

    // Log Transaction
    this.addTransaction({
      amount: reward.pointCost,
      type: "redeemed",
      description: `Redeemed ${reward.title} (Code: ${code})`,
      date: new Date().toLocaleString()
    });

    return { success: true, reward, voucherCode: code, remainingPoints: user.creditPoints };
  }

  // Disposal Requests & Points Engine
  logDisposal({ yardId, yardName, category, weightKg }) {
    const user = this.getUser();
    const weight = parseFloat(weightKg) || 1.0;
    
    // Rate multipliers (points per kg)
    const rateMap = {
      "Circuit Boards": 60,
      "Laptops": 50,
      "Smartphones": 40,
      "Batteries": 35,
      "Monitors & TVs": 25,
      "Large Appliances": 20,
      "Cable Wires": 15
    };

    const rate = rateMap[category] || 25;
    const pointsEarned = Math.round(weight * rate);

    // Update User
    user.creditPoints += pointsEarned;
    user.totalRecycledKg = parseFloat((user.totalRecycledKg + weight).toFixed(1));
    
    // Update Badge Level
    if (user.totalRecycledKg >= 50) user.badgeTitle = "Planet Savior";
    else if (user.totalRecycledKg >= 25) user.badgeTitle = "Eco Warrior";
    else if (user.totalRecycledKg >= 10) user.badgeTitle = "Green Champion";

    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));

    // Save Disposal Entry
    const disposals = this.getDisposals();
    const disposalEntry = {
      id: 'disp_' + Date.now(),
      yardName: yardName || "Certified Recycling Center",
      category,
      weightKg: weight,
      pointsEarned,
      status: "Verified",
      date: new Date().toISOString().split('T')[0]
    };
    disposals.unshift(disposalEntry);
    localStorage.setItem(STORAGE_KEYS.DISPOSALS, JSON.stringify(disposals));

    // Log Transaction
    this.addTransaction({
      amount: pointsEarned,
      type: "earned",
      description: `Recycled ${weight} kg of ${category} at ${disposalEntry.yardName}`,
      date: new Date().toLocaleString()
    });

    return { success: true, pointsEarned, newBalance: user.creditPoints, totalRecycledKg: user.totalRecycledKg };
  }

  // User Profile & Auth
  getUser() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER));
  }

  login(email, name) {
    let user = this.getUser();
    if (!user || user.email !== email) {
      user = {
        id: 'user_' + Date.now(),
        name: name || email.split('@')[0],
        email: email,
        creditPoints: 200,
        totalRecycledKg: 0.0,
        badgeTitle: "Eco Novice",
        joinedDate: new Date().toISOString().split('T')[0]
      };
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    }
    return user;
  }

  // Transactions Ledger
  getTransactions() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.TRANSACTIONS)) || [];
  }

  addTransaction(tx) {
    const txs = this.getTransactions();
    txs.unshift({ id: 'tx_' + Date.now(), ...tx });
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(txs));
  }

  getDisposals() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.DISPOSALS)) || [];
  }
}

// Global DB Singleton
window.db = new ETrashifyDB();
