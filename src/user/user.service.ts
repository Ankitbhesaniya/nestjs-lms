import { ConflictException, Injectable } from '@nestjs/common';
import { RegisterDto } from 'src/auth/dto/registerUser.dto';
import { User } from './schemas/user.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import bcrypt from 'bcrypt';
import { LoginDto } from 'src/auth/dto/loginUser.dto';

@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}
  async createUser(registerUserDto: RegisterDto) {
    try {
      return await this.userModel.create({
        fname: registerUserDto.fname,
        lname: registerUserDto.lname,
        email: registerUserDto.email,
        password: registerUserDto.password,
      });
    } catch (error: unknown) {
      const duplicatecode = 11000;
      const e = error as { code?: number };
      if (e.code === duplicatecode) {
        throw new ConflictException('email already exits ');
      }

      throw error;
    }
  }

  async checkuser(loginUserDto: LoginDto) {
    const user = await this.userModel.findOne({ email: loginUserDto.email });

    if (!user) {
      throw new ConflictException('email not exits ');
    }
    const ismatch = await bcrypt.compare(loginUserDto.password, user.password);

    if (!ismatch) {
      throw new ConflictException('password is not correct ');
    }

    return user;
  }

  async getuserbyid(id: string) {
    const user = await this.userModel.findOne({ _id: id });

    return user;
  }
}
