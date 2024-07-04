import { Injectable, HttpStatus } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';
import { ProfileDto } from './dto/profile.dto';
import { IApiResponse, IUnsafeObject } from '@common/types';
import { classToPlain } from 'class-transformer';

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
    file?: Express.Multer.File,
  ): Promise<IApiResponse<IUnsafeObject>> {
    try {
      let photoUrl = profileDto?.photoUrl;

      if (file && file !== undefined) {
        // Uplaoding image to firestore's root bucket..
        const bucket = this.firebaseService.getStorage().bucket();
        const fileName = `${userId}/${Date.now()}-${file.originalname}`;
        const fileUpload = bucket.file(fileName);

        await fileUpload.save(file.buffer, {
          metadata: {
            contentType: file.mimetype,
          },
        });

        // photoUrl = `https://firebasestorage.googleapis.com/v0/b/${bucket.name}/o/${encodeURIComponent(fileName)}?alt=media`;
        const [downloadURL] = await fileUpload.getSignedUrl({
          action: 'read',
          expires: '03-09-3000',
        });

        photoUrl = downloadURL;
      }

      let updatedProfile = { ...profileDto };

      if (photoUrl) {
        updatedProfile = {
          ...profileDto,
          photoUrl,
        };
      }

      // console.log('updatedProfile', updatedProfile);

      // Converted JavaScript Object to Plain Object for Firebase Firestore capable..
      const updatedProfilePlain = classToPlain(updatedProfile);


      console.log('PROFILE DTO - ', profileDto);
      console.log('UPDATED PROFILE PLAIN - ', updatedProfilePlain);


      await this.firebaseService
        .getFirestore()
        .collection('profiles')
        .doc(userId)
        .set(updatedProfilePlain, { merge: true });

      return {
        message: 'Profile updated successfully',
        statusCode: HttpStatus.OK,
        data: updatedProfilePlain as any,
      };
    } catch (error) {
      return {
        message: 'An error occurred while updating the profile',
        statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
        data: null,
        error: error as any,
      };
    }
  }
}
