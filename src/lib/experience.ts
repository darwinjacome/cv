export const CAREER_START_DATE = "2013-09-30";

export function getCompletedYears(startDate: string, today = new Date()) {
  const [year, month, day] = startDate.split("-").map(Number);
  const anniversaryHasPassed =
    today.getMonth() + 1 > month ||
    (today.getMonth() + 1 === month && today.getDate() >= day);

  return Math.max(0, today.getFullYear() - year - (anniversaryHasPassed ? 0 : 1));
}
