"use server";

import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

import { connectDB } from "@/lib/mongodb";

import Profile from "@/models/Profile";
import User from "@/models/User";
import Analysis from "@/models/Analysis";

import { uploadResume } from "@/lib/uploadResume";
import { parseResumeFromUrl } from "@/lib/parseResume";
import { analyzeResume } from "@/lib/analyzeResume";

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

    // upload resume

    const uploadedResume = await uploadResume(resume);

    // save profile

    const profile = await Profile.findOneAndUpdate(
      {
        user: userId,
      },
      {
        user: userId,

        city,

        college,

        bio,

        interestedDomains: [interestedDomain],

        resumeUrl: uploadedResume.secure_url,
      },
      {
        upsert: true,
        returnDocument: "after",
      },
    );

    console.log("PROFILE SAVED:", profile._id);

    // =====================
    // RESUME ANALYSIS
    // =====================

    let resumeText = "";

    try {
      resumeText = await parseResumeFromUrl(profile.resumeUrl);

      console.log("RESUME TEXT LENGTH:", resumeText.length);

      const aiResult = await analyzeResume(resumeText, interestedDomain);

      console.log("AI RESULT:", aiResult);

      const analysisData = {
        user: userId,

        resumeText,

        atsScore: aiResult.atsScore || 0,

        summary: aiResult.summary || "",

        extractedSkills: aiResult.skills || [],

        missingSkills: aiResult.missingSkills || [],

        aiProvider: "groq",

        lastAnalyzedAt: new Date(),
      };

      const analysis = await Analysis.findOneAndUpdate(
        {
          user: userId,
        },

        analysisData,

        {
          upsert: true,
          returnDocument: "after",
        },
      );

      console.log("ANALYSIS SAVED:", analysis._id);
    } catch (error) {
      console.log("ANALYSIS FAILED:", error.message);

      // profile save hua hai,
      // but analysis fail hua
      // return error mat karo
    }

    await User.findByIdAndUpdate(userId, {
      isProfileComplete: true,
    });

    return {
      success: true,

      message: "Profile created successfully",
    };
  } catch (error) {
    console.log("CREATE PROFILE ERROR:", error);

    return {
      success: false,

      message: error.message || "Something went wrong",
    };
  }
}
