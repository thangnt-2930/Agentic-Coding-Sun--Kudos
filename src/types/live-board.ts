export type UserSummary = {
  id: string;
  name: string;
  avatarUrl: string;
  department: string;
  starCount: number;
  heroTitle: string | null;
};

export type KudosPost = {
  id: string;
  senderId: string;
  receiverId: string;
  sender: UserSummary;
  receiver: UserSummary;
  title: string;
  message: string;
  hashtags: string[];
  images: string[];
  mentions: MentionUser[];
  anonymous: boolean;
  heartCount: number;
  isLikedByCurrentUser: boolean;
  createdAt: string;
};

export type MentionUser = {
  id: string;
  name: string;
  avatarUrl: string | null;
};

export type SpotlightEntry = {
  userId: string;
  name: string;
  kudosCount: number;
};

export type SpotlightData = {
  totalKudos: number;
  recipients: SpotlightEntry[];
};

export type UserStats = {
  kudosReceived: number;
  kudosSent: number;
  heartsReceived: number;
  secretBoxOpened: number;
  secretBoxUnopened: number;
};

export type SecretBox = {
  id: string;
  userId: string;
  giftDescription: string;
  opened: boolean;
  openedAt: string | null;
};

export type Hashtag = {
  id: string;
  name: string;
};

export type Department = {
  id: string;
  name: string;
};

export type GiftRecipient = {
  id: string;
  name: string;
  avatarUrl: string;
  giftDescription: string;
};

export type RankUpgrade = {
  id: string;
  name: string;
  avatarUrl: string;
  newHeroTitle: string;
};

export type PaginatedResponse<T> = {
  data: T[];
  nextCursor: string | null;
};
