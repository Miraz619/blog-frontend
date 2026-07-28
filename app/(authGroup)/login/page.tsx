
export default function LoginPage() {

  console.log(process.env.BACKEND_API_URL);
  return (
    <section className="w-full max-w-md rounded-lg border p-6">
      <h1 className="text-3xl font-bold">Login</h1>

      <p className="mt-2">
        Login to your Next.js Press account.
      </p>
    </section>
  );
}