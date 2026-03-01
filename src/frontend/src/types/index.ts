export interface Transaction {
  id: string;
  type: "membership_fee" | "bounty_posted" | "payout_received" | "deposit";
  amount: number;
  description: string;
  timestamp: number;
}

export interface StudentData {
  principalId: string;
  name: string;
  email: string;
  qualification: string;
  degreeLevel: string;
  country: string;
  region: string;
  departments: string[];
  balance: number;
  joinedAt: number;
  registrationComplete: boolean;
  transactionHistory: Transaction[];
}

export interface Group {
  id: number;
  department: string;
  subject: string;
  name: string;
  memberIds: string[];
}

export interface Problem {
  id: string;
  groupId: number;
  authorId: string;
  authorName: string;
  title: string;
  description: string;
  imageUrl?: string;
  bounty: number;
  status: "open" | "answered" | "closed";
  createdAt: number;
}

export interface Answer {
  id: string;
  problemId: string;
  authorId: string;
  authorName: string;
  text: string;
  imageUrl?: string;
  votes: number;
  votedBy: string[];
  isAccepted: boolean;
  createdAt: number;
}

export interface PayoutRecord {
  id: string;
  answerId: string;
  problemId: string;
  recipientId: string;
  recipientName: string;
  amount: number;
  paid: boolean;
  scheduledAt: number;
}

export interface AppState {
  students: Record<string, StudentData>;
  groups: Group[];
  problems: Problem[];
  answers: Answer[];
  payouts: PayoutRecord[];
  seeded: boolean;
}
