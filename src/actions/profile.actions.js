"use server";

import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

import { connectDB } from "@/lib/mongodb";
import Profile from "@/models/Profile";
import User from "@/models/User";
import { uploadResume } from "@/lib/uploadResume";

export async function createProfile(formData) {
  try {
    await connectDB();

    const cookieStore = await cookies();

    const token = cookieStore.get("token")?.value;

    if (!token) {
      return {
        success: false,
        message: "Please login first",
      };
    }

    let decoded;

    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch {
      return {
        success: false,
        message: "Invalid session",
      };
    }

    const userId = decoded.userId;

    const city = formData.get("city")?.trim();

    const college = formData.get("college")?.trim();

    const interestedDomain = formData.get("interestedDomain")?.trim();

    const bio = formData.get("bio")?.trim() || "";

    const resume = formData.get("resume");

    if (
      !city ||
      !college ||
      !interestedDomain ||
      !bio ||
      !resume ||
      resume.size === 0
    ) {
      return {
        success: false,
        message: "All required fields are mandatory",
      };
    }

    if (resume.type !== "application/pdf") {
      return {
        success: false,
        message: "Only PDF resumes are allowed",
      };
    }

    const uploadedResume = await uploadResume(resume);

    const existingProfile = await Profile.findOne({
      user: userId,
    });

    if (existingProfile) {
      existingProfile.city = city;

      existingProfile.college = college;

      existingProfile.bio = bio;

      existingProfile.interestedDomains = [interestedDomain];

      existingProfile.resumeUrl = uploadedResume.secure_url;

      await existingProfile.save();

      return {
        success: true,
        message: "Profile updated successfully",
      };
    }

    await Profile.create({
      user: userId,

      city,

      college,

      bio,

      interestedDomains: [interestedDomain],

      resumeUrl: uploadedResume.secure_url,
    });

    await User.findByIdAndUpdate(userId, {
      isProfileComplete: true,
    });

    return {
      success: true,
      message: "Profile created successfully",
    };
  } catch (error) {
    return {
      success: false,
      message: "Something went wrong",
    };
  }
}
