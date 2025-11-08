import { Allow } from "class-validator";

export class UserLoginDto {
    @Allow()
    email: string;

    @Allow()
    password: string;
}