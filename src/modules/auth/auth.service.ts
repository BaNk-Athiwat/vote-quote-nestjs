import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';
import { UserDto } from '../user/dto/user.dto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UserService,
    private jwtService: JwtService,
  ) {}

  async validateUser(username: string, password: string) {
    const user = await this.usersService.findByUsername(username);
    if (user && user.password === password) {
      const result: UserDto = {
        id: user.id,
        username: user.username,
        name: user.name,
        createdAt: user.create_date,
        updatedAt: user.update_date,
      };
      return result;
    }
    throw new UnauthorizedException('Invalid credentials');
  }

  login(user: UserDto) {
    const payload = {
      name: user.name,
      username: user.username,
      userUuid: user.id,
    };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
