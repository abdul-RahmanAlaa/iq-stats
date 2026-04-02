import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { login } from "@/store/slices/auth.slice";
import { useAppDispatch } from "@/hooks";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogin = () => {
    dispatch(login({ id: "1", name: "User", email: "user@example.com" }));
    navigate("/tagging");
  };

  return (
    <div className="flex h-screen flex-col items-center justify-center gap-4">
      <div className="text-center">
        <h1 className="text-2xl font-bold">{t("welcome")}</h1>
      </div>

      <Button onClick={handleLogin}>Login</Button>
    </div>
  );
}
