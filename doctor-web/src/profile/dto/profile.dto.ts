import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsArray } from 'class-validator';

export class ProfileDto {
  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ description: 'Name of the profile' })
  name?: string;

  @IsOptional()
  @IsString()
  photoUrl?: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ description: 'Bio of the profile' })
  bio?: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ description: 'Experience of the profile' })
  experience?: string;

  @IsOptional()
  @IsArray()
  @ApiPropertyOptional({ description: 'Expertise of the profile' })
  expertiseList?: [];
}
