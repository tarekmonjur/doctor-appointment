import { Injectable } from '@nestjs/common';
import { FirebaseService } from './firebase.service';
import { IUnsafeObject } from '@app/common/types';

@Injectable()
export class FirebaseNotificationService {
  constructor(private readonly firebaseService: FirebaseService) {}

  async sendNotificationByTopic(
    receiverId: string,
    senderId: string,
    notificationFunc: (
      receiver: IUnsafeObject<any>,
      sender: IUnsafeObject<any>,
    ) => IUnsafeObject<string>,
    context: IUnsafeObject<any> = {},
  ) {
    try {
      // Get the owners details
      const fireStore = this.firebaseService.getFireStore();
      const receiver: any = (
        await fireStore
          .collection(this.firebaseService.collections.profiles)
          .doc(receiverId)
          .get()
      ).data();

      if (!receiver?.notification_enabled) {
        return;
      }

      const sender: any = (
        await fireStore
          .collection(this.firebaseService.collections.profiles)
          .doc(senderId)
          .get()
      ).data();

      const content = notificationFunc(receiver, sender);
      const data = {
        receiver: JSON.stringify({
          uid: receiver?.uid,
          name: receiver?.display_name,
          role: receiver?.role,
        }),
        sender: JSON.stringify({
          uid: sender?.uid,
          name: sender?.display_name,
          role: sender?.role,
        }),
        context: JSON.stringify(context),
      };

      // console.log({
      //   data,
      //   notification,
      //   token: receiver?.notification_tokens,
      // });

      const result = await this.firebaseService.getMessage().send({
        topic: 'booking',
        data,
        notification: content,
        apns: {
          payload: {
            aps: {
              contentAvailable: true,
              priority: 'high',
            },
          },
        },
        android: {
          priority: 'high',
        },
      });
      console.log('notification result', JSON.stringify(result));
    } catch (error) {
      console.error('notification error', error);
    }
  }

  async sendNotificationByToken(
    receiverId: string,
    senderId: string,
    notificationFunc: (
      receiver: IUnsafeObject<any>,
      sender: IUnsafeObject<any>,
    ) => IUnsafeObject<string>,
    context: IUnsafeObject<any> = {},
  ) {
    try {
      // Get the owners details
      const fireStore = this.firebaseService.getFireStore();
      const receiver: any = (
        await fireStore
          .collection(this.firebaseService.collections.profiles)
          .doc(receiverId)
          .get()
      ).data();

      if (!receiver?.notification_enabled) {
        return;
      }

      const sender: any = (
        await fireStore
          .collection(this.firebaseService.collections.profiles)
          .doc(senderId)
          .get()
      ).data();

      const content = notificationFunc(receiver, sender);
      const data = {
        receiver: JSON.stringify({
          uid: receiver?.uid,
          display_name: receiver?.display_name,
          role: receiver?.role,
        }),
        sender: JSON.stringify({
          uid: sender?.uid,
          display_name: sender?.display_name,
          role: sender?.role,
        }),
        context: JSON.stringify(context),
      };

      // console.log({
      //   data,
      //   notification,
      //   tokens: receiver?.notification_tokens,
      // });

      const result = await this.firebaseService
        .getMessage()
        .sendEachForMulticast({
          tokens: Array.isArray(receiver?.notification_tokens)
            ? receiver?.notification_tokens
            : [],
          data,
          notification: content,
          apns: {
            payload: {
              aps: {
                contentAvailable: true,
                priority: 'high',
              },
            },
          },
          android: {
            priority: 'high',
          },
        });
      console.log('notification result', JSON.stringify(result));
    } catch (error) {
      console.log('notification error', error);
    }
  }
}
