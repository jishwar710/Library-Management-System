// Seed mock data & state storage engine for University Library Management System

export const DEFAULT_BOOKS = [
  {
    id: "B-1001",
    title: "Introduction to Algorithms (4th Ed)",
    author: "Thomas H. Cormen, Charles E. Leiserson",
    isbn: "978-0262046305",
    category: "Computer Science",
    totalCopies: 15,
    availableCopies: 9,
    location: "Floor 2, Shelf A-14",
    publishYear: 2022,
    publisher: "MIT Press",
    rating: 4.9,
    description: "Comprehensive guide to algorithms covering sorting, dynamic programming, graph algorithms, and computational complexity.",
    cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "B-1002",
    title: "Clean Code: A Handbook of Agile Software Craftsmanship",
    author: "Robert C. Martin",
    isbn: "978-0132350884",
    category: "Computer Science",
    totalCopies: 12,
    availableCopies: 4,
    location: "Floor 2, Shelf A-16",
    publishYear: 2008,
    publisher: "Prentice Hall",
    rating: 4.8,
    description: "Must-read guide on writing readable, maintainable, and refactored code with real-world case studies.",
    cover: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "B-1003",
    title: "Principles of Physics & Mechanics",
    author: "Raymond A. Serway, John W. Jewett",
    isbn: "978-1305952300",
    category: "Physics",
    totalCopies: 20,
    availableCopies: 14,
    location: "Floor 3, Shelf P-02",
    publishYear: 2018,
    publisher: "Cengage Learning",
    rating: 4.7,
    description: "Standard university physics textbook covering Newtonian mechanics, thermodynamics, and wave phenomena.",
    cover: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "B-1004",
    title: "Calculus: Early Transcendentals",
    author: "James Stewart",
    isbn: "978-1285741550",
    category: "Mathematics",
    totalCopies: 18,
    availableCopies: 11,
    location: "Floor 3, Shelf M-08",
    publishYear: 2020,
    publisher: "Cengage Learning",
    rating: 4.6,
    description: "In-depth exposition of differential, integral, and multivariable calculus with engineering applications.",
    cover: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "B-1005",
    title: "Artificial Intelligence: A Modern Approach",
    author: "Stuart Russell, Peter Norvig",
    isbn: "978-0134610993",
    category: "Computer Science",
    totalCopies: 10,
    availableCopies: 2,
    location: "Floor 2, Shelf AI-01",
    publishYear: 2020,
    publisher: "Pearson",
    rating: 5.0,
    description: "The leading textbook in AI covering machine learning, neural networks, natural language processing, and robotics.",
    cover: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "B-1006",
    title: "Macroeconomics: Principles and Policy",
    author: "William J. Baumol, Alan S. Blinder",
    isbn: "978-1337792479",
    category: "Business & Economics",
    totalCopies: 14,
    availableCopies: 10,
    location: "Floor 1, Shelf B-05",
    publishYear: 2019,
    publisher: "Cengage",
    rating: 4.5,
    description: "Comprehensive introduction to macroeconomic theory, monetary policy, inflation, and global trade dynamics.",
    cover: "https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "B-1007",
    title: "Robbins & Cotran Pathologic Basis of Disease",
    author: "Vinay Kumar, Abul K. Abbas",
    isbn: "978-0323531139",
    category: "Medicine & Health",
    totalCopies: 8,
    availableCopies: 5,
    location: "Floor 4, Shelf MED-12",
    publishYear: 2020,
    publisher: "Elsevier",
    rating: 4.9,
    description: "Essential reference for medical pathology, cellular pathogenesis, and systemic disease processes.",
    cover: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "B-1008",
    title: "Constitutional Law: Cases & Materials",
    author: "Erwin Chemerinsky",
    isbn: "978-1543806687",
    category: "Law",
    totalCopies: 9,
    availableCopies: 7,
    location: "Floor 1, Shelf LAW-03",
    publishYear: 2021,
    publisher: "Wolters Kluwer",
    rating: 4.6,
    description: "Definitive guide on constitutional rights, judicial review, executive power, and landmark precedent cases.",
    cover: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "B-1009",
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    isbn: "978-0060935467",
    category: "Literature",
    totalCopies: 16,
    availableCopies: 13,
    location: "Floor 1, Shelf LIT-09",
    publishYear: 1960,
    publisher: "Harper Perennial",
    rating: 4.9,
    description: "Classic American literary masterpiece addressing racial injustice, empathy, and moral courage in the South.",
    cover: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "B-1010",
    title: "Engineering Thermodynamics (5th Ed)",
    author: "P.K. Nag",
    isbn: "978-1259062568",
    category: "Engineering",
    totalCopies: 22,
    availableCopies: 18,
    location: "Floor 2, Shelf ENG-20",
    publishYear: 2013,
    publisher: "McGraw-Hill",
    rating: 4.7,
    description: "Fundamentals of thermodynamic cycles, heat transfer, energy systems, and entropy applications.",
    cover: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=400&q=80"
  }
];

export const DEFAULT_CATEGORIES = [
  { id: "CAT-1", name: "Computer Science", code: "CS", bookCount: 37, color: "#1976D2", icon: "Code" },
  { id: "CAT-2", name: "Engineering", code: "ENG", bookCount: 22, color: "#0284C7", icon: "Cpu" },
  { id: "CAT-3", name: "Mathematics", code: "MATH", bookCount: 18, color: "#7C3AED", icon: "Calculator" },
  { id: "CAT-4", name: "Physics", code: "PHYS", bookCount: 20, color: "#10B981", icon: "Atom" },
  { id: "CAT-5", name: "Business & Economics", code: "BUS", bookCount: 14, color: "#F59E0B", icon: "TrendingUp" },
  { id: "CAT-6", name: "Medicine & Health", code: "MED", bookCount: 8, color: "#EF4444", icon: "Stethoscope" },
  { id: "CAT-7", name: "Law", code: "LAW", bookCount: 9, color: "#D97706", icon: "Scale" },
  { id: "CAT-8", name: "Literature", code: "LIT", bookCount: 16, color: "#059669", icon: "BookOpen" }
];

export const DEFAULT_USERS = [
  {
    id: "U-101",
    name: "Dr. Alexander Vance",
    email: "a.vance@university.edu",
    role: "Admin",
    department: "Library Administration",
    phone: "+1 (555) 019-2831",
    status: "Active",
    borrowedCount: 0,
    maxLimit: 10,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "U-102",
    name: "Eleanor Martinez",
    email: "e.martinez@university.edu",
    role: "Librarian",
    department: "Circulation Services",
    phone: "+1 (555) 014-9922",
    status: "Active",
    borrowedCount: 1,
    maxLimit: 8,
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "U-201",
    name: "Marcus Chen",
    studentId: "STU-2024-0891",
    email: "marcus.chen@student.edu",
    role: "Student",
    department: "Computer Science",
    phone: "+1 (555) 012-4433",
    status: "Active",
    borrowedCount: 3,
    maxLimit: 5,
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "U-202",
    name: "Sophia Rodriguez",
    studentId: "STU-2023-1492",
    email: "sophia.r@student.edu",
    role: "Student",
    department: "Mechanical Engineering",
    phone: "+1 (555) 017-8821",
    status: "Active",
    borrowedCount: 2,
    maxLimit: 5,
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "U-203",
    name: "James Wilson",
    studentId: "STU-2024-0311",
    email: "j.wilson@student.edu",
    role: "Student",
    department: "Economics",
    phone: "+1 (555) 011-6677",
    status: "Active",
    borrowedCount: 1,
    maxLimit: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "U-204",
    name: "Emily Watson",
    studentId: "STU-2022-0045",
    email: "e.watson@student.edu",
    role: "Student",
    department: "Medicine",
    phone: "+1 (555) 016-3388",
    status: "Suspended",
    borrowedCount: 4,
    maxLimit: 5,
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80"
  }
];

export const DEFAULT_BORROW_RECORDS = [
  {
    id: "REC-8901",
    bookId: "B-1002",
    bookTitle: "Clean Code: A Handbook of Agile Software Craftsmanship",
    bookIsbn: "978-0132350884",
    userId: "U-201",
    userName: "Marcus Chen",
    userEmail: "marcus.chen@student.edu",
    issueDate: "2026-07-05",
    dueDate: "2026-07-19",
    returnDate: null,
    status: "Overdue",
    fineAmount: 2.00,
    issuedBy: "Eleanor Martinez"
  },
  {
    id: "REC-8902",
    bookId: "B-1005",
    bookTitle: "Artificial Intelligence: A Modern Approach",
    bookIsbn: "978-0134610993",
    userId: "U-202",
    userName: "Sophia Rodriguez",
    userEmail: "sophia.r@student.edu",
    issueDate: "2026-07-10",
    dueDate: "2026-07-24",
    returnDate: null,
    status: "Issued",
    fineAmount: 0.00,
    issuedBy: "Eleanor Martinez"
  },
  {
    id: "REC-8903",
    bookId: "B-1001",
    bookTitle: "Introduction to Algorithms (4th Ed)",
    bookIsbn: "978-0262046305",
    userId: "U-201",
    userName: "Marcus Chen",
    userEmail: "marcus.chen@student.edu",
    issueDate: "2026-07-14",
    dueDate: "2026-07-28",
    returnDate: null,
    status: "Issued",
    fineAmount: 0.00,
    issuedBy: "Eleanor Martinez"
  },
  {
    id: "REC-8904",
    bookId: "B-1004",
    bookTitle: "Calculus: Early Transcendentals",
    bookIsbn: "978-1285741550",
    userId: "U-203",
    userName: "James Wilson",
    userEmail: "j.wilson@student.edu",
    issueDate: "2026-06-15",
    dueDate: "2026-06-29",
    returnDate: "2026-06-28",
    status: "Returned",
    fineAmount: 0.00,
    issuedBy: "Dr. Alexander Vance"
  },
  {
    id: "REC-8905",
    bookId: "B-1007",
    bookTitle: "Robbins & Cotran Pathologic Basis of Disease",
    bookIsbn: "978-0323531139",
    userId: "U-204",
    userName: "Emily Watson",
    userEmail: "e.watson@student.edu",
    issueDate: "2026-06-20",
    dueDate: "2026-07-04",
    returnDate: null,
    status: "Overdue",
    fineAmount: 17.00,
    issuedBy: "Eleanor Martinez"
  }
];

export const DEFAULT_NOTIFICATIONS = [
  {
    id: "NOTIF-1",
    title: "Overdue Book Alert",
    message: "Marcus Chen has an overdue book 'Clean Code' (2 days past due).",
    time: "10 minutes ago",
    type: "warning",
    read: false
  },
  {
    id: "NOTIF-2",
    title: "New Book Added",
    message: "'Artificial Intelligence: A Modern Approach' added to CS catalog.",
    time: "2 hours ago",
    type: "info",
    read: false
  },
  {
    id: "NOTIF-3",
    title: "Member Registration",
    message: "New student Marcus Chen (STU-2024-0891) registered successfully.",
    time: "1 day ago",
    type: "success",
    read: true
  }
];

export const DEFAULT_SETTINGS = {
  libraryName: "Aura University Central Library",
  maxBorrowDays: 14,
  maxBooksPerStudent: 5,
  dailyFineRate: 1.00,
  currencySymbol: "$",
  emailNotifications: true,
  overdueReminders: true,
  theme: "light",
  autoRenewLimit: 2
};

// LocalStorage helpers
export function getStoredData(key, fallback) {
  try {
    const item = localStorage.getItem(`auralib_${key}`);
    return item ? JSON.parse(item) : fallback;
  } catch (e) {
    console.error("LocalStorage error:", e);
    return fallback;
  }
}

export function setStoredData(key, data) {
  try {
    localStorage.setItem(`auralib_${key}`, JSON.stringify(data));
  } catch (e) {
    console.error("LocalStorage error:", e);
  }
}

export function resetAllData() {
  localStorage.removeItem("auralib_books");
  localStorage.removeItem("auralib_categories");
  localStorage.removeItem("auralib_users");
  localStorage.removeItem("auralib_records");
  localStorage.removeItem("auralib_notifications");
  localStorage.removeItem("auralib_settings");
}
