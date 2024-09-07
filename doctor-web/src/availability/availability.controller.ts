import {
  Controller,
  Get,
  Req,
  UseGuards,
  Post,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { AvailabilityService } from './availability.service';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { RolesGuard } from '@app/auth/guard/roles.guard';
import { Roles } from '@app/auth/decorators/roles.decorator';
import { IRole } from '@app/common/types/type';

@Controller('availability')
@ApiBearerAuth()
@ApiTags('availability')
@UseGuards(RolesGuard)
export class AvailabilityController {
  constructor(private readonly availabilityService: AvailabilityService) {}

  @Get('/slots')
  @Roles(IRole.DOCTOR, IRole.ADMIN)
  @ApiOperation({ summary: 'Get doctor availability' })
  @ApiResponse({
    status: 200,
    description: 'doctor availability slots response.',
  })
  @ApiResponse({
    status: 400,
    description: 'doctor availability slots response.',
  })
  async getAvailabilitySlots(@Req() req: any) {
    let userId;
    if (req.user.role !== IRole.ADMIN) {
      userId = req.user.uid;
    }

    return await this.availabilityService.getAvailabilitySlots(userId);
  }

  @Post('/slots')
  @Roles(IRole.DOCTOR)
  @ApiOperation({ summary: 'Save doctor availability slots' })
  @ApiResponse({
    status: 200,
    description: 'doctor availability slots response.',
  })
  @ApiResponse({
    status: 400,
    description: 'doctor availability slots response.',
  })
  async saveAvailabilitySlots(@Req() req: any) {
    const userId = req.user.uid;
    const payload = req.body;
    if (!Array.isArray(payload)) {
      throw new HttpException('Invalid payload', HttpStatus.BAD_REQUEST);
    }
    return await this.availabilityService.saveAvailabilitySlots(
      userId,
      payload,
    );
  }
}
