export type ReviewStatus = 'pending' | 'replied' | 'contested' | 'removed';
export type ReviewPlatform = 'google' | 'facebook' | 'tripadvisor';

export interface Review {
  id: string;
  author: string;
  authorPhoto: string | null;
  rating: number;
  text: string;
  createdAt: string;
  status: ReviewStatus;
  platform: ReviewPlatform;
  businessName: string;
  aiAnalysis?: {
    isContestable: boolean;
    confidence: number;
    violationType: string | null;
    reasoning: string;
    contestDraft: string;
    suggestedReply: string;
  };
}
