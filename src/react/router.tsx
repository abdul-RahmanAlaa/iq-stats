import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LoginPage, TaggingPage } from "@/pages";

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/tagging" element={<TaggingPage />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
