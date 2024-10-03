import {
  Controller,
  Get,
  Req,
  UseGuards,
  Post,
  HttpException,
  HttpStatus,
  Body,
  Query,
} from '@nestjs/common';
import { DoctorService } from './doctor.service';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { RolesGuard } from '@app/auth/guard/roles.guard';
import { Roles } from '@app/auth/decorators/roles.decorator';
import { IRole } from '@app/common/types/type';
import { DoctorFilterDto } from './dto/filters.dto';

@Controller('doctors')
@ApiBearerAuth()
@ApiTags('doctor')
@UseGuards(RolesGuard)
export class DoctorController {
  constructor(private readonly doctorService: DoctorService) {}

  @Get('/')
  @Roles(IRole.CUSTOMER, IRole.ADMIN)
  @ApiOperation({ summary: 'Get doctors' })
  @ApiResponse({
    status: 200,
    description: 'doctors response.',
  })
  @ApiResponse({
    status: 400,
    description: 'doctor availability slots response.',
  })
  async getDoctors(@Req() req: any, @Query() query: DoctorFilterDto) {
    const filters = { ...query } as any;
    return await this.doctorService.getDoctors(filters);
  }

  // @Post('/slots')
  // @Roles(IRole.DOCTOR)
  // @ApiOperation({ summary: 'Save doctor availability slots' })
  // @ApiBody({
  //   type: [AvailabilitySlot],
  // })
  // @ApiResponse({
  //   status: 200,
  //   description: 'doctor availability slots response.',
  //   type: [AvailabilitySlot],
  // })
  // @ApiResponse({
  //   status: 400,
  //   description: 'doctor availability slots response.',
  // })
  // async saveAvailabilitySlots(
  //   @Req() req: any,
  //   @Body() body: AvailabilitySlot[],
  // ) {
  //   const userId = req.user.uid;
  //   const payload = body;
  //   if (!Array.isArray(payload)) {
  //     throw new HttpException('Invalid payload', HttpStatus.BAD_REQUEST);
  //   }
  //   return await this.availabilityService.saveAvailabilitySlots(
  //     userId,
  //     payload,
  //   );
  // }
}
