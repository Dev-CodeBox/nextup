"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { createProfile } from "@/actions/profile.actions";

import { Upload, ChevronDown, Loader2 } from "lucide-react";

export default function ProfileForm() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    const formData = new FormData(e.currentTarget);

    const result = await createProfile(formData);

    setLoading(false);

    if (!result.success) {
      toast.error(result.message);

      return;
    }

    toast.success(result.message);

    router.push("/dashboard");

    router.refresh();
  }

  return (
    <div className="w-full max-w-xl">
      <h1
        className="
            text-center
            text-2xl
            font-bold
            text-[#073b83]
            mb-3"
      >
        CREATE PROFILE!
      </h1>

      <div
        className="
            bg-[#073b83]
            rounded-md
            shadow-xl
            px-8
            py-8
            "
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            name="name"
            placeholder="Name*"
            required
            className="
                w-full
                bg-[#285b99]
                text-white
                placeholder-white
                placeholder:text-xs
                rounded-full
                px-6
                py-3
                outline-none
                "
          />
          <input
            name="email"
            type="email"
            placeholder="Email Address*"
            required
            className="
                w-full
                bg-[#285b99]
                text-white
                placeholder-white
                placeholder:text-xs
                rounded-full
                px-6
                py-3
                outline-none
                "
          />
          <input
            name="bio"
            placeholder="Bio*"
            required
            className="
                w-full
                bg-[#285b99]
                text-white
                placeholder-white
                placeholder:text-xs
                rounded-full
                px-6
                py-3
                outline-none
                "
          />
          <div
            className="
                grid
                grid-cols-1
                sm:grid-cols-2
                gap-5
                "
          >
            <input
              name="city"
              placeholder="City*"
              required
              className="
                bg-[#285b99]
                text-white
                placeholder-white
                placeholder:text-xs
                rounded-full
                px-6
                py-3
                outline-none
                "
            />
            <input
              name="college"
              placeholder="College*"
              required
              className="
                bg-[#285b99]
                text-white
                placeholder-white
                placeholder:text-xs
                rounded-full
                px-6
                py-3
                outline-none
                "
            />
          </div>
          <div className="relative">
            <select
              name="interestedDomain"
              required
              className="
                appearance-none
                w-full
                bg-[#285b99]
                text-white
                rounded-full
                px-6
                py-3
                outline-none
                text-sm
                "
            >
              <option value="">Interested Domain*</option>

              <option>Backend Developer</option>

              <option>AI Engineer</option>

              <option>Data Scientist</option>

              <option>Frontend Developer</option>

              <option>Full Stack Developer</option>
            </select>

            <ChevronDown
              className="
                absolute
                right-6
                top-3
                text-white
                "
            />
          </div>
          <label
            className="
                flex
                items-center
                justify-center
                gap-2
                bg-[#285b99]
                text-white
                rounded-md
                py-3
                cursor-pointer
                text-sm
                "
          >
            <Upload size={18} />
            Upload CV
            <input hidden type="file" name="resume" accept=".pdf" />
          </label>
          <button
            disabled={loading}
            className="
                block
                mx-auto
                bg-[#073b83]
                border
                border-white/20
                text-white
                px-12
                py-3
                rounded-md
                font-semibold
                cursor-pointer
                hover:bg-[#0b4c9d]
                transition
                "
          >
            {loading ? (
              <span className="flex gap-2">
                <Loader2 className="animate-spin" />
                Saving
              </span>
            ) : (
              "Submit"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
