export const PERSONAS = ["secure", "anxious", "avoidant"] as const;
export type PersonaId = (typeof PERSONAS)[number];

export const PERSONA_LABELS: Record<PersonaId, string> = {
  secure: "SECURE",
  anxious: "ANXIOUS",
  avoidant: "AVOIDANT",
};
