export interface User {
  id: number;
  // name: string,
  password: string;
  email: string;
  _created_at: number;
}


export let users: User[] = [
  {
    id: 12,
    // name: "joe",
    password: "pass@123",
    email: "moo@bar.com",
    _created_at: Date.now()
  }
];
