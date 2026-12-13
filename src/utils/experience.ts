export function getExperienceDetails() {
  const startDate = new Date(2023, 5, 1); // June 1, 2023
  const now = new Date();

  let totalMonths =
    (now.getFullYear() - startDate.getFullYear()) * 12 +
    (now.getMonth() - startDate.getMonth());
  if (now.getDate() < startDate.getDate()) {
    totalMonths -= 1;
  }
  totalMonths = Math.max(0, totalMonths);

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const displayYears =
    months > 0 ? `${years}.${Math.floor((months / 12) * 10)} Years` : `${years} Years`;

  return {
    years,
    months,
    displayYears,
    sinceLabel: "June 2023 – Present",
  };
}
