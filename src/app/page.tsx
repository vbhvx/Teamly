import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { SESSION_COOKIE_NAME } from "@/server/auth/session";

export default function HomePage() {
  const cookieStore = cookies();
  const sessionToken = cookieStore.get(SESSION_COOKIE_NAME);

  if (sessionToken) {
    redirect("/dashboard");
  } else {
    redirect("/landing/index.html");
  }
}
