export type BackgroundKey = 'midnight' | 'sunset' | 'mint' | 'lava' | 'ocean' | 'mono';
export type EyeKey = 'classic' | 'tired' | 'angry' | 'happy' | 'wide';
export type MouthKey = 'flat' | 'smile' | 'sad' | 'open';
export type AccessoryKey = 'none' | 'dealwithit' | 'round' | 'thug';
export type HatKey = 'none' | 'beanie' | 'cap' | 'crown';
export type BeardKey = 'none' | 'stubble' | 'full';

export type BuilderState = {
  name: string;
  background: BackgroundKey;
  skin: string;
  shirt: string;
  eyeStyle: EyeKey;
  mouthStyle: MouthKey;
  accessory: AccessoryKey;
  hat: HatKey;
  beard: BeardKey;
  blush: boolean;
  tears: boolean;
  outline: boolean;
  eyebrowTilt: number;
  eyeSize: number;
  mouthCurve: number;
  headRoundness: number;
};

export type SavedPfp = {
  id: string;
  name: string;
  createdAt: string;
  svg: string;
  pngDataUrl?: string;
  state: BuilderState;
};
