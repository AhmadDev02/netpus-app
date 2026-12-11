import { Navigate, Route, Routes } from 'react-router-dom';
import { BOOK_CATEGORIES } from './data/categories';
import { UserAuthContextProvider } from './context/UserAuthContext';
import {
  CategoryPage,
  Home,
  JenisBuku,
  KoleksiBuku,
  Login,
  Newest,
  PrivacyPage,
  ProtectedRoute,
  PublicOnlyRoute,
  Register,
  TermsPage,
} from './pages';

function App() {
  return (
    <UserAuthContextProvider>
      <Routes>
        <Route
          path="/"
          element={
            <PublicOnlyRoute>
              <Login />
            </PublicOnlyRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicOnlyRoute>
              <Register />
            </PublicOnlyRoute>
          }
        />
        <Route path="/Register" element={<Navigate to="/register" replace />} />

        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route path="/Home" element={<Navigate to="/home" replace />} />

        <Route
          path="/newest"
          element={
            <ProtectedRoute>
              <Newest />
            </ProtectedRoute>
          }
        />
        <Route path="/Newest" element={<Navigate to="/newest" replace />} />

        <Route
          path="/jenis-buku"
          element={
            <ProtectedRoute>
              <JenisBuku />
            </ProtectedRoute>
          }
        />
        <Route path="/JenisBuku" element={<Navigate to="/jenis-buku" replace />} />

        <Route
          path="/koleksi-buku"
          element={
            <ProtectedRoute>
              <KoleksiBuku />
            </ProtectedRoute>
          }
        />
        <Route
          path="/KoleksiBuku"
          element={<Navigate to="/koleksi-buku" replace />}
        />

        {BOOK_CATEGORIES.map((category) => (
          <Route
            key={category.slug}
            path={category.route}
            element={
              <ProtectedRoute>
                <CategoryPage fixedSlug={category.slug} />
              </ProtectedRoute>
            }
          />
        ))}

        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </UserAuthContextProvider>
  );
}

export default App;
