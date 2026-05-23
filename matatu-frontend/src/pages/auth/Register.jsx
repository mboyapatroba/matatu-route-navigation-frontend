import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { authService } from "../../services/authService";
import { registerFormControls } from "../../config/authFormControls";
import CommonForm from "../../components/common/CommonForm";
import { showSuccess, showError } from "../../utils/swal";

function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { username: "", email: "", password: "", role: "user" },
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const { data: res } = await authService.register(data);
      login(res.accessToken, res.refreshToken);
      await showSuccess(
        "Account Created!",
        `Welcome to MatatuNav, ${data.username}!`,
      );
      const payload = JSON.parse(atob(res.accessToken.split(".")[1]));
      navigate(
        payload.role === "admin" ? "/admin/dashboard" : "/user/dashboard",
        { replace: true },
      );
    } catch (err) {
      const msg =
        err.response?.data?.message || "Registration failed. Please try again.";
      showError("Registration Failed", msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-5 bg-[linear-gradient(rgba(34,197,94,.3)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,.3)_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="relative w-full max-w-md animate-slide-up">
        {/* Logo header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 shadow-2xl shadow-primary-900/60 mb-4">
            <span className="text-2xl font-black text-white">M</span>
          </div>
          <h1 className="text-2xl font-bold text-white">Create your account</h1>
          <p className="text-sm text-white/40 mt-1">Join MatatuNav today</p>
        </div>

        <div className="card-glass p-8">
          <CommonForm
            formControls={registerFormControls}
            register={register}
            handleSubmit={handleSubmit}
            errors={errors}
            onSubmit={onSubmit}
            btnText="Create Account"
            loading={loading}
          />

          <p className="mt-6 text-center text-sm text-white/40">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-primary-400 hover:text-primary-300 font-semibold transition-colors"
            >
              Sign in
            </Link>
          </p>
        </div>

        <p className="text-center text-xs text-white/20 mt-4">
          Nairobi Matatu Route Navigation System
        </p>
      </div>
    </div>
  );
}

export default Register;
