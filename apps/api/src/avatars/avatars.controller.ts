import {
  Body,
  Controller,
  Delete,
  ForbiddenException,
  Get,
  Param,
  Patch,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { AllowAnonymous, Session } from '@thallesp/nestjs-better-auth';
import type { UserSession } from '@thallesp/nestjs-better-auth';
import { FileInterceptor } from '@nestjs/platform-express';
import { StorageService } from 'src/storage/storage.service';
import { AvatarsService } from './avatars.service';
import { UpdateAvatarDto } from './dto/update-avatar.dto';

@Controller('avatars')
export class AvatarsController {
  constructor(
    private readonly avatarsService: AvatarsService,
    private readonly storageServices: StorageService,
  ) {}

  @AllowAnonymous()
  @Throttle({ default: { ttl: 60_000, limit: 5 } })
  @Post()
  @UseInterceptors(FileInterceptor('file'))
  async create(@UploadedFile() file: Express.Multer.File) {
    return this.storageServices.uploadFile({
      file,
      isPublic: true,
    });
  }

  @AllowAnonymous()
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.avatarsService.findOne(id);
  }

  @Patch(':id')
  update(
    @Session() session: UserSession,
    @Param('id') id: string,
    @Body() { photoURL }: UpdateAvatarDto,
  ) {
    if (session.user.id !== id) {
      throw new ForbiddenException();
    }

    return this.avatarsService.update(id, photoURL);
  }

  @Delete('avatar/:key')
  async remove(@Session() session: UserSession, @Param('key') key: string) {
    const isOwner = await this.avatarsService.userOwnsAvatarKey(
      session.user.id,
      key,
    );

    if (!isOwner) {
      throw new ForbiddenException();
    }

    return this.storageServices.removeFile(key);
  }
}
