import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { User } from 'src/users/entities/user.entity';
import * as bcrypt from 'bcrypt';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private JwtService: JwtService
    ) {}
    async register(email: string, pass: string){
        const hashedPassword = await bcrypt.hash(pass, 10);

        const salt = await this.usersService.create({
            email,
            password: hashedPassword
        })
    }
}
