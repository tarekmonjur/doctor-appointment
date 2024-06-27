import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ description: 'Email of the user' })
  email: string;

  @ApiProperty({ description: 'Google Authentication Token' })
  token?: string;

  @ApiProperty({ description: 'Providers type', enum: ['apple', 'google'] })
  provider?: 'google' | 'apple' | false;

  @ApiProperty({ description: "User's role", enum: ['doctor', 'customer'] })
  role: 'admin' | 'doctor' | 'customer';
}
