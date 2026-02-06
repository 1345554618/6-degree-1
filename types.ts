
export type AppView = 'PORTAL' | 'ONBOARDING' | 'GLOBAL' | 'MANAGER' | 'PATHFINDER';

export interface UserNode {
  id: string;
  name: string;
  role: string;
  location: string;
  degree: number;
  strength: number;
  avatarUrl?: string;
}

export interface NetworkStats {
  totalNodes: number;
  avgPath: number;
  density: number;
}
