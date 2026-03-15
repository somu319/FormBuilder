import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto, OAuthCallbackDto, RegisterDto } from './dto';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body() payload: RegisterDto) {
    return this.authService.register(payload);
  }

  @Post('login')
  login(@Body() payload: LoginDto) {
    return this.authService.login(payload);
  }

  @Get('oauth/:provider')
  oauth(@Param('provider') provider: string) {
    return this.authService.oauthPlaceholder(provider);
  }

  @Post('oauth/callback')
  oauthCallback(@Body() payload: OAuthCallbackDto) {
    return this.authService.oauthPlaceholder(payload.provider);
  }
}
