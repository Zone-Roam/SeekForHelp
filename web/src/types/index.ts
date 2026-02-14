export interface Task {
  id: string;
  type: 'photo' | 'survey' | 'confirm';
  title: string;
  description?: string;
  location: {
    name: string;
    lat: number;
    lng: number;
  };
  reward: number;
  duration: number; // minutes
  distance?: number; // meters
  status: 'pending' | 'accepted' | 'submitted' | 'completed' | 'appealed' | 'cancelled';
  publisherId: string;
  acceptedBy?: string;
  createdAt: Date;
  expiresAt: Date;
}

export interface User {
  id: string;
  nickname: string;
  avatar?: string;
  balance: number;
  timesHelped: number;
  timesChosenAsBest: number;
  thankYouNotes: number;
  joinedAt: Date;
}

export interface ThankYouNote {
  id: string;
  fromNickname: string;
  content: string;
  taskTitle: string;
  createdAt: Date;
}

export interface Transaction {
  id: string;
  userId: string;
  type: 'reward' | 'expense' | 'recharge' | 'withdraw';
  amount: number;
  description: string;
  taskId?: string;
  createdAt: Date;
}
