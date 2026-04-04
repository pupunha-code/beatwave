import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  AllowAnonymous,
  OptionalAuth,
  Session,
} from '@thallesp/nestjs-better-auth';
import type { UserSession } from '@thallesp/nestjs-better-auth';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  findMe(@Session() session: UserSession) {
    return this.usersService.findMe(session.user.id);
  }

  @Patch('me')
  updateMe(
    @Session() session: UserSession,
    @Body() updateProfileDto: UpdateProfileDto,
  ) {
    return this.usersService.updateMe(session.user.id, updateProfileDto);
  }

  @AllowAnonymous()
  @OptionalAuth()
  @Get('profile/:username')
  findByUsername(
    @Param('username') username: string,
    @Session() session: UserSession | null,
  ) {
    return this.usersService.findByUsername(username, session?.user.id);
  }

  @Post('profile/:username/follow')
  followByUsername(
    @Param('username') username: string,
    @Session() session: UserSession,
  ) {
    return this.usersService.followByUsername(session.user.id, username);
  }

  @Delete('profile/:username/follow')
  unfollowByUsername(
    @Param('username') username: string,
    @Session() session: UserSession,
  ) {
    return this.usersService.unfollowByUsername(session.user.id, username);
  }

  @AllowAnonymous()
  @OptionalAuth()
  @Get('search')
  searchUsers(@Query('query') query: string) {
    return this.usersService.searchUsers(query);
  }

  @AllowAnonymous()
  @OptionalAuth()
  @Get('username-available')
  isUsernameAvailable(
    @Query('username') username: string,
    @Session() session: UserSession | null,
  ) {
    return this.usersService.isUsernameAvailable(username, session?.user.id);
  }
}
