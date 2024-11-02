import { Injectable } from '@nestjs/common';
import { FirebaseService } from './firebase.service';
import { IUnsafeObject } from '@app/common/types';

@Injectable()
export class FirebaseNotificationService {
  constructor(private readonly firebaseService: FirebaseService) {}

  async sendNotification(
    receiverId: string,
    senderId: string,
    content: IUnsafeObject<string> = {},
    context: IUnsafeObject<any> = {},
  ) {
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

    const data = {
      // receiver: JSON.stringify(receiver),
      // sender: JSON.stringify(sender),
      context: JSON.stringify(context),
    };

    let notification = {};
    if (content?.title && content?.body) {
      notification = {
        title: content?.title,
        body: content?.body,
      };
    }

    console.log({
      data,
      notification,
      token: receiver?.notification_tokens?.elements?.[0],
    });

    const result = await this.firebaseService.getMessage().send({
      token: receiver?.notification_tokens?.elements
        ? receiver?.notification_tokens?.elements?.[0]
        : '',
      data,
      notification,
      apns: {
        payload: {
          aps: {
            'content-available': true,
            priority: 'high',
          },
        },
      },
    });
    console.log('notification result', JSON.stringify(result));
  }

  async sendNotificationForEach(
    receiverId: string,
    senderId: string,
    content: IUnsafeObject<string> = {},
    context: IUnsafeObject<any> = {},
  ) {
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

    const data = {
      receiver: JSON.stringify(receiver),
      sender: JSON.stringify(sender),
      context: JSON.stringify(context),
    };

    let notification = null;
    if (content?.title && content?.message) {
      notification = {
        title: content?.title,
        message: content?.message,
      };
    }

    console.log({
      data,
      notification,
    });

    const result = await this.firebaseService
      .getMessage()
      .sendEachForMulticast({
        tokens: receiver?.notification_tokens?.elements
          ? receiver?.notification_tokens?.elements
          : [],
        data,
        notification,
        apns: {
          payload: {
            aps: {
              // Required for background/quit data-only messages on iOS
              // Note: iOS frequently will receive the message but decline to deliver it to your app.
              //           This is an Apple design choice to favor user battery life over data-only delivery
              //           reliability. It is not under app control, though you may see the behavior in device logs.
              'content-available': true,
              // Required for background/quit data-only messages on Android
              priority: 'high',
            },
          },
        },
      });
    console.log('notification result', result);
  }
}
