import { Controller, Get, Put, Body, Req, UseGuards } from '@nestjs/common';
import { ProfileService } from './profile.service';
import { ProfileDto } from './dto/profile.dto';
import { RolesGuard } from '../auth/guard/roles.guard';
import { IApiResponse, IUnsafeObject } from '@common/types';
import {
  ApiOperation,
  ApiResponse,
  ApiTags,
  ApiBearerAuth,
} from '@nestjs/swagger';

@Controller('profile')
@ApiBearerAuth()
@ApiTags('profile')
@UseGuards(RolesGuard)
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Get()
  @ApiOperation({ summary: 'Fetch profile details' })
  @ApiResponse({
    status: 200,
    description: 'Profile fetched successfully.',
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request.',
  })
  async getProfile(@Req() req: any): Promise<IApiResponse<IUnsafeObject>> {
    console.log('THE REQUST OBJECT - ', req);
    const userId = req.user.uid;
    return this.profileService.getProfile(userId);
  }

  @Put()
  @ApiOperation({ summary: 'Update profile details' })
  @ApiResponse({
    status: 200,
    description: 'Profile updated successfully.',
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request.',
  })
  async updateProfile(
    @Req() req: any,
    @Body() profileDto: ProfileDto,
  ): Promise<IApiResponse<IUnsafeObject>> {
    console.log('THE REQUST OBJECT - ', req);
    const userId = req.user.uid;
    return this.profileService.updateProfile(userId, profileDto);
  }
}
