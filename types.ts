export enum CharacterId {
  NONE = 'NONE',
  WANDA_838 = 'WANDA_838',
  WANDA_616 = 'WANDA_616',
  BILLY_TOMMY = 'BILLY_TOMMY',
}

export enum StatType {
  EMPATHY = 'empathy',     // Understanding the other's pain
  RESISTANCE = 'resistance', // Physical defense/Bravery
  FEAR = 'fear',           // Panic/Submission
}

export interface GameStats {
  empathy: number;
  resistance: number;
  fear: number;
}

export interface Choice {
  text: string;
  nextSceneId: string;
  effect?: Partial<GameStats>; // Changes to stats
  requiredStat?: { type: StatType; value: number }; // Unlockable choices
}

export interface Scene {
  id: string;
  text: string;
  character: CharacterId; // Who is speaking or visible
  backgroundImage: string; // URL
  characterImage?: string; // URL for the sprite
  choices: Choice[];
  bgm?: string; // Background music track
  isEnding?: boolean;
  endingTitle?: string;
}

export interface SaveData {
  currentSceneId: string;
  stats: GameStats;
  timestamp: number;
}