import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsArray, IsNumber } from 'class-validator';
import { AddressDto } from './address.dto';
import { Type } from 'class-transformer';

export class ProfileDto {
  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ description: 'Display name of the profile' })
  display_name?: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ description: 'User name of the profile' })
  user_name?: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ description: 'Email of the profile' })
  email?: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ description: 'Role of the profile' })
  role?: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ description: 'Phone of the profile' })
  phone?: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ description: 'Title of the profile' })
  title?: string;

  @IsOptional()
  @IsString()
  photoUrl?: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ description: 'Bio of the profile' })
  bio?: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ description: 'Gender of the profile' })
  gender?: string;

  @IsOptional()
  @IsNumber()
  @ApiPropertyOptional({ description: 'Age of the profile' })
  age?: number;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ description: 'Experience of the profile' })
  experience?: string;

  @IsOptional()
  @IsArray()
  @ApiPropertyOptional({
    description: 'Expertise of the profile',
    type: [String],
  })
  expertiseList?: string[]; // Specify the type inside the array

  @IsOptional()
  @IsArray()
  @ApiPropertyOptional({
    description: 'Services of the profile',
    type: [String],
  })
  services?: string[]; // Specify the type inside the array

  @IsOptional()
  // @ValidateNested()
  @Type(() => AddressDto) // Ensure class-transformer is installed and used
  @ApiPropertyOptional({
    description: 'The address information of the location',
    type: AddressDto,
  })
  location?: AddressDto;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ description: 'CreatedAt timestamp' })
  createdAt?: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ description: 'UpdatedAt timestamp' })
  updatedAt?: string;
}
