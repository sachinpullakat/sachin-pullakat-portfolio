
import { useEffect, useState } from "react";
import { projects } from "../data/projects";
import TechIcon from "./TechIcon";

type ProjectStory = {
  category: string;
  situation?: string;
  solution?: string;
  highlights: string[];
  image: string;
};

const projectStories: Record<string, ProjectStory> = {
  sentinel: {
    category: "LINUX SYSTEMS / CLOUD SECURITY",
    highlights: [
      "A bounded queue retained 132 of 486 events during a database pause. The disk-backed pipeline retained 486 of 486 in a repeat experiment.",
      "After forced agent termination, the replacement process recovered 2,002 distinct records from 66 segments.",
      "Separate workload pods raised alerts on two kind nodes sharing one kernel. Attribution used an administrator-issued inventory.",
    ],
    image: "/images/projects/sentinel.png",
  },
  nexusflow: {
    category: "DISTRIBUTED SYSTEMS / BACKEND",
    highlights: [
      "In a three-node kind cluster on GitHub Actions, lease recovery completed before Kubernetes reported the paused node’s readiness as unknown.",
      "A separate load test ran 2,256 synthetic tasks. Kubernetes scaled the worker deployment from two ready pods to five and back to two.",
      "The Go engine runs in a browser worker for the demo. Its in-memory state resets when the tab closes.",
    ],
    image: "/images/projects/nexusflow.png",
  },
  "wildlife-threat-detection": {
    category: "AI / COMPUTER VISION",
    situation:
      "Camouflaged animals can disappear into dense forest environments, making surveillance footage difficult to interpret and continuous monitoring challenging.",
    solution:
      "Combines camouflage segmentation, object detection, multi-object tracking, movement analysis, and depth estimation to support wildlife monitoring and potential risk-event detection.",
    highlights: [
      "Camouflage-aware image segmentation",
      "YOLOv8 detection and DeepSORT tracking",
      "Optical flow and depth estimation",
    ],
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1400&q=85",
  },

  "ai-communication-copilot": {
    category: "GENERATIVE AI / BACKEND",
    situation:
      "Enterprise communication is repetitive, but unstructured AI automation can produce inconsistent responses, unsupported claims, and limited visibility into how outputs are generated.",
    solution:
      "Structures AI-assisted communication around prompt orchestration, context retrieval, guardrails, response streaming, and observability.",
    highlights: [
      "Retrieval-augmented generation",
      "Six-stage prompt orchestration",
      "Guardrails and response observability",
    ],
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85",
  },

  "hiring-assessment-platform": {
    category: "FULL-STACK / SYSTEM DESIGN",
    situation:
      "Hiring teams need consistent candidate assessments while managing permissions, question changes, evaluation workflows, and reporting across organizations.",
    solution:
      "A multi-tenant assessment platform with authentication, role-based access control, question versioning, candidate evaluation, analytics, and PDF reporting.",
    highlights: [
      "Multi-tenant application architecture",
      "JWT authentication and RBAC",
      "Immutable question versions, assessment scoring and PDF reports",
      "Playwright checks tenant isolation, candidate submission and manual grading.",
    ],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85",
  },

  "churn-prediction": {
    category: "MACHINE LEARNING / ANALYTICS",
    situation:
      "Customer disengagement can go unnoticed until retention becomes difficult. Historical customer data can help identify patterns associated with churn.",
    solution:
      "Builds a machine-learning workflow using data preprocessing, feature engineering, and Random Forest classification to estimate customer churn risk.",
    highlights: [
      "Data cleaning and preprocessing",
      "Feature engineering",
      "Random Forest classification",
    ],
    image: "/images/projects/churniq-dashboard.png",
  },
};

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4 shrink-0"
    >
      {diagonal ? (
        <path
          d="M7 17 17 7M8 7h9v9"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M5 12h14m-6-6 6 6-6 6"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

function WorkflowPreview({ steps }: { steps: string[] }) {
  const visibleSteps = steps.slice(0, 4);

  return (
    <div className="mt-6 rounded-2xl border border-cyan-300/[0.14] bg-[#0b1220]/75 p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-200/75">
          How it works
        </p>
        <span className="font-mono text-[9px] tracking-wider text-white/30">
          {String(steps.length).padStart(2, "0")} STAGES
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {visibleSteps.map((step, stepIndex) => (
          <div key={`${stepIndex}-${step}`} className="flex items-center gap-2">
            <div className="max-w-[190px] rounded-lg border border-white/[0.10] bg-white/[0.035] px-3 py-2">
              <span className="mb-1 block font-mono text-[9px] text-cyan-300/70">
                {String(stepIndex + 1).padStart(2, "0")}
              </span>
              <span className="block text-xs leading-5 text-white/80">{step}</span>
            </div>
            {stepIndex < visibleSteps.length - 1 && (
              <span aria-hidden="true" className="text-cyan-300/50">→</span>
            )}
          </div>
        ))}
        {steps.length > visibleSteps.length && (
          <span className="rounded-lg border border-dashed border-white/15 px-3 py-2 font-mono text-[10px] text-white/45">
            +{steps.length - visibleSteps.length} {steps.length - visibleSteps.length === 1 ? "stage" : "stages"}
          </span>
        )}
      </div>
      <p className="mt-3 text-[11px] leading-5 text-white/40">
        A simplified view of the project's processing flow. Open technical details for the full pipeline.
      </p>
    </div>
  );
}

function ProjectVisual({
  image,
  title,
  index,
}: {
  image: string;
  title: string;
  index: number;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="group/visual relative min-h-[280px] overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0b0d12] sm:min-h-[340px] lg:min-h-[390px]">
      {!imageFailed && (
        <img
          src={image}
          alt={title}
          loading="lazy"
          onError={() => setImageFailed(true)}
          className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-700 ease-out group-hover/visual:scale-[1.045] group-hover/visual:opacity-85"
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-[#080a0f] via-[#080a0f]/15 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#080a0f]/25 to-transparent" />

      <div className="absolute left-5 top-5 sm:left-6 sm:top-6">
        <span className="font-mono text-[11px] tracking-[0.18em] text-white/75">
          SELECTED WORK / {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7">
        <div className="mb-4 h-px w-9 bg-cyan-300/90 transition-all duration-300 group-hover/visual:w-16" />

        <h3 className="max-w-lg text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl">
          {title}
        </h3>
      </div>
    </div>
  );
}

export default function Projects() {
  const [expandedProject, setExpandedProject] = useState<string | null>(
    null
  );
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id.startsWith("project-")) return;
    const card = document.getElementById(id);
    if (!card) return;

    // Late fonts and styles can change the height of the sections above us.
    const controller = new AbortController();
    const { signal } = controller;
    const stop = () => controller.abort();
    for (const event of ["wheel", "touchstart", "pointerdown", "keydown"]) {
      window.addEventListener(event, stop, { signal, once: true, passive: true });
    }
    const align = () => {
      if (!signal.aborted && window.location.hash === "#" + id) {
        card.scrollIntoView({ behavior: "instant" });
      }
    };
    align();
    const onLoad = async () => {
      await document.fonts.ready;
      requestAnimationFrame(() => {
        align();
        stop();
      });
    };
    if (document.readyState === "complete") void onLoad();
    else window.addEventListener("load", onLoad, { signal, once: true });
    return stop;
  }, []);

  const [certificateOpen, setCertificateOpen] = useState(false);

  return (
    <section
      id="projects"
      className="relative px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:mb-16 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.23em] text-cyan-400">
              Selected work
            </p>

            <h2 className="text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Engineering with
              <span className="block text-white/40">purpose.</span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
              Practical problems. Thoughtful engineering. Systems designed
              around the way people actually work.
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-white/45">
            <span className="h-px w-8 bg-white/25" />
            {String(projects.length).padStart(2, "0")} projects
          </div>
        </div>

        <div className="space-y-6">
          {projects.map((project, index) => {
            const story = projectStories[project.slug];

            if (!story) return null;

            const workflow = project.pipeline ??
              (project.slug === "hiring-assessment-platform"
                ? [
                    "Organization setup",
                    "JWT authentication & RBAC",
                    "Question bank & versioning",
                    "Assessment generation",
                    "Candidate evaluation",
                    "Manual review",
                    "Analytics & PDF reporting",
                  ]
                : []);

            const expanded = expandedProject === project.slug;

            return (
              <article
                key={project.slug}
                id={`project-${project.slug}`}
                className="rounded-3xl border border-white/[0.09] bg-white/[0.02] p-3 transition-colors duration-300 hover:border-white/[0.17] sm:p-5 lg:p-6"
              >
                <div className="grid items-center gap-6 lg:grid-cols-[1fr_0.92fr] lg:gap-9">
                  {project.slug === "sentinel" ? (
                    <figure className="order-last lg:order-first min-w-0 overflow-hidden rounded-2xl border border-cyan-300/15 bg-[#0b1220]">
                      <img src={story.image} alt="Sentinel recorded process trace with three alerts and one resolved incident" className="block w-full" />
                      <figcaption className="border-t border-white/10 p-4 text-sm leading-6 text-slate-300">
                        <strong className="text-cyan-300">Recorded investigation.</strong>{" "}
                        Explore a sanitized local capture. The public page has no access to a live kernel.
                        <a className="block mt-3 text-cyan-300 underline underline-offset-4" href="https://github.com/sachinpullakat/sentinel/blob/main/CASE_STUDIES.md" target="_blank" rel="noreferrer">Read the engineering case studies ↗</a>
                      </figcaption>
                    </figure>
                  ) : project.slug === "nexusflow" ? (
                    <figure className="order-last lg:order-first min-w-0 overflow-hidden rounded-2xl border border-cyan-300/15 bg-[#0b1220]">
                      <img src={story.image} alt="NexusFlow order graph with all four tasks complete and two sync attempts" className="block w-full" />
                      <figcaption className="border-t border-white/10 p-4 text-sm leading-6 text-slate-300">
                        <strong className="text-cyan-300">Explore the recording or run it in your browser.</strong>{" "}
                        Select “Run live in browser” to watch the Go engine recover a lost lease and retry sync. The sample runs locally in WebAssembly without a database.
                      </figcaption>
                    </figure>
                  ) : (
                  <ProjectVisual
                    image={story.image}
                    title={project.name}
                    index={index}
                  />
                  )}

                  <div className="flex min-w-0 flex-col py-3 sm:px-2 lg:py-5">
                    <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.19em] text-cyan-400 sm:text-xs">
                      {story.category}
                    </p>

                    <h3 className="text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl">
                      {project.name}
                    </h3>

                    <div className="mt-6">
                      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">
                        The challenge
                      </p>

                      <p className="text-sm leading-7 text-white/65">
                        {story.situation ?? project.problem}
                      </p>
                    </div>

                    <div className="mt-5">
                      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">
                        The approach
                      </p>

                      <p className="text-sm leading-7 text-white/80">
                        {story.solution ?? project.built}
                      </p>
                    </div>

                    {workflow.length > 0 && <WorkflowPreview steps={workflow} />}

                    {project.result && (
                      <div className="mt-5 flex flex-wrap items-center gap-2">
                        <span className="text-lg font-semibold tracking-tight text-white">
                          {project.result}
                        </span>

                        {project.slug === "nexusflow" && (
                          <a className="text-sm text-cyan-300 underline underline-offset-4" href="https://github.com/sachinpullakat/nexusflow/actions/runs/50982684445" target="_blank" rel="noreferrer">
                            Kubernetes test on GitHub Actions ↗
                          </a>
                        )}
                        {project.resultConfidence === "VERIFIED" && (
                          <span className="rounded-full border border-emerald-400/20 px-2 py-1 text-[9px] font-medium uppercase tracking-wider text-emerald-300">
                            Verified
                          </span>
                        )}

                        {project.resultConfidence === "ESTIMATE" && (
                          <span className="rounded-full border border-amber-400/20 px-2 py-1 text-[9px] font-medium uppercase tracking-wider text-amber-300">
                            Reported
                          </span>
                        )}
                      </div>
                    )}


                    {project.slug === "wildlife-threat-detection" && (
                      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-300/20 bg-gradient-to-br from-slate-200/[0.10] via-white/[0.04] to-slate-400/[0.08] p-4 sm:p-5">
                        <div className="flex flex-wrap items-center gap-3">
                          <div
                            aria-hidden="true"
                            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-slate-200/40 bg-gradient-to-br from-slate-100 via-slate-300 to-slate-500 text-2xl shadow-[0_0_24px_rgba(203,213,225,0.18)]"
                          >
                            🥈
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-200/65">
                              Award-winning project
                            </p>
                            <p className="mt-1 text-base font-semibold text-white sm:text-lg">
                              2nd Place — Project Exhibition 2026–27
                            </p>
                            <p className="mt-1 text-xs leading-5 text-white/55">
                              K. S. Institute of Technology · 31 October 2026
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setCertificateOpen(true)}
                          aria-label="View second-place award certificate"
                          className="group/certificate mt-4 flex w-full items-center gap-3 rounded-xl border border-white/10 bg-black/20 p-2 text-left transition hover:border-slate-200/40 hover:bg-black/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                        >
                          <img
                            src="/images/awards/wildlife-second-place-certificate.jpg"
                            alt="Certificate of appreciation confirming second place for the Camouflage-Aware AI Wildlife Threat Detection project"
                            loading="lazy"
                            className="h-20 w-28 shrink-0 rounded-lg object-cover object-center transition duration-300 group-hover/certificate:scale-[1.02] sm:h-24 sm:w-36"
                          />
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-medium text-white">
                              View award certificate
                            </span>
                            <span className="mt-1 block text-xs leading-5 text-white/50">
                              Open the original certificate
                            </span>
                          </span>
                          <span aria-hidden="true" className="pr-2 text-lg text-slate-200/70 transition group-hover/certificate:translate-x-1">
                            ↗
                          </span>
                        </button>
                      </div>
                    )}

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.slice(0, ["sentinel", "nexusflow", "hiring-assessment-platform"].includes(project.slug) ? project.stack.length : 6).map((technology) => (
                        <span
                          key={technology}
                          className="inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.035] py-1 pl-1 pr-3 text-[11px] text-white/70 transition-colors hover:border-cyan-300/25 hover:text-white"
                        >
                          <TechIcon name={technology} compact />
                          {technology}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/[0.09] pt-5">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                        >
                          Source code
                          <ArrowIcon diagonal />
                        </a>
                      )}

                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-medium text-cyan-300 transition-colors hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                        >
                          {project.slug === "sentinel" ? "Recorded demo" : project.slug === "nexusflow" ? "Browser demo" : "Live demo"}
                          <ArrowIcon diagonal />
                        </a>
                      )}

                      <button
                        type="button"
                        aria-expanded={expanded}
                        onClick={() =>
                          setExpandedProject(
                            expanded ? null : project.slug
                          )
                        }
                        className="ml-auto inline-flex items-center gap-2 rounded-lg py-2 text-xs font-medium text-white/55 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                      >
                        {expanded ? "Close details" : "Technical details"}

                        <span
                          aria-hidden="true"
                          className={`inline-block transition-transform duration-200 ${
                            expanded ? "rotate-180" : ""
                          }`}
                        >
                          ↓
                        </span>
                      </button>
                    </div>
                  </div>
                </div>

                {expanded && (
                  <div className="mt-6 grid gap-8 border-t border-white/[0.09] px-2 py-6 sm:grid-cols-2 sm:px-3">
                    <div>
                      <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">
                        Engineering highlights
                      </p>

                      <ul className="space-y-3">
                        {story.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-3 text-sm leading-6 text-white/70"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">
                        Technology stack
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((technology) => (
                          <span
                            key={technology}
                            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.025] py-1.5 pl-1.5 pr-3 text-xs text-white/70"
                          >
                            <TechIcon name={technology} compact />
                            {technology}
                          </span>
                        ))}
                      </div>

                      {workflow.length > 0 && (
                        <div className="mt-6">
                          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">
                            Workflow
                          </p>

                          <ol className="space-y-3">
                            {workflow.map((step, stepIndex) => (
                              <li
                                key={`${project.slug}-${step}`}
                                className="flex items-start gap-3 text-sm leading-6 text-white/65"
                              >
                                <span className="font-mono text-xs text-cyan-400/80">
                                  {String(stepIndex + 1).padStart(2, "0")}
                                </span>

                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {certificateOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Second-place award certificate"
        >
          <button
            type="button"
            onClick={() => setCertificateOpen(false)}
            aria-label="Close certificate"
            className="absolute right-4 top-4 z-10 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            Close ✕
          </button>
          <img
            src="/images/awards/wildlife-second-place-certificate.jpg"
            alt="Original KS Institute of Technology certificate of appreciation awarding second place to the Camouflage-Aware AI Wildlife Threat Detection project"
            className="max-h-[88vh] max-w-full rounded-xl object-contain shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}
