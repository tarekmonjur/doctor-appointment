import { FirebaseService } from '@app/firebase/firebase.service';
import { Injectable } from '@nestjs/common';
import { v7 as uuidv7 } from 'uuid';
import { BookingFilterDto } from './dto/filters.dto';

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

  async updateBooking(bookingId: string, payload: any) {
    return true;
  }
}
