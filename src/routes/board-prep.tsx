import React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  GraduationCap,
  BookOpenCheck,
  CheckCircle2,
  Layers,
  BookOpen,
  Users,
  PenTool,
  ClipboardCheck,
  Lightbulb,
  Languages,
  Rocket,
} from "lucide-react";
import { Reveal } from "@/components/ace/Reveal";
import boardPrepBanner from "@/assets/BoardPrep-Banner.png";

export const Route = createFileRoute("/board-prep")({
  head: () => ({
    meta: [
      { title: "ACE Board Prep (CBSE Classes VII–X) | ACE Hubballi" },
      {
        name: "description",
        content:
          "ACE Board Prep is a structured Board-Exam support program designed for CBSE students from Class VII to X at ACE Hubballi.",
      },
    ],
  }),
  component: BoardPrepPage,
});

const programmeStructurePoints = [
  {
    title: "Core Subjects – PCMB (Physics, Chemistry, Mathematics & Biology)",
    description:
      "Comprehensive subject-wise teaching with emphasis on conceptual clarity, syllabus coverage, problem-solving and application-based learning.",
  },
  {
    title: " Add on i) Social Science + English Grammar",
    description:
      "Focused preparation in Social Science along with English grammar, reading comprehension and writing skills.",
  },
  {
    title: " Add on ii) Kannada + Hindi",
    description:
      "Comprehensive language support covering grammar, vocabulary, textbook comprehension, reading and writing proficiency.",
  },
];

const scheduleItems = [
  {
    label: "Class",
    value: "7 - 10",
    icon: GraduationCap,
  },
  {
    label: "Subjects",
    value: (
      <span className="block space-y-1">
        <span className="block">PCMB (Add-ons)</span>
        <span className="block font-semibold text-slate-700">SST + English Grammar</span>
        <span className="block font-semibold text-slate-700">Kannada &amp; Hindi</span>
      </span>
    ),
    icon: BookOpen,
  },
  {
    label: "Start Date",
    value: (
      <span className="block space-y-1">
        <span className="block">Class 7 &amp; 8 – 1st Week of May</span>
        <span className="block">Class 9 &amp; 10 – 2nd Week of March</span>
      </span>
    ),
    icon: Calendar,
  },
  {
    label: "Teaching Mode",
    value: "Classroom Learning",
    icon: Users,
  },
  {
    label: "Course Duration",
    value: "Year Long",
    icon: Layers,
  },
  {
    label: "Total No. of Hours",
    value: "450+",
    icon: Clock,
  },
  {
    label: "Assessments",
    value: "40+ tests",
    icon: ClipboardCheck,
  },
];

const courseObjectives = [
  {
    title: "01. Strengthen Conceptual Understanding",
    description:
      "Build strong subject knowledge and conceptual clarity across PCMB and selected add-on subjects.",
    icon: BookOpenCheck,
  },
  {
    title: "02. Enhance Language & Communication Skills",
    description:
      "Improve vocabulary, grammar, comprehension, writing proficiency and effective communication.",
    icon: Languages,
  },
  {
    title: "03. Develop Effective Answer Presentation",
    description:
      "Develop structured, accurate and well-presented answers aligned with CBSE expectations.",
    icon: PenTool,
  },
  {
    title: "04. Build Examination Skills & Strategies",
    description:
      "Master CBSE exam patterns, question-solving techniques, accuracy and time management.",
    icon: Lightbulb,
  },
  {
    title: "05. Ensure Individual Academic Excellence",
    description:
      "Identify learning gaps and improve performance through assessments, personalised mentoring and targeted practice.",
    icon: Rocket,
  },
];

const whyBoardPrep = [
  {
    title: "Concept-Focused Classroom Teaching",
    description:
      "Systematic subject-wise teaching to develop strong fundamentals and a deeper understanding of CBSE concepts.",
  },
  {
    title: "Comprehensive Course Material",
    description:
      "Well-structured notes, NCERT-aligned resources, worksheets and chapter-wise question banks for effective preparation.",
  },
  {
    title: "CBSE-Oriented Test Series",
    description:
      "Regular chapter-wise and syllabus-based assessments to familiarise students with board examination patterns and evaluate their progress.",
  },
  {
    title: "Performance Analysis & Feedback",
    description:
      "Detailed assessment of student performance to identify improvement areas and support targeted learning.",
  },
  {
    title: "Personalised Mentoring & Remedial Support",
    description:
      "Individual academic guidance, doubt clarification and additional support to help students overcome learning challenges.",
  },
];

const boardApproachSteps = [
  {
    step: "1",
    title: "Learn",
    description:
      "Build strong conceptual foundations through structured classroom teaching.",
  },
  {
    step: "2",
    title: "Practise",
    description:
      "Reinforce learning through worksheets, assignments and chapter-wise exercises.",
  },
  {
    step: "3",
    title: "Assess",
    description:
      "Evaluate preparation through regular tests and CBSE-pattern assessments.",
  },
  {
    step: "4",
    title: "Analyse & Improve",
    description:
      "Identify learning gaps through performance analysis, feedback and remedial support.",
  },
  {
    step: "5",
    title: "Excel",
    description:
      "Develop examination confidence, accuracy and effective answer-writing skills.",
  },
];

function BoardPrepPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* ── Top Navigation Bar ── */}
      <div className="border-b border-slate-100 bg-slate-50/70">
        <div className="container-ace py-4 flex items-center justify-between">
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-gold transition-colors"
          >
            <ArrowLeft className="size-4" /> Back to Courses
          </Link>
          <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">

          </span>
        </div>
      </div>

      {/* ── Hero Banner Section (Full width edge-to-edge, zero negative space) ── */}
      <section className="w-full bg-navy-pattern overflow-hidden">
        <img
          src={boardPrepBanner}
          alt="ACE Board Prep"
          className="w-full h-auto block"
          width={2048}
          height={768}
          loading="eager"
        />
      </section>

      {/* ── Header / Hero Section ── */}
      <section className="container-ace pt-6 sm:pt-8 pb-12">
        <Reveal variant="fade-up">
          <div className="w-full space-y-6">
            <div className="space-y-3 text-center">

              <h1 className="font-display text-[32px] leading-[40px] font-bold tracking-tight text-primary text-center">
                Comprehensive CBSE Board Preparation with Flexible Add-on Subject Options
              </h1>
              <p className="text-[16px] leading-[24px] font-bold text-gold">

              </p>
            </div>

            {/* Main Overview Paragraph */}
            <p className="text-[16px] leading-[24px] text-slate-700 font-medium text-justify">
              The ACE Board Prep Programme is designed to provide students with a strong
              academic foundation, subject-wise conceptual clarity and comprehensive preparation for
              CBSE Board Examinations. With focused classroom teaching in Physics, Chemistry,
              Mathematics and Biology (PCMB), the programme also offers flexible add-on subject
              combinations to meet individual academic requirements.

              Through structured learning, regular assessments, examination-oriented practice and
              personalised mentoring, ACE prepares students to approach their board examinations
              with confidence and competence.
            </p>

            {/* Inspiring Statement Card */}
            <div className="rounded-2xl border-l-4 border-gold bg-slate-50 p-6 sm:p-8 shadow-sm space-y-6">
              <p className="text-[16px] leading-[24px] font-bold text-black tracking-tight text-justify">
                “ACE Board Prep – not just an exam prep, a Foundation for Lifelong Academic Excellence”
              </p>

              {/* Clickable Button navigating to ASET-Test page */}
              <div>

              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── Programme Structure ── */}
      <section className="container-ace py-10 sm:py-12 border-t border-slate-100 bg-slate-50/40">
        <Reveal variant="fade-up">
          <div className="w-full space-y-5">
            <h2 className="font-display text-[24px] leading-[32px] font-bold tracking-tight text-primary text-center">
              Programme Structure
            </h2>

            <ul className="w-full space-y-4 rounded-2xl border-2 border-slate-200/80 bg-white p-5 sm:p-6 shadow-sm text-[16px] leading-[24px] text-slate-700 font-medium">
              {programmeStructurePoints.map((point) => (
                <li key={point.title} className="flex items-start gap-3">
                  <span className="size-2.5 rounded-full bg-gold shrink-0 mt-2.5" aria-hidden />
                  <span className="text-justify w-full">
                    <strong className="text-primary font-bold">{point.title}:</strong>{" "}
                    {point.description}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* ── Schedule ── */}
      <section className="container-ace py-8 sm:py-10 border-t border-slate-100">
        <Reveal variant="fade-up">
          <div className="w-full space-y-6">
            <h2 className="font-display text-[24px] leading-[32px] font-bold tracking-tight text-primary text-center">
              Schedule
            </h2>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12 w-full">
              {scheduleItems.map((item, idx) => {
                const Icon = item.icon;
                const colSpanClass =
                  idx < 4
                    ? "lg:col-span-3"
                    : idx === 6
                      ? "sm:col-span-2 lg:col-span-4"
                      : "lg:col-span-4";
                return (
                  <div
                    key={item.label}
                    className={`flex h-full flex-col justify-start rounded-2xl border-2 border-slate-200/80 bg-white p-4 sm:p-5 shadow-md transition-all duration-300 hover:scale-[1.02] hover:-translate-y-0.5 hover:border-[#fdb435] hover:shadow-lift ${colSpanClass}`}
                  >
                    <p className="flex items-center gap-2 font-display text-[14px] leading-[20px] font-bold text-[#fdb435] tracking-tight">
                      <Icon className="size-4 shrink-0 text-[#fdb435]" aria-hidden />
                      <span>{item.label}</span>
                    </p>
                    <div className="mt-2.5 text-[14px] leading-[20px] font-bold text-slate-900">
                      {item.value}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── Course Objectives (Infographics Style) ── */}
      <section className="container-ace py-10 sm:py-12 border-t border-slate-100">
        <Reveal variant="fade-up">
          <div className="w-full mb-8 sm:mb-10 space-y-3">
            <h2 className="font-display text-[24px] leading-[32px] font-bold tracking-tight text-primary text-center">
              Course Objectives
            </h2>
            <p className="w-full text-[16px] leading-[24px] text-slate-600 font-medium text-justify">
              The ACE Board Prep Programme aims to strengthen subject knowledge, enhance language proficiency and develop the examination skills and confidence required to excel in CBSE Board Examinations.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 w-full">
          {courseObjectives.map((obj, idx) => {
            const Icon = obj.icon;
            return (
              <Reveal key={obj.title} variant="fade-up" delay={idx * 80} className="h-full">
                <div className="group relative flex h-full flex-col justify-between rounded-2xl border-2 border-slate-200/80 bg-white p-6 sm:p-7 shadow-md transition-all duration-300 hover:scale-[1.03] hover:-translate-y-1 hover:border-[#fdb435] hover:shadow-lift text-slate-700">
                  <div>
                    <h3 className="flex items-center gap-3 rounded-xl bg-[#2a2273] px-4 py-2.5 font-display text-[20px] leading-[28px] font-bold text-[#fdb435] tracking-tight shadow-xs">
                      <Icon className="size-5 shrink-0 text-[#fdb435]" aria-hidden />
                      <span>{obj.title}</span>
                    </h3>

                    <p className="mt-4 text-[14px] leading-[20px] text-slate-700 font-medium text-justify">
                      {obj.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200/80" />
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ── Why Choose ACE Board Prep? ── */}
      <section className="container-ace py-12 sm:py-16 border-t border-slate-100 bg-slate-50/60">
        <Reveal variant="fade-up">
          <div className="w-full">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
              <h2 className="font-display text-[24px] leading-[32px] font-bold tracking-tight text-primary text-center">
                Why Choose ACE Board Prep?
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {whyBoardPrep.map((item, idx) => (
                <Reveal
                  key={item.title}
                  variant="fade-up"
                  delay={idx * 50}
                  className={idx === whyBoardPrep.length - 1 ? "sm:col-span-2 h-full" : "h-full"}
                >
                  <div className="flex h-full items-start gap-4 rounded-2xl border-2 border-slate-200/80 bg-white p-5 shadow-xs transition-all duration-300 hover:scale-[1.03] hover:border-[#fdb435] hover:shadow-lift hover:-translate-y-0.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#2a2273] text-[#fdb435] mt-0.5">
                      <CheckCircle2 className="size-5" aria-hidden />
                    </span>
                    <div className="text-justify">
                      <p className="font-bold text-slate-800 text-[16px] leading-[24px]">
                        {item.title}
                      </p>
                      <p className="mt-1 text-[14px] leading-[20px] text-slate-600 font-medium">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── ACE Approach to Board Examination Success ── */}
      <section className="container-ace py-10 sm:py-12 border-t border-slate-100">
        <Reveal variant="fade-up">
          <div className="w-full space-y-6">
            <h2 className="font-display text-[24px] leading-[32px] font-bold tracking-tight text-primary text-center">
              ACE Approach to Board Examination Success
            </h2>

            <div className="w-full rounded-2xl border-2 border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm space-y-5">
              {boardApproachSteps.map((item) => (
                <div key={item.step} className="flex items-start gap-4">
                  <span className="font-display text-[20px] leading-[28px] font-bold text-primary shrink-0 w-5">
                    {item.step}
                  </span>
                  <div className="border-l-2 border-slate-200 pl-4 space-y-1">
                    <h3 className="font-display text-[20px] leading-[28px] font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-[14px] leading-[20px] text-slate-600 font-medium">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── Programme Vision ── */}
      <section className="container-ace py-10 sm:py-12">
        <Reveal variant="zoom-in">
          <div className="w-full rounded-3xl border-2 border-gold/60 bg-navy-pattern p-6 sm:p-8 text-navy-foreground shadow-lift relative overflow-hidden">
            {/* Background ambient glow */}
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-gold/15 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 w-full space-y-4">
              <h2 className="font-display text-[24px] leading-[32px] font-bold tracking-tight text-[#fdb435] text-center">
                Programme Vision
              </h2>
              <h3 className="w-full font-display text-[20px] leading-[28px] font-bold tracking-tight text-white text-center">
                Beyond Board Examinations. Towards Academic Excellence.
              </h3>
              <p className="w-full text-[16px] leading-[24px] text-white/95 font-medium text-justify">
                At ACE, we believe that successful board preparation goes beyond completing the syllabus. Our focus is on building conceptual understanding, developing independent learning habits and equipping students with the knowledge and skills needed for lifelong academic success.
              </p>

              <div className="pt-2 flex flex-wrap justify-center gap-4">
                <Link
                  to="/aset-test"
                  className="rounded-full bg-gold px-8 py-3.5 text-[14px] leading-[20px] font-bold text-gold-foreground transition-transform hover:-translate-y-0.5 hover:shadow-lg inline-flex items-center gap-2"
                >
                  Join Now! <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
