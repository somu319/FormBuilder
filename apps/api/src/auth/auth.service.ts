import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { randomUUID } from 'crypto';
import { LoginDto, RegisterDto } from './dto';

interface UserRecord {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
}

@Injectable()
export class AuthService {
  private users = new Map<string, UserRecord>();

  constructor(private readonly jwtService: JwtService) {}

  async register(payload: RegisterDto) {
    const passwordHash = await bcrypt.hash(payload.password, 10);
    const user: UserRecord = {
      id: randomUUID(),
      name: payload.name,
      email: payload.email.toLowerCase(),
      passwordHash,
    };

    this.users.set(user.email, user);
    return this.issueToken(user);
  }

  async login(payload: LoginDto) {
    const user = this.users.get(payload.email.toLowerCase());
    if (!user || !(await bcrypt.compare(payload.password, user.passwordHash))) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.issueToken(user);
  }

  oauthPlaceholder(provider: string) {
    return {
      provider,
      status: 'placeholder',
      message: 'Wire Passport strategy and provider credentials here.',
    };
  }

  private issueToken(user: UserRecord) {
    const accessToken = this.jwtService.sign({ sub: user.id, email: user.email });
    return {
      accessToken,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    };
  }
}
