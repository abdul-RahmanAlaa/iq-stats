import { useNavigate } from "react-router-dom";
import { logout } from "@/store/slices/auth.slice";
import { useAppDispatch } from "@/hooks";
import { Button } from "@/components/ui/button";

export default function TaggingPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div className="flex h-screen flex-col items-center justify-center gap-4">
      <div className="text-center">
        <h1 className="text-2xl font-bold">Tagging Page</h1>
      </div>

      <Button onClick={handleLogout} variant="destructive">
        Logout
      </Button>
    </div>
  );
}
