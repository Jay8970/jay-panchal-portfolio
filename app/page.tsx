import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  ExternalLink,
  Github,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Sparkles
} from "lucide-react";

import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import {
  certifications,
  education,
  experience,
  featuredProject,
  highlights,
  otherProjects,
  profile,
  skills
} from "@/data/portfolio";

const statCards = [
  {
    title: "Design-led development",
    text: "Clean interfaces, considered spacing, and interactions that feel smooth on every screen."
  },
  {
    title: "Practical backend thinking",
    text: "Reliable data flows, RESTful systems, and application structure built for real use."
  },
  {
    title: "Recruiter-friendly communication",
    text: "Projects and experience framed around business value, usability, and technical ownership."
  }
];

const profilePillars = [
  "Responsive UI systems",
  "Full-stack product delivery",
  "Clean recruiter-ready presentation"
];

function FeaturedProjectGallery() {
  return (
    <div className="grid gap-4">
      {featuredProject.screenshots.map((shot, index) => (
        <div
          key={shot.src}
          className="border-gradient noise relative overflow-hidden rounded-[24px] bg-slate-950/70 p-3"
        >
          <div className="absolute inset-0 bg-grid-fade bg-[size:34px_34px] opacity-[0.07]" />
          <div className="relative overflow-hidden rounded-[20px] border border-white/10 bg-slate-950/80">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.22em] text-cyan">{shot.label}</p>
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
            </div>
            <div
              className="bg-[radial-gradient(circle_at_top,rgba(45,212,191,0.08),transparent_35%),linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,255,255,0))] p-2.5 sm:p-3"
              style={{ aspectRatio: index === 0 ? "1890 / 855" : "1853 / 848" }}
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                width={1920}
                height={1080}
                className="h-full w-full rounded-[14px] border border-white/8 object-contain shadow-2xl shadow-black/30"
                priority={index === 0}
              />
            </div>
            <div className="border-t border-white/10 bg-slate-950/80 px-4 py-3">
              <p className="text-sm text-slate-300">Full screenshot preview shown in a true landscape frame.</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function SkillChip({ skill, index }: { skill: string; index: number }) {
  return (
    <Reveal delay={index * 0.02}>
      <div className="group rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-200 transition duration-300 hover:-translate-y-1 hover:border-cyan/40 hover:bg-cyan/10 hover:text-white">
        {skill}
      </div>
    </Reveal>
  );
}

export default function Home() {
  return (
    <main id="top" className="pb-10">
      <Navbar />

      <section className="shell pt-6 sm:pt-14 lg:pt-20">
        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="section-card border-gradient noise relative overflow-hidden">
            <div className="absolute -left-10 top-10 h-32 w-32 rounded-full bg-teal/20 blur-3xl" />
            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-cyan/10 blur-3xl" />
            <span className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" />
              Available for full-time opportunities
            </span>
            <p className="mt-6 text-sm uppercase tracking-[0.28em] text-slate-400">
              {profile.location}
            </p>
            <h1 className="mt-5 max-w-4xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-7xl">
              {profile.name} delivers <span className="gradient-text">{profile.heroHeadline}</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              {profile.heroDescription}
            </p>
            <div className="mt-8 grid gap-3 sm:max-w-2xl sm:grid-cols-3">
              {profile.summaryPoints.map((point) => (
                <div
                  key={point}
                  className="rounded-[20px] border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-200"
                >
                  {point}
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.02] hover:bg-cyan"
              >
                View Projects
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/resume"
                className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan/40 hover:bg-cyan/10"
              >
                Download Resume
              </Link>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {highlights.map((item, index) => (
                <Reveal
                  key={item.label}
                  delay={0.15 + index * 0.08}
                  className="rounded-[22px] border border-white/10 bg-slate-950/40 p-4"
                >
                  <p className="font-display text-2xl font-semibold text-white">{item.value}</p>
                  <p className="mt-2 text-sm text-slate-400">{item.label}</p>
                </Reveal>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.15} className="space-y-5">
            <div className="section-card border-gradient relative overflow-hidden p-5 sm:p-6">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(45,212,191,0.18),transparent_34%),linear-gradient(180deg,rgba(255,255,255,0.04),transparent)]" />
              <div className="relative">
                <div className="rounded-[30px] border border-white/10 bg-slate-950/50 p-3 shadow-2xl shadow-black/40">
                  <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-slate-900/70">
                    <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/10 to-transparent" />
                    <Image
                      src="/projects/jay-profile.jpeg"
                      alt="Jay Panchal portrait"
                      width={900}
                      height={1100}
                      className="h-[420px] w-full object-cover object-top sm:h-[520px]"
                      priority
                    />
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {profilePillars.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-cyan/20 bg-cyan/10 px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-cyan"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            {statCards.map((item) => (
              <div
                key={item.title}
                className="section-card border-gradient relative overflow-hidden transition duration-300 hover:-translate-y-1"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.06] to-transparent" />
                <div className="relative">
                  <p className="font-display text-2xl font-semibold text-white">{item.title}</p>
                  <p className="mt-3 text-base leading-7 text-slate-300">{item.text}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="about" className="shell mt-16 sm:mt-24">
        <Reveal className="section-card">
          <SectionHeading
            eyebrow="About"
            title="A developer who cares about how software feels, not just how it functions."
            description={profile.about}
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-[24px] border border-white/10 bg-slate-950/50 p-5">
              <MapPin className="h-5 w-5 text-cyan" />
              <p className="mt-4 text-sm uppercase tracking-[0.2em] text-slate-400">Location</p>
              <p className="mt-2 text-lg font-medium text-white">{profile.location}</p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-slate-950/50 p-5">
              <Mail className="h-5 w-5 text-cyan" />
              <p className="mt-4 text-sm uppercase tracking-[0.2em] text-slate-400">Email</p>
              <Link href={`mailto:${profile.email}`} className="mt-2 block break-all text-lg font-medium text-white hover:text-cyan">
                {profile.email}
              </Link>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-slate-950/50 p-5">
              <Phone className="h-5 w-5 text-cyan" />
              <p className="mt-4 text-sm uppercase tracking-[0.2em] text-slate-400">Phone</p>
              <Link href={`tel:${profile.phone}`} className="mt-2 block text-lg font-medium text-white hover:text-cyan">
                {profile.phone}
              </Link>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-slate-950/50 p-5">
              <BriefcaseBusiness className="h-5 w-5 text-cyan" />
              <p className="mt-4 text-sm uppercase tracking-[0.2em] text-slate-400">Focus</p>
              <p className="mt-2 text-lg font-medium text-white">Front-end polish with full-stack execution</p>
            </div>
          </div>
        </Reveal>
      </section>

      <section id="skills" className="shell mt-16 sm:mt-24">
        <Reveal className="section-card">
          <SectionHeading
            eyebrow="Skills"
            title="A toolset built for responsive products, practical systems, and real delivery."
            description="From interface architecture to backend services and deployment-ready workflows, these are the technologies and practices I use to build dependable digital experiences."
          />
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {skills.map((skill, index) => (
              <SkillChip key={skill} skill={skill} index={index} />
            ))}
          </div>
        </Reveal>
      </section>

      <section id="projects" className="shell mt-16 sm:mt-24">
        <Reveal className="section-card">
          <SectionHeading
            eyebrow="Featured Project"
            title={featuredProject.title}
            description={featuredProject.description}
          />
          <div className="mt-10 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <FeaturedProjectGallery />
            <div className="space-y-6">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Suggested Stack</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {featuredProject.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Key Features</p>
                <div className="mt-4 grid gap-3">
                  {featuredProject.features.map((feature) => (
                    <div key={feature} className="rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-slate-200">
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid gap-3">
                <div className="rounded-[22px] border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-cyan">Problem</p>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{featuredProject.story.problem}</p>
                </div>
                <div className="rounded-[22px] border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-cyan">Solution</p>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{featuredProject.story.solution}</p>
                </div>
                <div className="rounded-[22px] border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-cyan">Highlights</p>
                  <div className="mt-3 grid gap-2">
                    {featuredProject.story.outcomes.map((item) => (
                      <div key={item} className="rounded-2xl border border-white/10 bg-slate-950/40 px-3 py-3 text-sm text-slate-200">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="rounded-[24px] border border-cyan/20 bg-cyan/10 p-5">
                <p className="text-sm uppercase tracking-[0.2em] text-cyan">Role & Ownership</p>
                <p className="mt-3 text-base leading-7 text-slate-200">{featuredProject.role}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={featuredProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.02] hover:bg-cyan"
                >
                  <Github className="h-4 w-4" />
                  View GitHub Repo
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="shell mt-8 sm:mt-24">
        <Reveal className="section-card">
          <SectionHeading
            eyebrow="Other Projects"
            title="A broader body of work across web, mobile, commerce, and automation-focused products."
            description="These projects reflect range across stacks while keeping product usability and responsiveness at the center."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {otherProjects.map((project, index) => (
              <Reveal
                key={project.title}
                delay={index * 0.06}
                className="h-full"
              >
                <article className="group flex h-full flex-col rounded-[26px] border border-white/10 bg-slate-950/45 p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan/30 hover:bg-white/[0.06]">
                  <Link
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="block"
                    aria-label={`Open ${project.title} on GitHub`}
                  >
                    <div className="rounded-[20px] border border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent p-3">
                      {project.screenshot ? (
                        <div className="overflow-hidden rounded-[16px] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900">
                          <div className="flex min-h-[190px] items-center justify-center bg-[radial-gradient(circle_at_top,rgba(45,212,191,0.08),transparent_35%),linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,255,255,0))] p-3">
                            <Image
                              src={project.screenshot.src}
                              alt={project.screenshot.alt}
                              width={1600}
                              height={900}
                              className="h-auto max-h-[260px] w-full rounded-[12px] object-contain shadow-xl shadow-black/30"
                            />
                          </div>
                          <p className="px-4 pb-4 text-xs uppercase tracking-[0.2em] text-slate-400">
                            {project.screenshot.label}
                          </p>
                        </div>
                      ) : (
                        <>
                          <div className="h-36 rounded-[18px] bg-gradient-to-br from-cyan/15 via-transparent to-gold/10" />
                          <p className="mt-3 text-xs uppercase tracking-[0.2em] text-slate-400">
                            Project screenshot placeholder
                          </p>
                        </>
                      )}
                    </div>
                    <p className="mt-5 font-display text-2xl font-semibold text-white transition group-hover:text-cyan">
                      {project.title}
                    </p>
                    <p className="mt-3 text-sm uppercase tracking-[0.18em] text-cyan">{project.stack}</p>
                    <p className="mt-4 text-sm leading-7 text-slate-300">{project.description}</p>
                  </Link>
                  <div className="mt-6 flex flex-wrap gap-3 pt-2">
                    <Link
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-white transition hover:border-cyan/40 hover:bg-cyan/10"
                    >
                      Open Project
                      <ExternalLink className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      <section id="experience" className="shell mt-16 sm:mt-24">
        <Reveal className="section-card">
          <SectionHeading
            eyebrow="Experience"
            title="Hands-on delivery experience across responsive UI work, API support, and product maintenance."
            description="I bring a mix of implementation discipline and collaboration, with experience shipping interfaces, supporting backend functionality, and improving application quality."
          />
          <div className="mt-10 rounded-[28px] border border-white/10 bg-slate-950/50 p-6 sm:p-8">
            <div className="flex flex-col gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-display text-3xl font-semibold text-white">{experience.role}</p>
                <p className="mt-2 text-lg text-cyan">{experience.company}</p>
              </div>
              <div className="text-sm uppercase tracking-[0.16em] text-slate-400">
                <p>{experience.location}</p>
                <p className="mt-2">{experience.period}</p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {experience.highlights.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs uppercase tracking-[0.16em] text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {experience.bullets.map((bullet) => (
                <div key={bullet} className="rounded-[22px] border border-white/10 bg-white/[0.04] p-4 text-sm leading-7 text-slate-200">
                  {bullet}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section id="education" className="shell mt-16 sm:mt-24">
        <Reveal className="section-card">
          <SectionHeading
            eyebrow="Education & Certifications"
            title="Academic foundation paired with recent upskilling in UX and modern web development."
            description="This combination supports both technical implementation and user-centered product thinking."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_0.92fr]">
            <div className="space-y-4">
              {education.map((item) => (
                <div key={item.title} className="rounded-[24px] border border-white/10 bg-slate-950/45 p-5">
                  <div className="flex items-start gap-4">
                    {item.logo ? (
                      <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white p-2">
                        <Image
                          src={item.logo.src}
                          alt={item.logo.alt}
                          width={80}
                          height={80}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-3">
                        <GraduationCap className="h-5 w-5 text-cyan" />
                      </div>
                    )}
                    <div>
                      <p className="font-display text-xl font-semibold text-white">{item.title}</p>
                      <p className="mt-2 text-slate-300">{item.org}</p>
                      <p className="mt-3 text-sm uppercase tracking-[0.18em] text-slate-400">{item.period}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="rounded-[28px] border border-white/10 bg-slate-950/45 p-6">
              <p className="font-display text-2xl font-semibold text-white">Certifications</p>
              <div className="mt-6 space-y-3">
                {certifications.map((item) => (
                  <div key={item} className="rounded-[20px] border border-white/10 bg-white/[0.04] px-4 py-4 text-sm text-slate-200">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section id="contact" className="shell mt-16 sm:mt-24">
        <Reveal className="section-card border-gradient noise relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan/10 via-transparent to-gold/10" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">Contact</span>
              <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                Let&apos;s build something polished, purposeful, and ready for real users.
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-300">
                I&apos;m open to full-time roles, collaborative freelance work, and opportunities where strong front-end execution and full-stack support matter.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
              <Link
                href={`mailto:${profile.email}`}
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.02] hover:bg-cyan"
              >
                Email Jay
              </Link>
              <Link
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan/40 hover:bg-cyan/10"
              >
                Connect on LinkedIn
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <Footer />
    </main>
  );
}
