
export type Project = {
  slug: string;
  name: string;
  problem: string;
  built: string;
  stack: string[];
  pipeline?: string[];
  result?: string;
  resultConfidence?: "VERIFIED" | "ESTIMATE";
  github?: string;
  demo?: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "sentinel",
    name: "Sentinel — eBPF Runtime Security Engine",
    problem: "How can a security monitor keep evidence when PostgreSQL stops responding, without stalling a Linux workload?",
    built: "I used eBPF to trace process, file and loopback network activity. A Go pipeline correlates events in bounded histories and writes checksummed batches to disk for replay into PostgreSQL.",
    stack: ["C", "Go", "eBPF", "Linux", "Kubernetes", "PostgreSQL", "Docker"],
    pipeline: ["Trace Linux events", "Correlate activity", "Buffer to disk", "Replay safely"],
    result: "450,006 events persisted in a controlled run. P95 from kernel timestamp to rule evaluation was 461 µs, excluding persistence.",
    resultConfidence: "VERIFIED",
    github: "https://github.com/sachinpullakat/sentinel",
    demo: "https://sentinel-runtime-security.vercel.app/",
    featured: true,
  },
  {
    slug: "nexusflow",
    name: "NexusFlow — Distributed Workflow Engine",
    problem: "If a worker disappears halfway through an order, another worker must finish the job without letting a late result overwrite the recovery.",
    built: "I built a Go DAG scheduler with idempotent submissions and at-least-once execution. Workers claim work directly in PostgreSQL with SKIP LOCKED and renew six-second leases. Only the current worker and attempt can commit a result.",
    stack: ["Go", "PostgreSQL", "REST APIs", "Kubernetes", "Docker", "Prometheus", "Grafana", "OpenTelemetry", "Next.js", "WebAssembly"],
    pipeline: ["Validate dependencies", "Lease ready tasks", "Run in parallel", "Retry expired leases", "Commit results"],
    result: "4 interrupted tasks recovered on a second node. All 8 finished in 24.1 seconds.",
    resultConfidence: "VERIFIED",
    github: "https://github.com/sachinpullakat/nexusflow",
    demo: "https://public-demo-orcin.vercel.app/",
    featured: true,
  },

  {
    slug: "wildlife-threat-detection",
    name: "Camouflage-Aware AI Wildlife Threat Detection",
    problem:
      "Camouflaged animals can blend into forest backgrounds, making them difficult to detect with conventional object detection alone. Wildlife monitoring systems need to combine visual understanding, temporal tracking, movement analysis, and depth estimation to assess potential threats.",
    built:
      "An end-to-end computer vision pipeline combining camouflage segmentation, object detection, multi-object tracking, movement analysis, and monocular depth estimation. The architecture connects these components to support threat-level flagging for wildlife monitoring and human-wildlife conflict prevention.",
    stack: [
      "U-Net",
      "YOLOv8",
      "DeepSORT",
      "Optical Flow",
      "ZoeDepth",
      "Python",
      "OpenCV",
    ],
    pipeline: [
      "Input video",
      "U-Net — camouflage-aware segmentation",
      "YOLOv8 — object detection",
      "DeepSORT — cross-frame object tracking",
      "Optical flow — movement analysis",
      "ZoeDepth — monocular depth estimation",
      "Threat-level flagging",
    ],
    github:
      "https://github.com/sachinpullakat/camouflage-aware-wildlife-detection",
    featured: true,
  },

  {
    slug: "ai-communication-copilot",
    name: "Enterprise AI Communication Copilot",
    problem:
      "Enterprise email communication is repetitive and error-prone to automate safely. Basic LLM integrations can produce unreliable outputs without context retrieval, guardrails, and observability.",
    built:
      "The six-stage pipeline ranks reference text by term frequency and cosine similarity, screens input for threats and critiques email drafts before streaming replies.",
    stack: [
      "Node.js",
      "Express",
      "Claude API",
      "Cosine similarity",
      "Prompt Orchestration",
      "Streaming",
    ],
    pipeline: [
      "User request",
      "API layer",
      "Six-stage prompt orchestration",
      "Term-based retrieval",
      "Claude API",
      "Guardrails and self-evaluation",
      "Streamed response",
      "Analytics and observability",
    ],
    github:
      "https://github.com/sachinpullakat/ai-communication-copilot",
    featured: true,
  },

  {
    slug: "hiring-assessment-platform",
    name: "Enterprise Hiring Assessment Platform",
    problem:
      "Hiring teams need multi-tenant assessment tooling with robust access control and auditability, rather than a basic single-tenant CRUD application.",
    built:
      "A full-stack multi-tenant hiring assessment platform with JWT authentication, role-based access control, immutable question versioning, automated assessment generation, candidate evaluation, manual review, analytics, and PDF reporting.",
    stack: [
      "TypeScript",
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "Playwright",
      "JWT",
      "RBAC",
      "REST APIs",
    ],
    result: "726 tests passed in GitHub Actions · 647 API, 40 frontend and 39 Playwright",
    resultConfidence: "VERIFIED",
    github: "https://github.com/sachinpullakat/project",
    featured: true,
  },

  {
    slug: "churn-prediction",
    name: "ChurnIQ — Customer Churn Prediction & Retention Analytics",
    problem:
      "Customer churn is difficult to anticipate from historical behavior. Businesses need to identify at-risk customers and understand how prediction thresholds affect retention decisions.",
    built:
      "Developed and deployed an interactive churn analytics dashboard powered by a Random Forest classifier. Includes customer segmentation, probability-based risk predictions, retention insights, and a Threshold Optimization Lab with ROC curves, precision-recall analysis, confusion matrices, and threshold-based evaluation. Evaluated on a held-out test set of 1,407 records.",
    stack: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "Random Forest",
      "Streamlit",
      "Matplotlib",
      "Seaborn",
    ],
    pipeline: [
      "Customer data",
      "Data preprocessing",
      "Feature engineering",
      "Random Forest classifier",
      "Churn probability prediction",
      "Threshold evaluation",
      "Customer risk analysis",
      "Retention insights",
    ],
    result: "78.5% accuracy · 81.2% ROC-AUC",
    resultConfidence: "VERIFIED",
    github: "https://github.com/sachinpullakat/Churn-project",
    demo:
      "https://churn-project-ef77w3gddbxyleixgerchn.streamlit.app/",
    featured: true,
  },
];
