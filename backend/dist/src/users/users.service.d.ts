export interface User {
    id: number;
    name: string;
    email: string;
    password: string;
}
export declare class UsersService {
    private users;
    findAll(): User[];
    findOne(id: number): User;
    findByEmail(email: string): User;
    create(userData: Partial<User>): User;
}
