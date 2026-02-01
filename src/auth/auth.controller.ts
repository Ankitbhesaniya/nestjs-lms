import {
  Body,
  Controller,
  Get,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/registerUser.dto';
import { LoginDto } from './dto/loginUser.dto';
import { AuthGuard } from './auth.guard';
import { UserService } from 'src/user/user.service';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authservice: AuthService,
    private readonly userservice: UserService,
  ) {}

  @Post('register')
  async register(@Body() registerUserDto: RegisterDto) {
    const token = await this.authservice.registerUser(registerUserDto);
    return { access_token: token };
  }

  @Post('login')
  async loginuser(@Body() loginUserDto: LoginDto) {
    const token = await this.authservice.loginUser(loginUserDto);
    return { access_token: token };
  }

  @UseGuards(AuthGuard)
  @Get('profile')
  async getprofile(@Request() req) {
    const userId = req.user.sub;

    const user = await this.userservice.getuserbyid(userId);

    return {
      id: user?._id,
      fname: user?.fname,
      email: user?.email,
    };
  }
}
