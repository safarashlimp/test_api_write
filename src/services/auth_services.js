import bcrypt from "bcryptjs";

export class AuthService {
  constructor(db) {
    this.db = db;
  }

  async register(userData) {
    const { customer_id, username, password, full_name, email, phone, role } =
      userData;
    const [existing] = await this.db.execute(
      "SELECT * FROM users WHERE username = ?",
      [username]
    );
    if (existing.length > 0) {
      throw new Error("Username already exists ❌");
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const [result] = await this.db.execute(
      `INSERT INTO users (customer_id, username, password, full_name, email, phone, role)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        customer_id,
        username,
        hashedPassword,
        full_name,
        email,
        phone || null,
        role || "patient",
      ]
    );
    return { message: "User registered ✅", userId: result.insertId };
  }

  async login(customer_id, username, password) {
    const [users] = await this.db.execute(
      `SELECT * FROM users WHERE customer_id = ? AND username = ?`,
      [customer_id, username]
    );

    if (users.length === 0) throw new Error("Invalid credentials");

    const user = users[0];
    const match = await bcrypt.compare(password, user.password);

    if (!match) throw new Error("Invalid credentials");

    return user;
  }
}
