import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import CommonButton from "../components/common/CommonButton";

function NotFound() {
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin } = useAuth();

  const handleHome = () => {
    if (!isAuthenticated) navigate("/login");
    else navigate(isAdmin ? "/admin/dashboard" : "/user/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="absolute inset-0 opacity-5 bg-[linear-gradient(rgba(34,197,94,.3)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,.3)_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="relative text-center animate-slide-up max-w-md">
        {/* Large 404 */}
        <div className="relative mb-6">
          <p className="text-[120px] font-black text-white/5 leading-none select-none">
            404
          </p>
          <p className="absolute inset-0 flex items-center justify-center text-5xl">
            
          </p>
        </div>

        <h1 className="text-2xl font-bold text-white mb-2">Wrong route!</h1>
        <p className="text-white/40 text-sm mb-8">
          This matatu seems to have taken the wrong turn. The page you&apos;re
          looking for doesn&apos;t exist.
        </p>

        <CommonButton text="Take me home" onClick={handleHome} fullWidth />
      </div>
    </div>
  );
}

export default NotFound;
