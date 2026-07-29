import LoginForm from "../_components/LoginForm";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-[650px] max-w-full space-y-8 rounded-lg border px-10 py-12 shadow-lg">
        <div className="space-y-3 text-center">
          <h1 className="text-3xl font-bold">Welcome Back!</h1>

          <p className="text-gray-500">
            Enter your credentials to access your account
          </p>
        </div>

        <LoginForm />
      </div>
    </div>
  );
}