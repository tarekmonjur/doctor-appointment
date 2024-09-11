import {
  Body,
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Param,
  Put,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { BookingService } from './booking.service';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { RolesGuard } from '@app/auth/guard/roles.guard';
import { Roles } from '@app/auth/decorators/roles.decorator';
import { IRole } from '@app/common/types/type';
import { BookingUpdateDto, BookingDto } from './dto/booking.dto';
import { BookingFilterDto } from './dto/filters.dto';

@Controller('bookings')
@ApiBearerAuth()
@ApiTags('booking')
@UseGuards(RolesGuard)
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  @Get('/')
  @Roles(IRole.CUSTOMER, IRole.DOCTOR, IRole.ADMIN)
  @ApiOperation({ summary: 'Get Bookings' })
  @ApiQuery({
    name: 'filters',
    type: BookingFilterDto,
    description: 'Filter criteria for booking',
  })
  @ApiResponse({
    status: 200,
    description: 'get user bookings response.',
    type: [BookingDto],
  })
  @ApiResponse({
    status: 400,
    description: 'get user bookings response.',
  })
  async getBookings(@Req() req: any, @Query() query: any) {
    const filters = {} as BookingFilterDto;
    if (req.user.role !== IRole.ADMIN) {
      if (req.user?.role === IRole.CUSTOMER) {
        filters.customer_id = req.user.uid;
      }
      if (req.user?.role === IRole.DOCTOR) {
        filters.doctor_id = req.user.uid;
      }
    }

    if (query?.status) {
      filters.status = query?.status;
    }

    return await this.bookingService.getBookings(filters);
  }

  @Put('/:booking_id')
  @Roles(IRole.DOCTOR, IRole.ADMIN)
  @ApiOperation({ summary: 'Update Booking' })
  @ApiParam({
    name: 'booking_id',
    type: 'string',
    description: 'Booking Id',
  })
  @ApiBody({
    type: BookingUpdateDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Update bookings response.',
    type: BookingDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Update bookings response.',
  })
  async updateBookings(
    @Param('booking_id') bookingId: string,
    @Body() body: BookingUpdateDto,
  ) {
    if (!bookingId) {
      throw new HttpException('Booking Id is required', HttpStatus.BAD_REQUEST);
    }

    return await this.bookingService.updateBooking(bookingId, body);
  }
}
