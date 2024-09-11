import { FirebaseService } from '@app/firebase/firebase.service';
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
// import { v7 as uuidv7 } from 'uuid';
import { BookingFilterDto } from '@app/booking/dto/filters.dto';
import { BookingUpdateDto, BookingDto } from '@app/booking/dto/booking.dto';
import { IUnsafeObject } from '@app/common/types';
import { IPaymentStatus } from './type';

@Injectable()
export class BookingService {
  constructor(private readonly firebaseService: FirebaseService) {}

  async getBookings(filters: BookingFilterDto) {
    const fireStore = this.firebaseService.getFireStore();
    let bookingsRef: any = fireStore.collection(
      this.firebaseService.collections.bookings,
    );

    if (filters) {
      for (const filter in filters) {
        bookingsRef = bookingsRef.where(filter, '==', filters[filter]);
      }
    }

    const bookingsDocs = await bookingsRef.get();

    return await Promise.all(
      bookingsDocs.docs.map(async (doc: any) => {
        const booking = doc.data();
        let customer = null;
        if (booking?.customer) {
          const customerSnap = await booking.customer.get();
          customer = customerSnap.data();
        }
        let service = null;
        if (booking?.service) {
          const serviceSnap = await booking.service.get();
          service = serviceSnap.data();
        }
        let slot = null;
        if (booking?.slot) {
          const slotSnap = await booking.slot.get();
          slot = slotSnap.data();
        }

        return {
          ...booking,
          customer,
          service,
          slot,
        };
      }),
    );
  }

  async updateBooking(bookingId: string, payload: BookingUpdateDto) {
    const fireStore = this.firebaseService.getFireStore();
    const bookingData = (
      await fireStore
        .collection(this.firebaseService.collections.bookings)
        .doc(bookingId)
        .get()
    ).data() as BookingDto;

    if (!bookingData?.booking_id) {
      throw new HttpException('No booking found', HttpStatus.BAD_REQUEST);
    }

    const updatePayload = {
      date: payload?.date || bookingData?.date,
      service_id: payload?.service_id || bookingData?.service_id,
      slot_id: payload?.slot_id || bookingData?.slot_id,
      status: payload?.status || bookingData?.status,
      payment: {
        transaction_id:
          payload?.payment?.transaction_id ||
          bookingData?.payment?.transaction_id ||
          '',
        amount: payload?.payment?.amount || bookingData?.payment?.amount || '',
        status:
          payload?.payment?.status ||
          bookingData?.payment?.status ||
          IPaymentStatus.PENDING,
      },
    } as IUnsafeObject;

    if (payload?.slot_id) {
      updatePayload.slot = fireStore.doc(
        `${this.firebaseService.collections.availability_slots}/${updatePayload?.slot_id}`,
      );
    }

    if (payload?.service_id) {
      updatePayload.services = fireStore.doc(
        `${this.firebaseService.collections.services}/${updatePayload?.service_id}`,
      );
    }

    updatePayload.updated_at = new Date().toISOString();

    await fireStore
      .collection(this.firebaseService.collections.bookings)
      .doc(bookingData?.booking_id)
      .set(updatePayload, { merge: true });

    return true;
  }
}
