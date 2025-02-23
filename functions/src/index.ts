import { onSchedule } from 'firebase-functions/v2/scheduler';
import * as admin from 'firebase-admin';

admin.initializeApp();

export const checkExpiredOffers = onSchedule(
  {
    schedule: 'every 60 minutes',
    region: 'us-central1', // or your preferred region
  },
  async (_event) => {
    const db = admin.firestore();
    const now = Date.now();

    try {
      const snapshot = await db
        .collection('offers')
        .where('status', '==', 'open')
        .get();

      const batch = db.batch();
      let updateCount = 0;

      snapshot.forEach((doc) => {
        const data = doc.data();
        const expiryTime = data.createdAt + data.duration * 3600000; // hours to ms

        if (now > expiryTime) {
          batch.update(doc.ref, {
            status: 'finished',
            updatedAt: now,
          });
          updateCount++;
        }
      });

      if (updateCount > 0) {
        await batch.commit();
        console.log(`Updated ${updateCount} expired offers`);
      }

      // Don't return anything as the function expects void
    } catch (error) {
      console.error('Error updating offers:', error);
      throw error;
    }
  }
);
