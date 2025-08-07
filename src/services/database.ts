import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Get current directory in ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Path to the SQLite database file
const dbPath = path.resolve(__dirname, '../../data/database.sqlite');

// Create database directory if it doesn't exist
import { mkdirSync, existsSync } from 'fs';
const dbDir = path.dirname(dbPath);
if (!existsSync(dbDir)) {
  mkdirSync(dbDir, { recursive: true });
}

// Initialize database
const db = new Database(dbPath);

// Create users table if it doesn't exist
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    createdAt TEXT DEFAULT CURRENT_TIMESTAMP
  )
`);

interface User {
  id: number;
  username: string;
  email: string;
  createdAt: string;
}

export const userService = {
  async createUser(username: string, email: string, password: string): Promise<User> {
    try {
      // Check if user already exists
      const existingUser = db.prepare(
        'SELECT id FROM users WHERE email = ? OR username = ?'
      ).get(email, username);

      if (existingUser) {
        throw new Error('User with this email or username already exists');
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Insert new user
      const result = db.prepare(
        'INSERT INTO users (username, email, password) VALUES (?, ?, ?)'
      ).run(username, email, hashedPassword);

      return {
        id: result.lastInsertRowid as number,
        username,
        email,
        createdAt: new Date().toISOString()
      };
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  },

  async findUserByEmail(email: string): Promise<User & { password: string } | null> {
    try {
      return db.prepare(
        'SELECT * FROM users WHERE email = ?'
      ).get(email) as (User & { password: string }) || null;
    } catch (error) {
      console.error('Error finding user:', error);
      throw error;
    }
  },

  async verifyUser(email: string, password: string): Promise<User> {
    try {
      const user = await this.findUserByEmail(email);
      if (!user) {
        throw new Error('Invalid email or password');
      }

      const isValid = await bcrypt.compare(password, user.password);
      if (!isValid) {
        throw new Error('Invalid email or password');
      }

      // Remove password before returning
      const { password: _, ...userWithoutPassword } = user;
      return userWithoutPassword;
    } catch (error) {
      console.error('Error verifying user:', error);
      throw error;
    }
  }
};
