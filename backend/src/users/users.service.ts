import { Injectable } from '@nestjs/common';

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

@Injectable()
export class UsersService {
  private users: User[] = [
    { id: 1, name: 'Van Cabrera', email: 'van@example.com', password: '123456' },
    { id: 2, name: 'Jane Doe', email: 'jane@example.com', password: 'abcdef' },
  ];

  findAll() {
    return this.users;
  }

  findOne(id: number) {
    return this.users.find(user => user.id === id);
  }

  findByEmail(email: string) {
    return this.users.find(user => user.email === email);
  }

  create(userData: Partial<User>) {
    const newUser: User = {
      id: this.users.length + 1,
      name: userData.name || 'Unnamed',
      email: userData.email!,
      password: userData.password || '',
    };
    this.users.push(newUser);
    return newUser;
  }
}
