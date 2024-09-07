import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { IDay } from '../type';

export class AvailabilitySlot {
  @IsString()
  @ApiProperty({ description: 'Slot id' })
  slot_id: string;

  @IsString()
  @ApiProperty({ description: 'Doctor id' })
  uid: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ description: 'Slot day' })
  day: IDay;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ description: 'Slot start time' })
  start_time: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ description: 'Slot end time' })
  end_time: string;

  @IsString()
  @IsOptional()
  @ApiProperty({ description: 'Slot duration' })
  duration: number;

  @IsString()
  @IsOptional()
  @ApiProperty({ description: 'Slot created at' })
  created_at?: string;

  @IsString()
  @IsOptional()
  @ApiProperty({ description: 'Slot updated at' })
  updated_at?: string;
}
