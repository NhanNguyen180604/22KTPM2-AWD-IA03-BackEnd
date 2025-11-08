import { Body, Controller, Inject, Post } from '@nestjs/common';
import { UserRegisterDto } from './dtos/register.dto';
import { UserService } from './user.service';
import { UserLoginDto } from './dtos/login.dto';
import { JwtService } from '@nestjs/jwt';

@Controller('users')
export class UserController {
    constructor(
        private readonly userService: UserService,
        @Inject(JwtService)
        private readonly jwtService: JwtService,
    ) { }

    @Post('register')
    register(@Body() dto: UserRegisterDto) {
        return this.userService.register(dto);
    }

    @Post('login')
    async login(@Body() dto: UserLoginDto) {
        try {
            const loginResult = await this.userService.login(dto);
            const payload = {
                id: loginResult.id,
            }
            return {
                id: loginResult.id,
                message: 'Stand proud. You entered the correct credentials.',
                access_token: this.jwtService.sign(payload),
            }
        }
        catch (error) {
            return {
                id: 'No ID cuz invalid credentials',
                message: 'No token? **Insert Megamind Meme**',
                errorDetails: error.message,
            }
        }
    }
}
