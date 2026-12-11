import { FirebaseApp, getApps, initializeApp } from 'firebase/app';
import { Auth, getAuth } from 'firebase/auth';
import { firebaseEnvConfig, isFirebaseConfigured } from './env';

let app: FirebaseApp | null = null;
let auth: Auth | null = null;

if (isFirebaseConfigured()) {
  app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseEnvConfig);
  auth = getAuth(app);
} else {
  console.warn(
    'Konfigurasi Firebase belum lengkap. Pastikan file .env sudah diisi sesuai .env.example.'
  );
}

export { auth };
export default app;
