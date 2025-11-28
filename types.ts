export interface GuestMessage {
  id: string;
  name: string;
  message: string;
  date: string;
}

export interface TimelineEvent {
  title: string;
  time: string;
  location: string;
  description?: string;
  icon?: 'ring' | 'cheers' | 'party';
}

export interface TableGroup {
  id: number;
  name: string;
  guests: string[];
}