export type PersonalityType =
  | "Bold Adventurer"
  | "Sweet Enthusiast"
  | "Night Owl"
  | "Indulgent Treat";

export interface Answer {
  emoji: string;
  text: string;
  personality: PersonalityType;
}

export interface Question {
  question: string;
  answers: Answer[];
}

export interface PersonalityResult {
  name: PersonalityType;
  coffee: string;
  tagline: string;
}

export const personalities: Record<PersonalityType, PersonalityResult> = {
  "Bold Adventurer": {
    name: "Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "You live for intensity",
  },
  "Sweet Enthusiast": {
    name: "Sweet Enthusiast",
    coffee: "Caramel Latte",
    tagline: "Life's too short for bitter",
  },
  "Night Owl": {
    name: "Night Owl",
    coffee: "Red Eye (coffee + espresso shot)",
    tagline: "Sleep is optional",
  },
  "Indulgent Treat": {
    name: "Indulgent Treat",
    coffee: "Mocha with Whip",
    tagline: "Coffee is dessert",
  },
};

export const questions: Question[] = [
  {
    question: "Which Hogwarts house are you?",
    answers: [
      { emoji: "🦁", text: "Gryffindor — charge in headfirst", personality: "Bold Adventurer" },
      { emoji: "🦡", text: "Hufflepuff — cozy common room vibes", personality: "Sweet Enthusiast" },
      { emoji: "🦅", text: "Ravenclaw — up all night studying", personality: "Night Owl" },
      { emoji: "🐍", text: "Slytherin — only the finest things", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "Pick a Netflix binge:",
    answers: [
      { emoji: "🗡️", text: "Squid Game", personality: "Bold Adventurer" },
      { emoji: "🧁", text: "Great British Bake Off", personality: "Sweet Enthusiast" },
      { emoji: "🔍", text: "Stranger Things (at 2am obviously)", personality: "Night Owl" },
      { emoji: "👑", text: "Bridgerton", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "Pick a superpower:",
    answers: [
      { emoji: "💥", text: "Super strength", personality: "Bold Adventurer" },
      { emoji: "💕", text: "Mind reading (to know what people need)", personality: "Sweet Enthusiast" },
      { emoji: "🌙", text: "Night vision", personality: "Night Owl" },
      { emoji: "✨", text: "Time travel (more time to enjoy life)", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "Your ideal Friday night?",
    answers: [
      { emoji: "🪂", text: "Skydiving or extreme sports", personality: "Bold Adventurer" },
      { emoji: "🍪", text: "Baking with friends", personality: "Sweet Enthusiast" },
      { emoji: "🎮", text: "Gaming until sunrise", personality: "Night Owl" },
      { emoji: "🛁", text: "Spa night with fancy snacks", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "Pick a fictional character:",
    answers: [
      { emoji: "⚡", text: "Indiana Jones", personality: "Bold Adventurer" },
      { emoji: "🍯", text: "Winnie the Pooh", personality: "Sweet Enthusiast" },
      { emoji: "🦇", text: "Batman", personality: "Night Owl" },
      { emoji: "💎", text: "Gatsby", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "Your go-to road trip snack?",
    answers: [
      { emoji: "🌶️", text: "Spicy jerky", personality: "Bold Adventurer" },
      { emoji: "🍬", text: "Gummy bears", personality: "Sweet Enthusiast" },
      { emoji: "☕", text: "Energy drinks", personality: "Night Owl" },
      { emoji: "🍫", text: "Fancy chocolate", personality: "Indulgent Treat" },
    ],
  },
];
