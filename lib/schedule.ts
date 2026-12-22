export const ratings = ["Again", "Hard", "Good", "Easy"] as const;
export type Rating = (typeof ratings)[number];
export function dateKey(date = new Date(), offset = 0) {
  const d = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate() + offset,
    12,
  );
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
export function nextReview(step: number, rating: Rating, now = new Date()) {
  const next =
    rating === "Again"
      ? 0
      : rating === "Hard"
        ? Math.max(0, step - 1)
        : Math.min(5, step + (rating === "Easy" ? 2 : 1));
  const days = rating === "Hard" ? 1 : [1, 2, 4, 7, 16, 30][next];
  return { step: next, due: dateKey(now, days) };
}
