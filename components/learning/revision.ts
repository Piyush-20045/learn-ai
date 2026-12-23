import { useSyncExternalStore } from "react";
import { dateKey } from "@/lib/schedule";
import type { Progress } from "@/lib/progress";
export function weak(card: Progress["reviews"][string]) {
  const rating = card.history.at(-1)?.rating;
  return rating === "Again" || rating === "Hard";
}
function subscribe(fn: () => void) {
  const id = setInterval(fn, 30000);
  return () => clearInterval(id);
}
function today() {
  return dateKey();
}
export function useToday() {
  return useSyncExternalStore(subscribe, today, () => "");
}
