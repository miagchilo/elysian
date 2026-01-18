export interface UserProfile {
  username: string;
  email: string;
  age: number | '';
  location: string;
  interests: string[];
  bio: string;
}

export const INTERESTS_LIST = [
  "Philosophy", "Travel & Nomadism", "Fine Arts", "Design", 
  "Wellness & Yoga", "Gastronomy", "Entrepreneurship", "Music", "Nature & Hiking", "Literature"
];

export interface FormStepProps {
  data: UserProfile;
  updateData: (fields: Partial<UserProfile>) => void;
  onNext?: () => void;
  onBack?: () => void;
  isSubmitting?: boolean;
}