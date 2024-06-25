import { Injectable, HttpStatus } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';
import * as admin from 'firebase-admin';
import { RegisterDto } from './dto/register.dto';
import { IApiResponse, IUnsafeObject } from '@common/types';
import { FirebaseAuthError } from 'firebase-admin/lib/utils/error';

@Injectable()
export class AuthService {
  constructor(private readonly firebaseService: FirebaseService) {}

  /**
   * VERIFY PROVIDER TOKEN
   * @param token
   * @param type
   * @returns
   */
  private async verifyProviderToken(
    token: string,
    type: 'google' | 'apple' | false,
  ) {
    const providerUser = await this.firebaseService
      .getAuth()
      .verifyIdToken(token);

    if (!providerUser) {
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

    if (type === 'google') {
      return {
        uid: providerUser.uid || providerUser.user_id,
        email: providerUser.email,
        displayName: providerUser.name || '',
        photoURL: providerUser.picture || '',
        emailVerified: providerUser.email_verified,
      };
    }

    if (type === 'apple') {
      console.log('APPLE PROVIDER TOKEN USER - ', providerUser);
      return providerUser;
    }
  }

  /**
   * REGISTRATION METHOD
   * @param param0 { email: String, password: String, googleToken: String }
   */
  async register({
    name,
    email,
    password,
    role = 'customer',
    token,
    provider = false,
  }: RegisterDto): Promise<IApiResponse<IUnsafeObject>> {
    try {
      let userRecord: any;

      if (token) {
        userRecord = await this.verifyProviderToken(token, provider);
      }

      // If user exists, optionally update their profile
      if (!provider) {
        userRecord = await this.firebaseService.getAuth().createUser({
          email,
          password: password,
          displayName: name,
        });
      }

      // Add/update user profile in Firestore
      await this.firebaseService
        .getFirestore()
        .collection('profiles')
        .doc(userRecord.uid)
        .set(
          {
            name: !provider ? name : userRecord.displayName,
            email: !provider ? email : userRecord.email,
            photoUrl: !provider ? '' : userRecord.photoURL,
            role: role,
            createdAt: admin.firestore.FieldValue.serverTimestamp(),
            isVerified: userRecord.emailVerified,
          },
          { merge: true },
        );

      return {
        message: 'User registered successfully!',
        statusCode: HttpStatus.CREATED,
        data: {
          userId: userRecord.uid,
          email: userRecord.email,
          name: userRecord.displayName,
          emailVerified: userRecord.emailVerified,
          photoUrl: userRecord.photoURL,
          creationTime: userRecord.metadata?.creationTime,
          lastSignInTime: userRecord.metadata?.lastSignInTime,
          lastRefreshTime: userRecord.metadata?.lastRefreshTime,
        },
      };
    } catch (error) {
      const firebaseError = error as FirebaseAuthError;
      if (firebaseError.code) {
        switch (firebaseError.code) {
          case 'auth/email-already-exists':
            return {
              statusCode: HttpStatus.CONFLICT,
              message: 'Email already exists',
              data: null,
              error: {
                code: HttpStatus.CONFLICT,
                message: 'Email already exists',
              },
            };
          case 'auth/weak-password':
            return {
              statusCode: HttpStatus.BAD_REQUEST,
              message: 'Password is too weak',
              data: null,
              error: {
                code: HttpStatus.BAD_REQUEST,
                message: 'Password is too weak',
              },
            };
          default:
            return {
              statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
              message: 'Registration failed',
              data: null,
              error: {
                code: HttpStatus.INTERNAL_SERVER_ERROR,
                message: 'Registration failed',
              },
            };
        }
      } else {
        return {
          statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
          message: 'An unexpected error occurred',
          data: null,
          error: {
            code: HttpStatus.INTERNAL_SERVER_ERROR,
            message: 'An unexpected error occurred',
          },
        };
      }
    }
  }
}
