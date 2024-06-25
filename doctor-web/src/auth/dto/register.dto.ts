import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
  @ApiProperty({ description: 'Name of the user' })
  name: string;

  @ApiProperty({ description: 'Email of the user' })
  email: string;

  @ApiProperty({ description: 'Password of the user' })
  password: string;

  @ApiProperty({ description: "User's role", enum: ['doctor', 'customer'] })
  role: 'admin' | 'doctor' | 'customer';

  @ApiProperty({ description: 'Google Authentication Token' })
  token?: string;

  @ApiProperty({ description: 'Providers type', enum: ['apple', 'google'] })
  provider?: 'google' | 'apple';

  @ApiProperty({ description: 'Email Verify Key' })
  isVerified?: boolean;
}
