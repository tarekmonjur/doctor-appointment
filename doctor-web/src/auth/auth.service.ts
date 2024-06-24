import { Injectable, HttpStatus } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';
import * as admin from 'firebase-admin';
import { RegisterDto } from './dto/register.dto';
import { IApiResponse, IUnsafeObject } from '@common/types';

@Injectable()
export class AuthService {
  constructor(private readonly firebaseService: FirebaseService) {}

  /**
   * REGISTRATION METHOD
   * @param param0 { email: String, password: String, googleToken: String }
   */
  async register({
    name,
    email,
    password,
    role = 'patient',
    token,
  }: RegisterDto): Promise<IApiResponse<IUnsafeObject>> {
    if (token) {
      // Verify the Google token
      const googleUser = await this.firebaseService
        .getAuth()
        .verifyIdToken(token);

      // Check if the Google user exists in Firebase
      if (!googleUser) {
        return {
          statusCode: HttpStatus.UNAUTHORIZED,
          message: 'Invalid token',
          data: null,
          error: {
            code: HttpStatus.UNAUTHORIZED,
            message: 'Invalid token',
          },
        };
      }
    }

    // Create Firebase user
    const userRecord = await this.firebaseService.getAuth().createUser({
      email,
      password,
      displayName: name,
    });

    console.log('USER RECORD -- ', userRecord);

    // Addding user profile to Firestore
    await this.firebaseService
      .getFirestore()
      .collection('profiles')
      .doc(userRecord.uid)
      .set({
        name,
        email,
        role: role,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
      });

    return {
      message: 'User registered successfully!',
      statusCode: HttpStatus.CREATED,
      data: {
        userId: userRecord.uid,
        email: userRecord.email,
        name: userRecord.displayName,
        photoUrl: userRecord.photoURL,
        creationTime: userRecord.metadata?.creationTime,
        lastSignInTime: userRecord.metadata?.lastSignInTime,
        lastRefreshTime: userRecord.metadata?.lastRefreshTime,
      },
    };
  }
}
