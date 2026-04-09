import { redirect } from "next/navigation";
import { createClient } from "@/libs/supabase/server";
import { LoginPage } from "@/components/login/LoginPage";

export default async function LoginRoute({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (user) {
    redirect("/");
  }

  const params = await searchParams;
  const error = params.error
    ? "Authentication failed. Please try again."
    : null;

  return <LoginPage error={error} />;
}
