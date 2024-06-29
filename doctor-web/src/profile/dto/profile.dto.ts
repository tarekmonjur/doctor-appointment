import { ApiPropertyOptional } from '@nestjs/swagger';

export class ProfileDto {
  @ApiPropertyOptional({ description: 'Name of the profile' })
  name?: string;

  @ApiPropertyOptional({ description: 'Email of the profile' })
  email?: string;

  @ApiPropertyOptional({ description: 'Photo URL of the profile' })
  photoUrl?: string;

  @ApiPropertyOptional({ description: 'Bio of the profile' })
  bio?: string;

  @ApiPropertyOptional({ description: 'Experience of the profile' })
  experience?: number;

  @ApiPropertyOptional({ description: 'Expertise of the profile' })
  expertiseList?: string[];
}
