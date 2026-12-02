import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

import ProfileForm from "@/components/ProfileForm";

export default async function ProfilePage() {
  const cookieStore = await cookies();

  const token = cookieStore.get("token")?.value;

  if (!token) {
    redirect("/auth");
  }

  try {
    jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    redirect("/auth");
  }

  return (
    <main
      className="
      min-h-screen
      bg-[#CDD6E0]
      flex
      items-center
      justify-center
      px-4
      py-10
      "
    >
      <ProfileForm />
    </main>
  );
}
