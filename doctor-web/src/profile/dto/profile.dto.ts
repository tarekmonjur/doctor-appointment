import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsNumber } from 'class-validator';

export class ProfileDto {
  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ description: 'Name of the profile' })
  name?: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ description: 'Email of the profile' })
  email?: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ description: 'Photo URL of the profile' })
  photoUrl?: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ description: 'Bio of the profile' })
  bio?: string;

  @IsOptional()
  @IsNumber()
  @ApiPropertyOptional({ description: 'Experience of the profile' })
  experience?: number;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ description: 'Expertise of the profile' })
  expertiseList?: string[];
}
