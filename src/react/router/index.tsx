import { MemoryRouter, Routes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";
import ProtectedRoute from "./protected-route";
import { ROUTES } from "./routes.constants";

const LoginPage = lazy(() => import("@/pages/login-page"));
const TaggingPage = lazy(() => import("@/pages/tagging-page"));

export default function Router() {
  return (
    <MemoryRouter initialEntries={[ROUTES.LOGIN]}>
      <Suspense fallback={null}>
        <Routes>
          <Route path={ROUTES.LOGIN} element={<LoginPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path={ROUTES.TAGGING} element={<TaggingPage />} />
          </Route>
          <Route path="/" element={<Navigate to={ROUTES.LOGIN} replace />} />
        </Routes>
      </Suspense>
    </MemoryRouter>
  );
}
