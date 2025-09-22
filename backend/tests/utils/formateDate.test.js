const formatDate = require("../../utils/formatDate");

describe("formatDate", () => {
  it("formats a valid date", () => {
    expect(formatDate(new Date("2023-01-01"))).toBe("January 1, 2023");
  });
  it("returns null for invalid date", () => {
    expect(formatDate("invalid")).toBeNull();
  });
  it("returns null for null input", () => {
    expect(formatDate(null)).toBeNull();
  });
});
