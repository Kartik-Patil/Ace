import React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Atom,
  BookOpenCheck,
  FlaskConical,
  Brain,
  CheckCircle2,
  Compass,
  Rocket,
  GraduationCap,
  BookOpen,
  Calendar,
  Users,
  Layers,
  Clock,
  ClipboardCheck,
} from "lucide-react";
import { Reveal } from "@/components/ace/Reveal";
import { AceWord } from "@/components/ace/AceWord";
import stemFoundationBanner from "@/assets/STEMFoundation-Banner.png";

export const Route = createFileRoute("/stem-foundation")({
  head: () => ({
    meta: [
      { title: "ACE STEM Foundation (Classes 7, 8, 9 & 10) | ACE Hubballi" },
      {
        name: "description",
        content:
          "ACE STEM Foundation is a specialized enrichment program for classes 7, 8, 9 & 10 designed to build strong foundations in Science, Technology, Engineering & Mathematics beyond traditional textbook learning.",
      },
    ],
  }),
  component: StemFoundationPage,
});

const scheduleItems = [
  {
    label: "Class",
    value: "9 & 10",
    icon: GraduationCap,
  },
  {
    label: "Subjects",
    value: "PCMB + MA",
    icon: BookOpen,
  },
  {
    label: "Start Date",
    value: "1st Week of April",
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
    value: "250+",
    icon: Clock,
  },
  {
    label: "Assessments",
    value: "25+ tests",
    icon: ClipboardCheck,
  },
];

const programmeStructurePoints = [
  {
    title: "Science",
    description:
      "Develop scientific understanding through conceptual learning, application-based questions, experiments and real-world exploration.",
  },
  {
    title: "Mathematics",
    description:
      "Strengthen mathematical concepts, numerical proficiency, logical reasoning and advanced problem-solving abilities.",
  },
  {
    title: "STEM Enrichment",
    description:
      "Explore technology, engineering and design thinking through activities, projects, experiments and innovation-based learning.",
  },
];

const areasOfStudy = [
  {
    number: "",
    title: "01. Strengthen Conceptual Foundations",
    description:
      "Build strong fundamentals in Science and Mathematics through systematic and application-oriented learning.",
    icon: BookOpenCheck,
    accent: "from-sky-500/20 to-blue-500/10 text-sky-600 border-sky-400/40",
    badge: "",
  },
  {
    number: "",
    title: "02. Develop Scientific Aptitude",
    description:
      "Encourage curiosity, scientific reasoning and the ability to understand and investigate real-world phenomena.",
    icon: Atom,
    accent: "from-indigo-500/20 to-purple-500/10 text-indigo-600 border-indigo-400/40",
    badge: "",
  },
  {
    number: "",
    title: "03. Enhance Analytical & Logical Thinking",
    description:
      "Develop critical thinking, logical reasoning and problem-solving abilities through challenging exercises and activities.",
    icon: Brain,
    accent: "from-amber-500/20 to-orange-500/10 text-amber-600 border-amber-400/40",
    badge: "",
  },
  {
    number: "",
    title: "04. Promote Practical & Innovative Learning",
    description:
      "Foster creativity, experimentation and engineering-oriented thinking through hands-on activities.",
    icon: FlaskConical,
    accent: "from-blue-500/20 to-cyan-500/10 text-blue-600 border-blue-400/40",
    badge: "",
  },
  {
    number: "",
    title: "05. Prepare for Advanced Learning",
    description:
      "Build academic confidence and subject proficiency to support future preparation for competitive examinations and higher studies.",
    icon: Rocket,
    accent: "from-emerald-500/20 to-teal-500/10 text-emerald-600 border-emerald-400/40",
    badge: "",
  },
];

const differentiators = [
  {
    title: "Concept-Based Classroom Teaching",
    description:
      "Focus on strong fundamentals, conceptual clarity and application-oriented understanding rather than rote learning.",
  },
  {
    title: "Activity & Experiment-Based Learning",
    description:
      "Encourage practical exploration through experiments, demonstrations, activities and project-based learning.",
  },
  {
    title: "Advanced Problem-Solving",
    description:
      "Develop analytical reasoning, mathematical proficiency and scientific aptitude through graded practice and challenging questions.",
  },
  {
    title: "Expert Guidance & Study Material",
    description:
      "Structured classroom instruction supported by quality learning resources and expert-curated academic material.",
  },
  {
    title: "Continuous Assessment & Mentoring",
    description:
      "Regular assessments, performance monitoring, revision sessions and personalised academic guidance to ensure consistent progress.",
  },
  {
    title: "Future-Ready Learning",
    description:
      "Introduce emerging technologies, engineering concepts and design thinking to nurture innovation and prepare students for advanced learning.",
  },
];

const stemApproachSteps = [
  {
    step: "1",
    title: "Understand",
    description: "Build strong conceptual foundations in Science and Mathematics.",
  },
  {
    step: "2",
    title: "Explore",
    description:
      "Discover scientific principles through observation, experimentation and practical activities.",
  },
  {
    step: "3",
    title: "Analyse",
    description:
      "Develop logical reasoning, critical thinking and problem-solving skills.",
  },
  {
    step: "4",
    title: "Innovate",
    description:
      "Apply knowledge through STEM projects, creative challenges and design-based activities.",
  },
  {
    step: "5",
    title: "Excel",
    description:
      "Develop academic confidence and readiness for advanced learning and competitive examinations.",
  },
];

const testimonials = [
  {
    initials: "PN",
    name: "Pranav Nadgir",
    role: "FSnT 10 Student",
    quote:
      "FSnT classes surely kept me far ahead of my classmates at school. One just cannot fully appreciate the amount of knowledge you acquire at the FSnT program. They also give the skills to make effective use of this acquired knowledge. The teachers are always ready to help you with your doubts, even if it is completely out of portions. Overall it helps you build a great platform for your future studies and endeavors.",
  },
  {
    initials: "SR",
    name: "Sujay R",
    role: "FSnT 10 Student",
    quote:
      "I am delighted to be a part of the FSnT10 program. It is indeed a foundation for science and technology. Most of the syllabus is out of the box, with respect to ICSE, nevertheless it is based on school syllabus. The faculty has helped me so much. They pick up whenever I call them. They arrange a doubt clarification class on request. They strictly abide by the time table of lectures as mentioned in the information booklet provided to us at the beginning of the program.",
  },
  {
    initials: "PJ",
    name: "Pavan J",
    role: "FSnT 10 Student",
    quote:
      "FSnT classes surely kept me far ahead of my classmates at school. One just cannot fully appreciate the amount of knowledge you acquire at the FSnT program. They also give the skills to make effective use of this acquired knowledge. The teachers are always ready to help you with your doubts, even if it is completely out of portions. Overall it helps you build a great platform for your future studies and endeavors.",
  },
];

function StemFoundationPage() {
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

        </div>
      </div>

      {/* ── Hero Banner Section (Full width edge-to-edge, zero negative space) ── */}
      <section className="w-full bg-navy-pattern overflow-hidden">
        <img
          src={stemFoundationBanner}
          alt="ACE STEM Foundation"
          className="w-full h-auto block"
          width={2048}
          height={768}
          loading="eager"
        />
      </section>

      {/* ── About ACE STEM Foundation ── */}
      <section className="container-ace py-10 sm:py-14">
        <Reveal variant="fade-up">
          <div className="w-full space-y-6">
            <div className="space-y-3">
              <p className="text-[12px] leading-[16px] font-bold uppercase tracking-[0.25em] text-gold">

              </p>
              <h1 className="font-display text-[32px] leading-[40px] font-bold tracking-tight text-primary text-center">

              </h1>
            </div>

            <p className="text-[16px] leading-[24px] text-slate-700 font-medium text-justify">
              ACE STEM Foundation is a specialized enrichment program for class 9 &amp; 10 designed to build strong foundations in Science, Technology, Engineering &amp; Mathematics. The program focuses on concept clarity, analytical thinking, problem-solving and real life application, helping students gain the confidence required for higher studies and future competitive exams, for those who intend to pursue their career in Medical, Engineering and Pure Science. The program encourages curiosity, creativity and scientific temperament at an early stage, preparing Young minds not just for exams, but for tomorrows challenges and opportunities too.
            </p>

            {/* Quote / Statement in bold black font */}
            <div className="rounded-2xl border-l-4 border-gold bg-slate-100/80 p-6 sm:p-8 shadow-sm">
              <p className="text-[16px] leading-[24px] font-bold text-black tracking-tight text-justify">
                ACE STEM Foundation, where Curiosity meets Knowledge and Knowledge builds Innovation. We don’t just shape academic success, we build the foundation for "A Lifetime of Excellence".
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── Programme Structure ── */}
      <section className="container-ace py-10 sm:py-12 border-t border-slate-100 bg-slate-50/40">
        <Reveal variant="fade-up">
          <div className="w-full space-y-5">
            <div className="w-full space-y-3">
              <h2 className="font-display text-[24px] leading-[32px] font-bold tracking-tight text-primary text-center">
                Programme Structure
              </h2>
              <p className="w-full text-[16px] leading-[24px] text-slate-600 font-medium text-justify">
                The ACE STEM Foundation Programme integrates academic excellence with practical learning to develop a strong foundation in STEM disciplines.
              </p>
            </div>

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
                    className={`flex flex-col justify-between rounded-2xl border-2 border-slate-200/80 bg-white p-4 shadow-md transition-all duration-300 hover:scale-[1.02] hover:-translate-y-0.5 hover:border-[#fdb435] hover:shadow-lift ${colSpanClass}`}
                  >
                    <p className="flex items-center gap-2 font-display text-[14px] leading-[20px] font-bold text-[#fdb435] tracking-tight">
                      <Icon className="size-4 shrink-0 text-[#fdb435]" aria-hidden />
                      <span>{item.label}</span>
                    </p>
                    <p className="mt-2 text-[14px] leading-[20px] font-bold text-slate-900">
                      {item.value}
                    </p>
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
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <h2 className="font-display text-[24px] leading-[32px] font-bold tracking-tight text-primary text-center">
              Course Objectives
            </h2>
            <p className="mt-3 text-[16px] leading-[24px] text-slate-600 font-medium">
              The ACE STEM Foundation Programme aims to develop strong academic foundations, scientific aptitude and essential skills for advanced learning and future academic pursuits.
            </p>
          </div>
        </Reveal>

        {/* Infographic Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 w-full">
          {areasOfStudy.map((area, idx) => {
            const Icon = area.icon;
            return (
              <Reveal key={area.title} variant="fade-up" delay={idx * 80}>
                <div className="group relative flex h-full flex-col justify-between rounded-2xl border-2 border-slate-200/80 bg-white p-6 sm:p-7 shadow-md transition-all duration-300 hover:scale-[1.03] hover:-translate-y-1 hover:border-[#fdb435] hover:shadow-lift text-slate-700">
                  <div>
                    {/* Icon & Title on the same line in Dark Blue Box with Golden Words */}
                    <h3 className="flex items-center gap-3 rounded-xl bg-[#2a2273] px-4 py-2.5 font-display text-[20px] leading-[28px] font-bold text-[#fdb435] tracking-tight shadow-xs">
                      <Icon className="size-5 shrink-0 text-[#fdb435]" aria-hidden />
                      <span>{area.title}</span>
                    </h3>

                    {/* Description in Dark Slate on White */}
                    <p className="mt-4 text-[14px] leading-[20px] text-slate-700 font-medium text-justify">
                      {area.description}
                    </p>
                  </div>

                  {/* Bottom accent indicator */}
                  <div className="mt-5 pt-4 border-t border-slate-200/80" />
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ── Why Choose ACE STEM Foundation? ── */}
      <section className="container-ace py-12 sm:py-16 border-t border-slate-100 bg-slate-50/60">
        <Reveal variant="fade-up">
          <div className="w-full">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
              <h2 className="font-display text-[24px] leading-[32px] font-bold tracking-tight text-primary text-center">
                Why Choose ACE STEM Foundation?
              </h2>
            </div>

            {/* Checklist Grid */}
            <div className="grid gap-4 sm:grid-cols-2">
              {differentiators.map((diff, index) => (
                <Reveal key={diff.title} variant="fade-up" delay={index * 50} className="h-full">
                  <div className="flex h-full items-start gap-4 rounded-2xl border-2 border-slate-200/80 bg-white p-5 shadow-xs transition-all duration-300 hover:scale-[1.03] hover:border-[#fdb435] hover:shadow-lift hover:-translate-y-0.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#2a2273] text-[#fdb435] mt-0.5">
                      <CheckCircle2 className="size-5" aria-hidden />
                    </span>
                    <div className="text-justify">
                      <p className="font-bold text-slate-800 text-[16px] leading-[24px]">
                        {diff.title}
                      </p>
                      <p className="mt-1 text-[14px] leading-[20px] text-slate-600 font-medium">
                        {diff.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── Our Approach to STEM Excellence ── */}
      <section className="container-ace py-10 sm:py-12 border-t border-slate-100">
        <Reveal variant="fade-up">
          <div className="w-full space-y-6">
            <h2 className="font-display text-[24px] leading-[32px] font-bold tracking-tight text-primary text-center">
              Our Approach to STEM Excellence
            </h2>

            <div className="w-full rounded-2xl border-2 border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm space-y-5">
              {stemApproachSteps.map((item) => (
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
                Think Scientifically. Innovate Creatively. Learn Practically. Excel Confidently.
              </h3>
              <p className="w-full text-[16px] leading-[24px] text-white/95 font-medium text-justify">
                At ACE, we believe that every student has the potential to become a critical thinker, problem solver and innovator. Our vision is to nurture curiosity, develop scientific temperament and build strong academic foundations that empower students to explore possibilities and achieve excellence in their future academic journeys.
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

      {/* ── Testimonials (Student Voices) ── */}
      <section className="border-t border-slate-100 bg-slate-50/60 py-12 sm:py-16">
        <div className="container-ace">
          <Reveal variant="fade-up">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3">

              <h2 className="font-display text-[24px] leading-[32px] font-bold tracking-tight text-primary text-center">
                What our <span className="text-[#fdb435]">students say</span>
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3 w-full">
              {testimonials.map((t, idx) => (
                <Reveal key={t.name} variant="fade-up" delay={idx * 80} className="h-full">
                  <div className="flex h-full flex-col justify-between rounded-2xl border-2 border-slate-200/80 bg-white p-6 sm:p-7 shadow-md transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 hover:border-[#fdb435] hover:shadow-lift">
                    <div>
                      <span
                        aria-hidden
                        className="block font-display text-[32px] leading-[40px] font-bold text-[#fdb435] select-none"
                      >
                        &ldquo;
                      </span>
                      <p className="mt-2 text-[14px] leading-[20px] text-slate-700 font-medium text-justify">
                        {t.quote}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center gap-3.5">
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#2a2273] font-display text-[14px] leading-[20px] font-bold text-[#fdb435] shadow-xs">
                        {t.initials}
                      </span>
                      <div>
                        <p className="font-display text-[14px] leading-[20px] font-bold text-primary">
                          {t.name}
                        </p>
                        <p className="text-[12px] leading-[16px] font-semibold text-slate-500">
                          {t.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
