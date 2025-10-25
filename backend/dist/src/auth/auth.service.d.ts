import { UsersService } from '../users/users.service';
export declare class AuthService {
    private usersService;
    constructor(usersService: UsersService);
    validateUser(email: string, password: string): Promise<import("../users/users.service").User>;
    login(user: any): Promise<{
        accessToken: string;
        user: {
            _id: any;
            name: any;
            email: any;
        };
    }>;
}
