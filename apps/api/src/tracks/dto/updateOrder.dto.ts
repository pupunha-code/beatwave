import { IsArray, IsString, ArrayMinSize } from 'class-validator';
import type { UpdateTrackOrderPayload } from '@beatwave/types';

export class UpdateTracksOrderDto implements UpdateTrackOrderPayload {
  @IsArray()
  @IsString({ each: true })
  @ArrayMinSize(1)
  id_tracks: string[];
}
