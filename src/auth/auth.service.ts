import { Injectable } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { RegisterDto } from './dto/registerUser.dto';
import bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/loginUser.dto';
import { Role } from 'src/user/user.types';

@Injectable()
export class AuthService {
  constructor(
    private readonly userservice: UserService,
    private readonly jwtService: JwtService,
  ) {}
  async registerUser(registerUserDto: RegisterDto) {
    const saltround = 10;
    const hash = await bcrypt.hash(registerUserDto.password, saltround);

    const user = await this.userservice.createUser({
      ...registerUserDto,
      password: hash,
    });

    const payload = { sub: user._id };

    const token = await this.jwtService.signAsync(payload);
    return token;
  }

  async loginUser(loginUserDto: LoginDto) {
    const user = await this.userservice.checkuser(loginUserDto);

    const payload = { sub: user._id, role: 'admin' };

    const token = await this.jwtService.signAsync(payload);

    return token;
  }
}
