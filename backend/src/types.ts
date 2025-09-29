export type Event = {
  id: number;
  title: string;
  starts_at: string;
  venue: string;
  created_at: string;
};

export type Registration = {
  id: number;
  event_id: number;
  email: string;
  name: string;
  created_at: string;
};
