import { FirebaseService } from '@app/firebase/firebase.service';
import { IAvailabilitySlot, IDay } from './type';
import { Injectable } from '@nestjs/common';
import { v7 as uuidv7 } from 'uuid';
import { IRole } from '@app/common/types/type';
import { DoctorFilterDto } from './dto/filters.dto';

@Injectable()
export class DoctorService {
  constructor(private readonly firebaseService: FirebaseService) {}

  async getDoctors(filters?: DoctorFilterDto) {
    const fireStore = this.firebaseService.getFireStore();

    // const availabilityData = {};
    // const availabilitySnapshot = await fireStore
    //   .collection(this.firebaseService.collections.availability_slots)
    //   .get();
    // availabilitySnapshot.docs.forEach((doc) => {
    //   const data = doc?.data();
    //   if (availabilityData[data?.uid]) {
    //     availabilityData[data?.uid].push(data);
    //   } else {
    //     availabilityData[data?.uid] = [data];
    //   }
    // });

    // get services
    const serviceData = {};
    const serviceIds = [];
    const services = await fireStore
      .collection(this.firebaseService.collections.services)
      .get();
    services.docs.forEach((doc) => {
      const data = doc?.data();
      serviceData[data?.service_id] = data;
      if (
        (data?.name?.trim().toLocaleLowerCase() || '').includes(
          filters?.service?.trim()?.toLocaleLowerCase(),
        )
      ) {
        serviceIds.push(data?.service_id);
      }
    });

    // get doctors
    let doctorRef: any = fireStore.collection(
      this.firebaseService.collections.profiles,
    );
    doctorRef = doctorRef.where('role', '==', IRole.DOCTOR);
    if (filters?.service && serviceIds.length) {
      doctorRef = doctorRef.where('services', 'array-contains-any', serviceIds);
    }

    const doctorSnapshot = await doctorRef.get();
    return doctorSnapshot.docs.map((doc: any) => {
      const data = doc.data();

      // filter by name
      if (
        filters?.name &&
        !(data?.display_name?.toLocaleLowerCase() || '').includes(
          filters?.name?.trim()?.toLocaleLowerCase(),
        )
      ) {
        return;
      }

      // filter by skills
      if (filters?.expertise && Array.isArray(data?.expertiseList)) {
        const hasExpertise = data?.expertiseList?.some((ex: string) =>
          (ex?.trim()?.toLocaleLowerCase() || '').includes(
            filters?.expertise?.trim()?.toLocaleLowerCase(),
          ),
        );
        if (!hasExpertise) {
          return;
        }
      }

      if (!data?.availability_days) {
        data.availability_days = [];
      }

      // get ratings
      data.star_rating = Math.floor(Math.random() * 4);
      if (data?.ratings && Object.keys(data?.ratings).length) {
        const ratings = (Object.values(data?.ratings) ?? []).reduce(
          (p, c) => +p + +c,
          0,
        );
        data.star_rating = Math.ceil(ratings as number);
      }

      // get doctor services
      if (Array.isArray(data?.services) && data?.services.length) {
        data.services = data?.services.map(
          (serviceId) => serviceData[serviceId] ?? undefined,
        );
      }

      return data;
    });
  }
}
