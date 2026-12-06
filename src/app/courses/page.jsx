"use client";

import { BookOpen, ArrowLeft, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";

export default function CoursesPage() {
  const router = useRouter();

  return (
    <div
      className="
        min-h-screen
        bg-[#103D79]
        flex
        items-center
        justify-center
        p-5
        "
    >
      <div
        className="
            bg-white
            rounded-3xl
            shadow-2xl
            max-w-xl
            w-full
            p-10
            text-center
            "
      >
        <div
          className="
            mx-auto
            w-20
            h-20
            rounded-full
            bg-blue-100
            flex
            items-center
            justify-center
            "
        >
          <BookOpen
            size={40}
            className="
            text-[#103D79]
            "
          />
        </div>

        <h1
          className="
            mt-6
            text-3xl
            font-extrabold
            text-[#103D79]
            "
        >
          Courses Coming Soon 🚀
        </h1>

        <p
          className="
            mt-4
            text-gray-500
            leading-relaxed
            "
        >
          AI powered learning paths, personalized courses and skill improvement
          roadmap will appear here based on your resume analysis.
        </p>

        <div
          className="
            mt-6
            flex
            justify-center
            gap-2
            items-center
            text-sm
            text-blue-600
            font-semibold
            "
        >
          <Sparkles size={18} />
          AI Recommendations
        </div>

        <button
          onClick={() => router.push("/dashboard")}
          className="
            mt-8
            bg-[#103D79]
            text-white
            px-7
            py-3
            rounded-xl
            font-semibold
            hover:scale-105
            transition
            "
        >
          <ArrowLeft size={18} className="inline mr-2" />
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}
