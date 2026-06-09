export interface RunSummary {
  id: number;
  name: string;
  timestamp: number;
  duration: number; // in seconds
  distance: number; // in meters
  pace: string; // MM:SS format
}

export interface UserData {
  name: string;
  streak: number;
  totalKm: number;
  shields: number;
  joined: number;
  profilePic: string | null;
}
