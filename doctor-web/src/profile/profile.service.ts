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
    file: Express.Multer.File | undefined,
  ): Promise<IApiResponse<IUnsafeObject>> {
    try {
      let photoUrl = profileDto?.photoUrl;

      if (file) {
        const bucket = this.firebaseService.getStorage().bucket();
        const fileName = `${userId}/${Date.now()}-${file.originalname}`;
        const fileUpload = bucket.file(fileName);

        await fileUpload.save(file.buffer, {
          metadata: {
            contentType: file.mimetype,
          },
        });

        photoUrl = `https://firebasestorage.googleapis.com/v0/b/${bucket.name}/o/${encodeURIComponent(fileName)}?alt=media`;
      }

      const updatedProfile = {
        ...profileDto,
        photoUrl,
      };

      await this.firebaseService
        .getFirestore()
        .collection('profiles')
        .doc(userId)
        .set(updatedProfile, { merge: true });

      return {
        message: 'Profile updated successfully',
        statusCode: HttpStatus.OK,
        data: updatedProfile as any,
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
