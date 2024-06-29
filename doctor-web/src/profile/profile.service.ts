import { Injectable, HttpStatus } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';
import { ProfileDto } from './dto/profile.dto';
import { IApiResponse, IUnsafeObject } from '@common/types';

@Injectable()
export class ProfileService {
  constructor(private readonly firebaseService: FirebaseService) {}

  /**
   * GET PROFILE DETAILS
   * @param userId
   * @returns
   */
  async getProfile(userId: string): Promise<IApiResponse<IUnsafeObject>> {
    try {
      const profileDoc = await this.firebaseService
        .getFirestore()
        .collection('profiles')
        .doc(userId)
        .get();

      if (!profileDoc.exists) {
        return {
          statusCode: HttpStatus.NOT_FOUND,
          message: 'Profile not found',
          data: null,
        };
      }

      return {
        message: 'Profile fetched successfully',
        statusCode: HttpStatus.OK,
        data: profileDoc.data(),
      };
    } catch (error) {
      return {
        message: 'An error occured while fetching profile',
        statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
        data: null,
      };
    }
  }

  /**
   * UPDATE PROFILE DETAILS
   * @param userId
   * @param profileDto
   * @returns
   */
  async updateProfile(
    userId: string,
    profileDto: ProfileDto,
  ): Promise<IApiResponse<IUnsafeObject>> {
    try {
      await this.firebaseService
        .getFirestore()
        .collection('profiles')
        .doc(userId)
        .set(profileDto, { merge: true });

      return {
        message: 'Profile updated successfully',
        statusCode: HttpStatus.OK,
        data: profileDto as any,
      };
    } catch (error) {
      return {
        message: 'An error occurred while updating the profile',
        statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
        data: null,
      };
    }
  }
}
