import { SignIn } from "@clerk/nextjs";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 p-6">
      <SignIn routing="path" path="/login" signUpUrl="/signup" />
    </main>
  );
}
