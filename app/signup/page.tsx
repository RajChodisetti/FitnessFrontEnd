"use client";
import { useRouter } from "next/navigation";
import SignIn from "@/components/signin";

export default function SignUpPage() {
  const router = useRouter();
  const handleSuccess = () => {
    router.push("/");
  };
  return <SignIn onLoginSuccess={handleSuccess} initialSignUp />;
}
