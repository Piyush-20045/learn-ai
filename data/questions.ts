import { labs } from "./labs";
import { practice } from "./practice";

export function questionsFor(day: number) {
  return labs[day - 1]?.questions ?? practice[day];
}
