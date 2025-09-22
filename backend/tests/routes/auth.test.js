const request = require("supertest");
const app = require("../../server");

describe("POST /api/auth/register", () => {
  it("registers a new user", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        username: "test",
        email: "test@example.com",
        password: "Password123!",
      });
    expect(res.statusCode).toBe(201);
  });

  it("fails on duplicate email", async () => {
    await request(app)
      .post("/api/auth/register")
      .send({
        username: "test2",
        email: "test@example.com",
        password: "Password123!",
      });
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        username: "test3",
        email: "test@example.com",
        password: "Password123!",
      });
    expect(res.statusCode).toBe(409);
  });
});
