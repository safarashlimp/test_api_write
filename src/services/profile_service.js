import { connectionDB } from "../config/db.js";
import { calculateAge } from "../utils/helper.js";
import fs from "fs";
import path from "path";
export class ProfileService {
  constructor() {
    this.init();
  }

  async init() {
    this.db = await connectionDB();
  }

  //Create Profile

  async create(data, file) {
    const { full_name, dob, address, state_id, district_id, } = data;
    const user_id = data.user_id || null// assuming user_id is passed in data
    const photo = file?.filename || null;
    const age = dob ? calculateAge(dob) : null;

    const [result] = await this.db.execute(
      `INSERT INTO profiles ( full_name, dob, age, address, state_id, district_id, photo)
       VALUES ( ?, ?, ?, ?, ?, ?, ?)`,
      [ full_name, dob, age, address, state_id, district_id, photo]
    );

    return result.insertId;
  }


  //Get all profiles
  async getAll() {
    const [profiles] = await this.db.execute(
      `SELECT profiles.* , states.state_name, districts.district_name
        FROM profiles JOIN states ON profiles.state_id = states.id
        JOIN districts ON profiles.district_id = districts.id
        ORDER BY profiles.id DESC

      `
    );
    return profiles;
  }
  // Get profile by ID
  async getById(id) {
    const [profiles] = await this.db.execute(
      "SELECT * FROM profiles WHERE id = ?",
      [id]
    );
    return profiles[0] || null;
  }

  //Update profile
  async update(id, data, file) {
    const { full_name, dob, address, state_id, district_id } = data;
    const photo = file?.filename || null;
    const age = dob ? calculateAge(dob) : null;

    // Check existing
    const [existing] = await this.db.execute(
      "SELECT * FROM profiles WHERE id = ?",
      [id]
    );
    if (!existing.length) throw new Error("Profile not found");

    const oldPhoto = existing[0].photo;

    // delete old photo if new uploaded
    if (photo && oldPhoto) {
      const oldPath = path.join("uploads", oldPhoto);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }

    await this.db.execute(
      `UPDATE profiles
       SET full_name = ?, dob = ?, age = ?, address = ?, state_id = ?, district_id = ?, photo = ?
       WHERE id = ?`,
      [
        full_name || existing[0].full_name,
        dob || existing[0].dob,
        age || existing[0].age,
        address || existing[0].address,
        state_id || existing[0].state_id,
        district_id || existing[0].district_id,
        photo || existing[0].photo,
        id,
      ]
    );

    return true;
  }

  // Delete profile
  async delete(id) {
    const [existing] = await this.db.execute(
      "SELECT * FROM profiles WHERE id = ?",
      [id]
    );
    if (!existing.length) throw new Error("Profile not found");

    const oldPhoto = existing[0].photo;
    if (oldPhoto) {
      const oldPath = path.join("uploads", oldPhoto);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }

    await this.db.execute("DELETE FROM profiles WHERE id = ?", [id]);
    return true;
  }
}
