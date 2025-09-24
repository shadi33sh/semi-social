import dayjs from "dayjs";

function formatDate(publishedAt) {
  const today = dayjs().startOf("day"); // Start of today
  const publishedDate = dayjs(publishedAt);

  if (publishedDate.isSame(today, "day")) {
    return "Today"; // Display "Today" if the date is today
  }

  return publishedDate.format("MMMM D, YYYY"); // Example: "March 15, 2025"
}
export default formatDate
