import { Injectable } from '@nestjs/common';
import * as admin from 'firebase-admin';
import serviceAccount from './serviceAccountKey.json';

@Injectable()
export class FirebaseService {
  private admin: admin.app.App;

  constructor() {
    this.admin = admin.initializeApp({
      credential: admin.credential.cert(serviceAccount as admin.ServiceAccount),
    });
  }

  getAuth() {
    return this.admin.auth();
  }

  getFirestore() {
    return this.admin.firestore();
  }
}
