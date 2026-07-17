/**
 * The thirteen canonical questions. Every interview answers these,
 * in this order — only the presentation varies per maker.
 */
export const QUESTIONS: readonly string[] = [
  "What is your name / organization / title?",
  "What motivated you to become a maker?",
  "Looking back on the early stages of your journey, what advice would you give yourself now?",
  "What is your favorite thing you've ever made? Why?",
  "What's the next evolution for you (or your industry) going to look like?",
  "Who would you partner with for your dream collaboration?",
  "You're on death row and it's time for your final meal. What'll ya have?",
  "Your pets and loved ones are safe, and your studio is on fire. What do you try to save?",
  "What piece of pop culture still gives you excitement no matter how many times you return to it?",
  "Impress me with a seriously useless fact!",
  "If you could try any other profession, what would it be?",
  "What's your personal philosophy on using social media for your work?",
  "Where can people find you?",
] as const;

export function questionText(q: number): string {
  return QUESTIONS[q - 1] ?? "";
}
