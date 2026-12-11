import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  User,
  UserCredential,
} from 'firebase/auth';
import { FirebaseError } from 'firebase/app';
import { auth } from '../config/firebase';

export interface AuthContextValue {
  user: User | null;
  loading: boolean;
  firebaseReady: boolean;
  logIn: (email: string, password: string) => Promise<UserCredential>;
  signUp: (
    email: string,
    password: string,
    displayName?: string
  ) => Promise<UserCredential>;
  logOut: () => Promise<void>;
  googleSignIn: () => Promise<UserCredential>;
  resetPassword: (email: string) => Promise<void>;
}

const UserAuthContext = createContext<AuthContextValue | undefined>(undefined);

export function getFirebaseAuthErrorMessage(error: unknown): string {
  if (error instanceof FirebaseError) {
    switch (error.code) {
      case 'auth/invalid-email':
        return 'Format alamat email tidak valid.';
      case 'auth/user-disabled':
        return 'Akun ini telah dinonaktifkan oleh administrator.';
      case 'auth/user-not-found':
      case 'auth/wrong-password':
      case 'auth/invalid-credential':
        return 'Email atau kata sandi salah. Periksa kembali data Anda.';
      case 'auth/email-already-in-use':
        return 'Email ini sudah terdaftar. Silakan masuk atau gunakan email lain.';
      case 'auth/weak-password':
        return 'Kata sandi terlalu lemah. Gunakan minimal 6 karakter.';
      case 'auth/too-many-requests':
        return 'Terlalu banyak percobaan gagal. Tunggu beberapa menit lalu coba lagi.';
      case 'auth/popup-closed-by-user':
        return 'Login Google dibatalkan sebelum selesai.';
      case 'auth/popup-blocked':
        return 'Popup login diblokir browser. Izinkan popup untuk situs ini lalu coba lagi.';
      case 'auth/cancelled-popup-request':
        return 'Permintaan login Google dibatalkan karena ada proses lain yang berjalan.';
      case 'auth/unauthorized-domain':
        return 'Domain ini belum diizinkan di Firebase Authentication. Tambahkan domain di Firebase Console > Authentication > Settings > Authorized domains.';
      case 'auth/operation-not-allowed':
        return 'Metode login ini belum diaktifkan di Firebase Console > Authentication > Sign-in method.';
      case 'auth/network-request-failed':
        return 'Koneksi internet bermasalah. Periksa jaringan Anda dan coba lagi.';
      case 'auth/api-key-not-valid':
      case 'auth/invalid-api-key':
        return 'API key Firebase di file .env tidak valid. Periksa kembali REACT_APP_FIREBASE_API_KEY.';
      default:
        return `Autentikasi gagal (${error.code}).`;
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'Terjadi kesalahan saat memproses autentikasi.';
}

function requireAuth() {
  if (!auth) {
    throw new Error(
      'Konfigurasi Firebase belum diatur. Salin .env.example ke .env dan isi kredensial Firebase Anda.'
    );
  }
  return auth;
}

export function UserAuthContextProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(Boolean(auth));

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const value = useMemo<AuthContextValue>(() => {
    async function logIn(email: string, password: string) {
      const firebaseAuth = requireAuth();
      return signInWithEmailAndPassword(firebaseAuth, email.trim(), password);
    }

    async function signUp(
      email: string,
      password: string,
      displayName?: string
    ) {
      const firebaseAuth = requireAuth();
      const credential = await createUserWithEmailAndPassword(
        firebaseAuth,
        email.trim(),
        password
      );
      if (displayName && displayName.trim()) {
        await updateProfile(credential.user, {
          displayName: displayName.trim(),
        });
      }
      return credential;
    }

    async function logOut() {
      const firebaseAuth = requireAuth();
      return signOut(firebaseAuth);
    }

    async function googleSignIn() {
      const firebaseAuth = requireAuth();
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      return signInWithPopup(firebaseAuth, provider);
    }

    async function resetPassword(email: string) {
      const firebaseAuth = requireAuth();
      return sendPasswordResetEmail(firebaseAuth, email.trim());
    }

    return {
      user,
      loading,
      firebaseReady: Boolean(auth),
      logIn,
      signUp,
      logOut,
      googleSignIn,
      resetPassword,
    };
  }, [user, loading]);

  return (
    <UserAuthContext.Provider value={value}>
      {children}
    </UserAuthContext.Provider>
  );
}

export function useUserAuth(): AuthContextValue {
  const context = useContext(UserAuthContext);
  if (!context) {
    throw new Error(
      'useUserAuth harus digunakan di dalam UserAuthContextProvider.'
    );
  }
  return context;
}
