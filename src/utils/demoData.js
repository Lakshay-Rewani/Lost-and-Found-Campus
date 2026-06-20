// ============================================================
// Demo Data - Used when Firebase is not configured
// ============================================================

export const demoUser = {
  uid: 'demo-user-001',
  name: 'Alex Johnson',
  email: 'alex.johnson@campus.edu',
  phone: '+1 (555) 123-4567',
  createdAt: new Date().toISOString()
};

export const demoItems = [
  {
    id: 'item-001',
    itemName: 'Blue Leather Wallet',
    description: 'Navy blue leather wallet with student ID, debit card, and some cash inside. Has initials "AJ" embossed on the front.',
    category: 'wallet',
    type: 'lost',
    location: 'Central Library, 2nd Floor',
    date: '2026-03-20',
    imageUrl: '',
    contact: 'alex.johnson@campus.edu',
    userId: 'demo-user-001',
    userName: 'Alex Johnson',
    createdAt: '2026-03-20T10:30:00Z'
  },
  {
    id: 'item-002',
    itemName: 'iPhone 15 Pro',
    description: 'Space black iPhone 15 Pro with a clear case. Lock screen has a mountain wallpaper. Found near the cafeteria entrance.',
    category: 'phone',
    type: 'found',
    location: 'Main Cafeteria',
    date: '2026-03-21',
    imageUrl: '',
    contact: 'sarah.m@campus.edu',
    userId: 'demo-user-002',
    userName: 'Sarah Mitchell',
    createdAt: '2026-03-21T14:15:00Z'
  },
  {
    id: 'item-003',
    itemName: 'Campus ID Card',
    description: 'Student ID card belonging to the Engineering department. Found on the bench near the sports complex.',
    category: 'id_card',
    type: 'found',
    location: 'Sports Complex',
    date: '2026-03-22',
    imageUrl: '',
    contact: 'mike.r@campus.edu',
    userId: 'demo-user-003',
    userName: 'Mike Rodriguez',
    createdAt: '2026-03-22T09:45:00Z'
  },
  {
    id: 'item-004',
    itemName: 'Black Laptop Bag',
    description: 'Black laptop bag with a MacBook Pro inside. Has a "Code is Poetry" sticker on the front pocket. Left in lecture hall B-204.',
    category: 'bag',
    type: 'lost',
    location: 'Lecture Hall B-204',
    date: '2026-03-19',
    imageUrl: '',
    contact: 'priya.k@campus.edu',
    userId: 'demo-user-004',
    userName: 'Priya Kumar',
    createdAt: '2026-03-19T16:20:00Z'
  },
  {
    id: 'item-005',
    itemName: 'Car Keys with Keychain',
    description: 'Honda car keys with a red rubber keychain shaped like a bear. Found in the parking lot near Gate 3.',
    category: 'keys',
    type: 'found',
    location: 'Parking Lot - Gate 3',
    date: '2026-03-22',
    imageUrl: '',
    contact: 'james.w@campus.edu',
    userId: 'demo-user-005',
    userName: 'James Wilson',
    createdAt: '2026-03-22T11:30:00Z'
  },
  {
    id: 'item-006',
    itemName: 'Wireless Earbuds',
    description: 'White wireless earbuds in a round charging case. Brand: Samsung Galaxy Buds. Lost during morning jog around the campus track.',
    category: 'electronics',
    type: 'lost',
    location: 'Campus Running Track',
    date: '2026-03-21',
    imageUrl: '',
    contact: 'emma.t@campus.edu',
    userId: 'demo-user-006',
    userName: 'Emma Thompson',
    createdAt: '2026-03-21T07:00:00Z'
  },
  {
    id: 'item-007',
    itemName: 'Prescription Glasses',
    description: 'Black rectangular frame prescription glasses in a brown leather case. Found on a desk in Computer Lab A.',
    category: 'other',
    type: 'found',
    location: 'Computer Lab A',
    date: '2026-03-23',
    imageUrl: '',
    contact: 'david.l@campus.edu',
    userId: 'demo-user-007',
    userName: 'David Lee',
    createdAt: '2026-03-23T13:00:00Z'
  },
  {
    id: 'item-008',
    itemName: 'Water Bottle',
    description: 'Stainless steel water bottle, 750ml, dark green color with campus logo sticker. Left in the gym locker room.',
    category: 'other',
    type: 'lost',
    location: 'Gymnasium',
    date: '2026-03-18',
    imageUrl: '',
    contact: 'nina.p@campus.edu',
    userId: 'demo-user-008',
    userName: 'Nina Patel',
    createdAt: '2026-03-18T18:45:00Z'
  }
];

// Generate a placeholder image based on category
export const getCategoryIcon = (category) => {
  const icons = {
    wallet: '👛',
    phone: '📱',
    bag: '🎒',
    id_card: '🪪',
    keys: '🔑',
    electronics: '🎧',
    other: '📦'
  };
  return icons[category] || '📦';
};

export const getCategoryLabel = (category) => {
  const labels = {
    wallet: 'Wallet',
    phone: 'Phone',
    bag: 'Bag',
    id_card: 'ID Card',
    keys: 'Keys',
    electronics: 'Electronics',
    other: 'Other'
  };
  return labels[category] || 'Other';
};

export const categories = [
  { value: 'wallet', label: 'Wallet' },
  { value: 'phone', label: 'Phone' },
  { value: 'bag', label: 'Bag' },
  { value: 'id_card', label: 'ID Card' },
  { value: 'keys', label: 'Keys' },
  { value: 'electronics', label: 'Electronics' },
  { value: 'other', label: 'Other' }
];
