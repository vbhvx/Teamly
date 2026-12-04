import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { SESSION_COOKIE_NAME } from "@/server/auth/session";

export default async function HomePage() {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get(SESSION_COOKIE_NAME);

  if (sessionToken) {
    redirect("/dashboard");
  } else {
    redirect("/landing/index.html");
  }
}
