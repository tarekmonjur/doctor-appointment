import { Injectable, HttpStatus } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';
import { IApiResponse, IUnsafeObject } from '@common/types';

@Injectable()
export class UserService {
  constructor(private readonly firebaseService: FirebaseService) {}

  /**
   * LOGOUT USER
   * @param userId
   */
  async logout(userId: string): Promise<IApiResponse<IUnsafeObject>> {
    try {
      const revokeToken = await this.firebaseService
        .getAuth()
        .revokeRefreshTokens(userId);

      console.log('rovkeToken - ', revokeToken);

      return {
        statusCode: HttpStatus.OK,
        message: 'Logout successfully',
        data: null,
      };
    } catch (error) {
      // Handle errors if necessary
      throw new Error('Failed to logout');
    }
  }
}
