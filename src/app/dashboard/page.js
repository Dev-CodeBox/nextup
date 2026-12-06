import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

import { connectDB } from "@/lib/mongodb";
import Analysis from "@/models/Analysis";

import Dashboard from "@/components/dashboard/Dashboard";

export default async function Page() {
  await connectDB();

  const cookieStore = await cookies();

  const token = cookieStore.get("token")?.value;

  if (!token) {
    return null;
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  const analysis = await Analysis.findOne({
    user: decoded.userId,
  }).lean();

  return <Dashboard analysis={JSON.parse(JSON.stringify(analysis))} />;
}
