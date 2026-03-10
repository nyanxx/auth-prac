import fs from "fs";
import path from "path";
const filePath = path.join(__dirname, "users.json");

export interface User {
  id: string;
  name?: string,
  hashedPassword: string;
  email: string;
  createdAt: number;
}

// Get users from JSON
export const getUsers = (): User[] => {
  const data = fs.readFileSync(filePath, "utf-8")
  return JSON.parse(data) as User[]
}

// Save users to JSON
export const saveUsers = (users: User[]): void => {
  fs.writeFileSync(filePath, JSON.stringify(users, null, 2))
}

// Add single user to JSON
export const addUser = (newUser: User) => {
  const users = getUsers()
  users.push(newUser)
  saveUsers(users)
}

// TODO: Delete single user form JSON with id / email


// TODO: Update single user data from JSON with id / email


// interface User = {
//     id: number,
//     username: string,
//     email: string,
//     password_hash: string,
//     salt?: string
//     created_at: string,
//     role: "user" | "admin"
// }