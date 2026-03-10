export interface User {
  id: number;
  name?: string,
  // password: string;
  hashedPassword: string;
  email: string;
  createdAt: number;
}

export let users: User[] = [
  {
    id: 12,
    name: "moo",
    hashedPassword: "pass@123",
    email: "moo@bar.com",
    createdAt: Date.now()
  },
  {
    id: 99,
    name: "pun",
    hashedPassword: "10000:42dd6b5fcf103d3c0dc2551d84123861:1218e5003325ef202807e26e22dd0fac20b1ae766edc379893eec81bd7bbe5e5a6f44257fe9d9bbd59a01698d8fdb4453bf6a6039264b32e3d7a66f3765fe26a",
    email: "pun@moo.com",
    createdAt: Date.now()
  }
];


// interface User = {
//     id: number,
//     username: string,
//     email: string,
//     password_hash: string,
//     salt?: string
//     created_at: string,
//     role: "user" | "admin"
// }