import fs from "fs";
import path from "path";
import { hashPassword } from "../utils";
const filePath = path.join(__dirname, "users.json");

export interface User {
  id: string;
  username?: string;
  hashedPassword: string;
  email: string;
  createdAt: number;
  modifiedAt?: number;
  salt?: string;
  role?: "user" | "admin";
}

// Get users array from JSON
export const getUsers = (): User[] => {
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data) as User[];
};
  
// Check user existance
export const checkUserExistanceByEmail = (email: string) => {
  const users = getUsers();
  return users.some((user) => user.email === email);
};

// Get user by email
export const getUserByEmail = (email: User["email"]): User | undefined => {
  const users = getUsers();
  return users.find((user) => user.email === email);
};

// get user by ID
export const getUserById = (id: User["id"]): User | undefined => {
  const users = getUsers();
  return users.find((user) => user.id === id);
};

// Save users array to JSON
export const saveUsers = (users: User[]): void => {
  fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
};

// Add single user object to JSON
export const addUser = (newUser: User) => {
  const users = getUsers();
  users.push(newUser);
  saveUsers(users);
};

// Delete single user object form JSON by id / email
export const deleteUserByEmail = (email: string) => {
  const users = getUsers();
  // const index = users.indexOf((user) => (user.email === email))
  const newUsers = users.filter((user) => user.email !== email).filter(Boolean);
  saveUsers(newUsers);
};

// Update password for single user form JSON by email
export const updateUserPasswordByEmail = (email: string, newPassword: string) => {
  const user = getUserByEmail(email);
  if (!user) {
    // console.error("UpdateError: User not found");
    throw new Error("UpdateError: User not found")
  }
  deleteUserByEmail(email);
  const hashedPassword = hashPassword(newPassword)
  const updatedUser: User = {
    ...user,
    hashedPassword,
    modifiedAt: Date.now(),
  };
  const users = getUsers();
  users.push(updatedUser);
  saveUsers(users);
};
