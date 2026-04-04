import { Body, Controller, Delete, Get, Param, Put } from '@nestjs/common';
import { Session } from '@thallesp/nestjs-better-auth';
import type { UserSession } from '@thallesp/nestjs-better-auth';
import { TracksService } from './tracks.service';
import { UpdateTracksOrderDto } from './dto/updateOrder.dto';

@Controller('tracks')
export class TracksController {
  constructor(private readonly tracksService: TracksService) {}

  @Put('reorder/:id_album')
  updateOrder(
    @Session() session: UserSession,
    @Param('id_album') id_album: string,
    @Body() updateTracksOrderDto: UpdateTracksOrderDto,
  ) {
    return this.tracksService.updateTracksOrder(
      id_album,
      session.user.id,
      updateTracksOrderDto.id_tracks,
    );
  }

  @Get('order/:id_album')
  findTracklist(
    @Session() session: UserSession,
    @Param('id_album') id_album: string,
  ) {
    return this.tracksService.findTrackList(id_album, session.user.id);
  }

  @Delete('order/:id_album')
  resetOrder(
    @Session() session: UserSession,
    @Param('id_album') id_album: string,
  ) {
    return this.tracksService.resetOrder(id_album, session.user.id);
  }
}
