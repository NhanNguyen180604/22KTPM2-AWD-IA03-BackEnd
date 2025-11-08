import { ConflictException, Inject, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { UserRegisterDto } from './dtos/register.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity';
import { Repository } from 'typeorm';
import bcrypt from 'node_modules/bcryptjs';
import { UserLoginDto } from './dtos/login.dto';

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>,
    ) { }

    async register(dto: UserRegisterDto) {
        const duplicateEmailUser = await this.findOneByEmail(dto.email);
        if (duplicateEmailUser) {
            throw new ConflictException(`User with this email "${dto.email}" already exists`);
        }

        const salt = bcrypt.genSaltSync();
        const hashedPassword = bcrypt.hashSync(dto.password, salt);
        let newUser = this.usersRepository.create({
            email: dto.email,
            password: hashedPassword,
        });

        newUser = await this.usersRepository.save(newUser);
        return {
            id: newUser.id,
            email: newUser.email,
        };
    }

    async findOneByEmail(email: string): Promise<User | null> {
        return this.usersRepository.findOne({
            where: { email }
        });
    }

    async login(dto: UserLoginDto) {
        const user = await this.findOneByEmail(dto.email);
        if (!user){
            throw new NotFoundException("User not found");
        }
        if (!bcrypt.compareSync(dto.password, user.password)) {
            throw new UnauthorizedException("Invalid login credential");
        }

        return {
            ...user,
            password: '',
        };
    }
}
