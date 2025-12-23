import { CharacterId, Scene, StatType } from './types';

// --- ASSETS ---
// NOTE: Ideally, these would be the uploaded P1, P2, P3 images. 
// Using placeholder logic as per instructions, but named clearly for replacement.

// P1: 616 Wanda (Scarlet Witch - Dark, corrupted, battle-worn)
export const IMG_WANDA_616 = "https://picsum.photos/400/600?grayscale&blur=1"; 
// P2: 838 Wanda (Suburban Mom - Bright, casual, worried)
export const IMG_WANDA_838 = "https://picsum.photos/401/600";
// P3: Background (Suburban House / Destroyed Hallway)
export const IMG_BG_HOME = "https://picsum.photos/1200/800";
export const IMG_BG_DARK = "https://picsum.photos/1200/800?grayscale";

// Background Music Placeholders (Using text for display, actual audio would need hosted files)
export const BGM_PEACE = "peaceful_theme";
export const BGM_TENSION = "tension_theme";
export const BGM_HORROR = "horror_theme";

// --- STORY ENGINE ---

export const INITIAL_STATS = {
  empathy: 0,
  resistance: 0,
  fear: 0,
};

export const STORY: Record<string, Scene> = {
  'start': {
    id: 'start',
    text: "It is a quiet afternoon. The boys, Billy and Tommy, are playing in the living room. You just finished making tea. Sunlight streams through the curtains. For a moment, everything feels perfect.",
    character: CharacterId.WANDA_838,
    backgroundImage: IMG_BG_HOME,
    characterImage: IMG_WANDA_838,
    bgm: BGM_PEACE,
    choices: [
      { text: "Call the boys for a snack.", nextSceneId: 'peace_1' },
      { text: "Enjoy the silence for a moment.", nextSceneId: 'peace_1' }
    ]
  },
  'peace_1': {
    id: 'peace_1',
    text: "Suddenly, the air pressure changes. The birds stop singing outside. A low hum vibrates through the floorboards. The front door explodes inward, not with debris, but with red mist.",
    character: CharacterId.NONE,
    backgroundImage: IMG_BG_HOME,
    bgm: BGM_TENSION,
    choices: [
      { text: "Run to the boys!", nextSceneId: 'intrusion_1', effect: { resistance: 1 } },
      { text: "Freeze in confusion.", nextSceneId: 'intrusion_1', effect: { fear: 1 } }
    ]
  },
  'intrusion_1': {
    id: 'intrusion_1',
    text: "She steps through the smoke. It's... you. But not you. Her clothes are dark, armor-like. Her fingers are stained black. She looks at you, then past you, directly at the children.",
    character: CharacterId.WANDA_616,
    backgroundImage: IMG_BG_DARK,
    characterImage: IMG_WANDA_616,
    bgm: BGM_HORROR,
    choices: [
      { text: "Stand in front of the children.", nextSceneId: 'confrontation_1', effect: { resistance: 1 } },
      { text: "Ask her who she is.", nextSceneId: 'confrontation_1', effect: { empathy: 1 } },
    ]
  },
  'confrontation_1': {
    id: 'confrontation_1',
    text: "\"I'm not here to hurt you,\" the stranger says, her voice raspy and hollow. \"I just want to see my boys.\" She takes a step forward. The red magic swirls violently around her hands.",
    character: CharacterId.WANDA_616,
    backgroundImage: IMG_BG_DARK,
    characterImage: IMG_WANDA_616,
    choices: [
      { text: "\"You have no boys here.\" (Attack with magic)", nextSceneId: 'fight_path', effect: { resistance: 2 } },
      { text: "\"They are scared of you. Look at them.\" (Reason)", nextSceneId: 'reason_path', effect: { empathy: 2 } },
      { text: "Beg her to leave.", nextSceneId: 'fear_path', effect: { fear: 2 } }
    ]
  },
  // --- FIGHT PATH (Resistance) ---
  'fight_path': {
    id: 'fight_path',
    text: "You gather your courage and cast a bolt of golden energy. It strikes her shield and dissipates instantly. She looks annoyed, barely flinching. \"Don't make me hurt you,\" she warns.",
    character: CharacterId.WANDA_616,
    backgroundImage: IMG_BG_DARK,
    characterImage: IMG_WANDA_616,
    choices: [
      { text: "Throw everything you have at her!", nextSceneId: 'fight_fail', effect: { resistance: 1 } },
      { text: "Realize you can't win physically.", nextSceneId: 'pivot_reason' }
    ]
  },
  'fight_fail': {
    id: 'fight_fail',
    text: "You unleash a wave of magic, but she catches it with one hand and throws you against the wall. The house shakes. Billy screams. You are bleeding.",
    character: CharacterId.WANDA_838,
    backgroundImage: IMG_BG_DARK,
    characterImage: IMG_WANDA_838,
    choices: [
      { text: "Crawl back to the boys.", nextSceneId: 'climax' }
    ]
  },
  // --- REASON PATH (Empathy) ---
  'reason_path': {
    id: 'reason_path',
    text: "You keep your hands visible but lowered. \"Look at their faces,\" you say softly. \"You're terrifying them.\" The Scarlet Witch pauses, her eyes twitching towards the crying children.",
    character: CharacterId.WANDA_838,
    backgroundImage: IMG_BG_HOME,
    characterImage: IMG_WANDA_838,
    choices: [
      { text: "Approach her slowly.", nextSceneId: 'reason_deep', effect: { empathy: 2 } },
      { text: "Keep your distance.", nextSceneId: 'pivot_fear' }
    ]
  },
  'reason_deep': {
    id: 'reason_deep',
    text: "\"I know your pain,\" you whisper. \"I know the emptiness. But this... this isn't the way to fill it.\" Tears well up in her dark-rimmed eyes.",
    character: CharacterId.WANDA_838,
    backgroundImage: IMG_BG_HOME,
    characterImage: IMG_WANDA_838,
    choices: [
      { text: "Touch her face.", nextSceneId: 'climax' }
    ]
  },
  // --- FEAR PATH ---
  'fear_path': {
    id: 'fear_path',
    text: "You fall to your knees, shielding the boys with your body. \"Please, don't hurt us.\" She looks down at you with pity, but continues walking.",
    character: CharacterId.WANDA_616,
    backgroundImage: IMG_BG_DARK,
    characterImage: IMG_WANDA_616,
    choices: [
      { text: "Close your eyes and scream.", nextSceneId: 'climax', effect: { fear: 2 } },
      { text: "Try to stand up.", nextSceneId: 'fight_path' }
    ]
  },
  'pivot_reason': {
    id: 'pivot_reason',
    text: "Fighting is useless. She is a Nexus being. You drop your guard. \"Please... just look at what you are doing.\"",
    character: CharacterId.WANDA_838,
    backgroundImage: IMG_BG_HOME,
    characterImage: IMG_WANDA_838,
    choices: [
      { text: "Continue.", nextSceneId: 'climax', effect: { empathy: 1 } }
    ]
  },
  'pivot_fear': {
    id: 'pivot_fear',
    text: "The fear overwhelms you. You grab the boys and try to run to the kitchen, but she blocks the path with a thought.",
    character: CharacterId.WANDA_616,
    backgroundImage: IMG_BG_DARK,
    characterImage: IMG_WANDA_616,
    choices: [
      { text: "Back away.", nextSceneId: 'climax', effect: { fear: 1 } }
    ]
  },
  // --- CLIMAX ---
  'climax': {
    id: 'climax',
    text: "She stands right before you and the children. The boys are throwing things at her—toys, pillows. \"Get away from our mom!\" Billy yells. The Scarlet Witch freezes. She sees the fear in their eyes. She sees herself as the monster.",
    character: CharacterId.WANDA_616,
    backgroundImage: IMG_BG_DARK,
    characterImage: IMG_WANDA_616,
    choices: [
      { text: "Make your final move.", nextSceneId: 'check_ending' }
    ]
  },
  'check_ending': {
    id: 'check_ending',
    text: "...",
    character: CharacterId.NONE,
    backgroundImage: IMG_BG_HOME,
    choices: [
      // This is a dummy node to route logic in the component
      { text: "Continue", nextSceneId: 'END_CALCULATION' } 
    ]
  },

  // --- ENDINGS ---
  'ending_empathy': {
    id: 'ending_empathy',
    text: "You reach out and touch her cheek. \"Know that they will be loved,\" you promise her. 616-Wanda breaks down, sobbing. She realizes she cannot be their mother if she terrifies them. She steps back, closes the portal, and vanishes. You hold your children tight.",
    character: CharacterId.WANDA_838,
    backgroundImage: IMG_BG_HOME,
    characterImage: IMG_WANDA_838,
    isEnding: true,
    endingTitle: "TRUE ENDING: The Compassionate Mirror",
    choices: []
  },
  'ending_resistance': {
    id: 'ending_resistance',
    text: "You stand defiant, bloodied but unbowed. The boys see your bravery and stand with you. 616-Wanda realizes that to take them, she would have to kill you—their real mother. The guilt is too much. She screams, destroying the roof of your house, and flies away. You survived, but the scar remains.",
    character: CharacterId.WANDA_838,
    backgroundImage: IMG_BG_HOME,
    characterImage: IMG_WANDA_838,
    isEnding: true,
    endingTitle: "SURVIVAL ENDING: The Broken Home",
    choices: []
  },
  'ending_tragedy': {
    id: 'ending_tragedy',
    text: "Fear paralyzed you. 616-Wanda sees your weakness as proof you are unfit. She casts a sleep spell on you. The last thing you see is her taking Billy and Tommy's hands, leading them into a dark portal as they cry for you. You failed them.",
    character: CharacterId.NONE,
    backgroundImage: IMG_BG_DARK,
    isEnding: true,
    endingTitle: "BAD ENDING: The Nightmare Realized",
    choices: []
  }
};