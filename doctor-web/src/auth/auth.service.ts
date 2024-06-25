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
   * REGISTRATION METHOD
   * @param param0 { email: String, password: String, googleToken: String }
   */
  async register({
    name,
    email,
    password,
    role = 'customer',
    token,
    isVerified = false,
    provider,
  }: RegisterDto): Promise<IApiResponse<IUnsafeObject>> {
    try {
      if (token && provider === 'google') {
        // Verify the Google token
        const googleUser = await this.firebaseService
          .getAuth()
          .verifyIdToken(token);

        // Check if the Google user exists in Firebase
        if (!googleUser) {
          return {
            statusCode: HttpStatus.UNAUTHORIZED,
            message: 'Invalid google token',
            data: null,
            error: {
              code: HttpStatus.UNAUTHORIZED,
              message: 'Invalid google token',
            },
          };
        }

        // Assigning values..
        email = googleUser.email;
        name = googleUser.name;
        isVerified = true;
      }

      if (token && provider === 'apple') {
        // Verify the Apple token
        const appleUser = await this.firebaseService
          .getAuth()
          .verifyIdToken(token);

        // Check if the Google user exists in Firebase
        if (!appleUser) {
          return {
            statusCode: HttpStatus.UNAUTHORIZED,
            message: 'Invalid apple token',
            data: null,
            error: {
              code: HttpStatus.UNAUTHORIZED,
              message: 'Invalid apple token',
            },
          };
        }

        // Assigning values..
        email = appleUser.email;
        name = appleUser.name;
        isVerified = true;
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
          isVerified:
            provider !== 'google' && provider !== 'apple'
              ? userRecord?.emailVerified
              : isVerified,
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
    } catch (error) {
      const firebaseError = error as FirebaseAuthError;
      // Handling Specific Firebase Auth errors..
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
          // Add cases for other relevant Firebase Auth errors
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
      }
    }
  }
}
