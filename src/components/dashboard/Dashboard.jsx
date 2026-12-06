"use client";

import { useRouter, usePathname } from "next/navigation";

import {
  BookOpen,
  BarChart3,
  Grid2X2,
  LogOut,
  Award,
  Sparkles,
} from "lucide-react";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";


export default function Dashboard({ analysis, user, leaderboard = [] }) {
  const router = useRouter();

  const pathname = usePathname();

  const menuItems = [
    {
      name: "Profile",
      path: "/profile",
      icon: "profile",
    },

    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <Grid2X2 size={25} />,
    },

    {
      name: "Courses",
      path: "/courses",
      icon: <BookOpen size={25} />,
    },

    {
      name: "Analytics",
      path: "/analytics",
      icon: <BarChart3 size={27} />,
    },
  ];

  const logout = () => {
    document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC";

    router.push("/auth");
  };

  // ================= USER AVATAR ================= //

  const initials =
    user?.name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2) || "DR";

  // ================= AI DATA ================= //

  const atsScore = analysis?.atsScore || 0;

  const skillPalette = ["#4F46E5", "#06B6D4", "#F59E0B", "#10B981", "#EF4444"];

  const skillData =
    analysis?.extractedSkills

      ?.slice(0, 5)

      .map((skill, index) => ({
        name: skill,

        value: 20,

        color: skillPalette[index],
      })) || [];

  const atsData = [
    {
      name: "ATS Match",

      value: atsScore,

      color: "#6366F1",
    },

    {
      name: "Improvement",

      value: 100 - atsScore,

      color: "#FDA4AF",
    },
  ];

  // ================= LEADERBOARD ================= //

  const performers = leaderboard.length
    ? leaderboard.sort((a, b) => b.atsScore - a.atsScore)
    : [
        {
          name: user?.name || "Dev Raj Singh",

          atsScore: atsScore,

          avatar: user?.avatar || null,
        },
      ];

  return (
    <div
      className="
min-h-screen
bg-[#103D79]
flex
flex-col
md:flex-row
"
    >
      {/* ================= SIDEBAR ================= */}

      <aside
        className="
w-full
md:w-[90px]
bg-[#103D79]
text-white
flex
md:flex-col
items-center
justify-between
py-5
md:py-8
"
      >
        <div
          className="
flex
md:flex-col
gap-5
md:gap-8
"
        >
          {menuItems.map((item) => (
            <button
              key={item.path}
              title={item.name}
              onClick={() => router.push(item.path)}
              className={`

w-[52px]
h-[52px]
rounded-full
flex
items-center
justify-center
transition-all

${
  pathname === item.path
    ? "bg-white text-[#103D79] shadow-xl scale-110"
    : "hover:bg-white/20"
}

`}
            >
              {item.icon === "profile" ? (
                <div
                  className="
w-10
h-10
rounded-full
bg-[#5597D5]
flex
items-center
justify-center
font-bold
text-white
"
                >
                  {initials}
                </div>
              ) : (
                item.icon
              )}
            </button>
          ))}
        </div>

        <button
          onClick={logout}
          className="

w-[52px]

h-[52px]

rounded-full

flex

items-center

justify-center

hover:bg-red-500/20

transition

"
        >
          <LogOut size={27} />
        </button>
      </aside>

      {/* ================= MAIN ================= */}

      <main
        className="

flex-1

bg-white

rounded-t-[28px]

md:rounded-tl-[28px]

p-5

sm:p-8

lg:p-10

"
      >
        {/* ================= HERO ================= */}

        <section
          className="

relative

overflow-hidden

bg-gradient-to-r

from-[#5597D5]

to-[#8BC7F3]

rounded-3xl

px-8

py-7

flex

justify-between

items-center

"
        >
          <div>
            <div
              className="
flex
items-center
gap-2
"
            >
              <Sparkles size={20} className="text-yellow-300" />

              <h1
                className="
text-white
text-3xl
font-extrabold
"
              >
                Learning is Fun!
              </h1>
            </div>

            <p
              className="
text-white/90
mt-3
text-sm
max-w-lg
"
            >
              Analyze your resume, improve missing skills and grow your career
              with AI.
            </p>

            <button
              onClick={() => router.push("/profile")}
              className="

mt-5

bg-white

text-[#103D79]

px-6

py-2

rounded-xl

font-semibold

text-sm

hover:scale-105

transition

"
            >
              Update Profile
            </button>
          </div>

          <BookOpen
            size={110}
            className="
hidden
sm:block
text-white/30
"
          />
        </section>

        {/* ================= GRID ================= */}

        <div
          className="

grid

grid-cols-1

lg:grid-cols-12

gap-6

mt-8

"
        >
          <div
            className="

lg:col-span-3

bg-[#F8FAFC]

rounded-3xl

shadow-md

border

border-gray-100

p-5

"
          >
            <h2
              className="
text-center
text-xl
font-bold
text-[#103D79]
"
            >
              Skill Analysis
            </h2>

            <div
              className="
h-[170px]
mt-3
"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={skillData}
                    dataKey="value"
                    outerRadius={65}
                    stroke="none"
                  >
                    {skillData.map((skill) => (
                      <Cell key={skill.name} fill={skill.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* SKILL LABELS */}

            <div
              className="
flex
flex-wrap
justify-center
gap-2
"
            >
              {skillData.map((skill) => (
                <div
                  key={skill.name}
                  className="
group
relative
"
                >
                  <span
                    className="
flex
items-center
gap-2
bg-white
shadow-sm
border
px-2
py-1
rounded-full
text-xs
"
                  >
                    <span
                      className="
w-2
h-2
rounded-full
"
                      style={{
                        backgroundColor: skill.color,
                      }}
                    />
                    Skill
                  </span>

                  <div
                    className="
hidden
group-hover:block
absolute
bottom-full
left-1/2
-translate-x-1/2
mb-2
bg-[#103D79]
text-white
px-3
py-1
rounded-lg
text-xs
whitespace-nowrap
"
                  >
                    {skill.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div
            className="
lg:col-span-5
bg-[#F8FAFC]
rounded-3xl
shadow-md
border
border-gray-100
p-5
"
          >
            <h2
              className="
text-center
text-xl
font-bold
text-[#103D79]
"
            >
              ATS Resume Score
            </h2>

            <div
              className="
relative
h-[190px]
mt-3
"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={atsData}
                    dataKey="value"
                    innerRadius={60}
                    outerRadius={78}
                    stroke="none"
                  >
                    {atsData.map((item) => (
                      <Cell key={item.name} fill={item.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>

              <div
                className="
absolute
inset-0
flex
flex-col
items-center
justify-center
"
              >
                <h3
                  className="
text-4xl
font-black
text-[#103D79]
"
                >
                  {atsScore}%
                </h3>

                <p
                  className="
text-xs
font-semibold
text-gray-500
"
                >
                  ATS Match
                </p>
              </div>
            </div>

            <div
              className="
flex
justify-center
gap-5
mt-2
text-xs
font-semibold
"
            >
              <div className="flex items-center gap-2">
                <span
                  className="
w-3
h-3
rounded-full
bg-[#6366F1]
"
                />
                Matched
              </div>

              <div className="flex items-center gap-2">
                <span
                  className="
w-3
h-3
rounded-full
bg-[#FDA4AF]
"
                />
                Improvement
              </div>
            </div>
          </div>
          <div
            className="
lg:col-span-4
lg:row-span-2
bg-[#F8FAFC]
rounded-3xl
shadow-md
border
border-gray-100
p-5
min-h-[480px]
"
          >
            <h2
              className="
text-center
text-xl
font-bold
text-[#103D79]
"
            >
              Top Performer
            </h2>

            <p
              className="
text-center
text-xs
text-gray-500
mt-1
"
            >
              Ranking based on ATS Score
            </p>

            <div
              className="
mt-5
space-y-3
max-h-[400px]
overflow-y-auto
performer-scroll
pr-1
"
            >
              {performers.map((person, index) => (
                <div
                  key={person.name}
                  className={`

flex
items-center
justify-between
rounded-2xl
px-3
py-3
transition


${index === 0 ? "bg-[#103D79] text-white shadow-lg" : "bg-white shadow-sm"}

`}
                >
                  <div
                    className="
flex
items-center
gap-3
"
                  >
                    {person.avatar ? (
                      <img
                        src={`https://i.pravatar.cc/100?img=${person.avatar}`}
                        alt={person.name}
                        className="
w-11
h-11
rounded-full
object-cover
border-2
border-white
"
                      />
                    ) : (
                      <div
                        className="
w-11
h-11
rounded-full
bg-gray-200
flex
items-center
justify-center
font-bold
"
                      >
                        DR
                      </div>
                    )}

                    <div>
                      <p
                        className="
font-semibold
text-sm
"
                      >
                        {person.name}
                      </p>

                      <p
                        className={`
text-xs

${index === 0 ? "text-blue-200" : "text-gray-500"}

`}
                      >
                        Rank #{index + 1}
                      </p>
                    </div>
                  </div>

                  <div
                    className="
flex
items-center
gap-2
"
                  >
                    {index < 3 && (
                      <Award
                        size={22}
                        fill={
                          index === 0
                            ? "#FFC928"
                            : index === 1
                              ? "#C7CDD3"
                              : "#D98B56"
                        }
                      />
                    )}

                    <span
                      className="
font-bold
text-sm
"
                    >
                      {person.atsScore}/100
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div
            className="
lg:col-span-5
bg-[#F8FAFC]
rounded-3xl
shadow-md
border
border-gray-100
p-5
"
          >
            <h2
              className="
text-xl
font-bold
text-[#103D79]
"
            >
              Skill Improvement Needed
            </h2>

            <p
              className="
text-sm
text-gray-500
mt-1
"
            >
              Improve these skills to increase ATS score
            </p>

            <div
              className="
flex
flex-wrap
gap-3
mt-5
"
            >
              {analysis?.missingSkills?.length ? (
                analysis.missingSkills.slice(0, 8).map((skill) => (
                  <span
                    key={skill}
                    className="
px-3
py-2
rounded-xl
bg-red-50
text-red-600
border
border-red-100
text-xs
font-semibold
"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <span
                  className="
text-green-600
text-sm
font-semibold
"
                >
                  Great! No major skill gaps 🎉
                </span>
              )}
            </div>
          </div>
          <div
            className="
lg:col-span-5
bg-[#F8FAFC]
rounded-3xl
shadow-md
border
border-gray-100
p-5
"
          >
            <h2
              className="
text-center
text-xl
font-bold
text-[#103D79]
"
            >
              Competency Score
            </h2>

            <div
              className="
h-[220px]
mt-4
"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={[
                    {
                      year: "2024",
                      score: 60,
                    },

                    {
                      year: "2025",
                      score: 75,
                    },

                    {
                      year: "2026",
                      score: atsScore,
                    },
                  ]}
                >
                  <XAxis dataKey="year" tickLine={false} />

                  <YAxis hide domain={[0, 100]} />

                  <Tooltip
                    contentStyle={{
                      borderRadius: "12px",

                      border: "none",
                    }}
                  />

                  <Bar dataKey="score" fill="#6366F1" radius={[10, 10, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </main>

      <style jsx global>{`
        .performer-scroll::-webkit-scrollbar {
          width: 5px;
        }

        .performer-scroll::-webkit-scrollbar-track {
          background: #e5e7eb;

          border-radius: 20px;
        }

        .performer-scroll::-webkit-scrollbar-thumb {
          background: #103d79;

          border-radius: 20px;
        }

        .performer-scroll {
          scrollbar-width: thin;

          scrollbar-color: #103d79 #e5e7eb;
        }
      `}</style>
    </div>
  );
}
