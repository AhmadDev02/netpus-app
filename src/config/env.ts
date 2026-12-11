export interface FirebaseEnvConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
}

function cleanEnvValue(value?: string): string {
  if (!value) {
    return '';
  }
  return value.trim().replace(/^["']|["']$/g, '');
}

function cleanAuthDomain(value?: string): string {
  return cleanEnvValue(value)
    .replace(/^https?:\/\//i, '')
    .replace(/\/+$/, '');
}

export const firebaseEnvConfig: FirebaseEnvConfig = {
  apiKey: cleanEnvValue(process.env.REACT_APP_FIREBASE_API_KEY),
  authDomain: cleanAuthDomain(process.env.REACT_APP_FIREBASE_AUTH_DOMAIN),
  projectId: cleanEnvValue(process.env.REACT_APP_FIREBASE_PROJECT_ID),
  storageBucket: cleanEnvValue(process.env.REACT_APP_FIREBASE_STORAGE_BUCKET),
  messagingSenderId: cleanEnvValue(
    process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID
  ),
  appId: cleanEnvValue(process.env.REACT_APP_FIREBASE_APP_ID),
};

export const googleBooksApiKey: string = cleanEnvValue(
  process.env.REACT_APP_GOOGLE_BOOKS_API_KEY
);

export function isFirebaseConfigured(): boolean {
  return Boolean(
    firebaseEnvConfig.apiKey &&
      firebaseEnvConfig.authDomain &&
      firebaseEnvConfig.projectId &&
      firebaseEnvConfig.appId
  );
}
