import { SignUp } from "@clerk/nextjs";

export default function SignupPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 p-6">
      <SignUp routing="path" path="/signup" signInUrl="/login" />
    </main>
  );
}
