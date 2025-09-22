/**
 * Formats a JavaScript Date object into 'Month Day, Year' string.
 * @param {Date} date
 * @returns {string|null}
 */
function formatDate(date) {
  if (!date || isNaN(new Date(date))) return null;
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

module.exports = formatDate;
