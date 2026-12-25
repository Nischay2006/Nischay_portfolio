import type { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    slug: "multimodal-hinglish-deepfake-generation",
    title: "Multi-Modal Hinglish Deepfake Generation",
    shortTitle: "Hinglish Multimodal AI",
    category: "Generative AI | Multimodal AI | Deep Learning",
    domain: "ai",
    duration: "August 2026 – October 2026",
    description:
      "End-to-end multimodal AI pipeline that transforms a reference video and a new Hinglish sentence into synthesized speech matching the reference speaker's voice with synchronized lip movements.",
    technologies: [
      "Python",
      "PyTorch",
      "IndicF5",
      "MuseTalk",
      "Whisper Large-v3-Turbo",
      "Gemini 2.5 Flash",
      "Llama 3",
      "FFmpeg",
      "OpenCV",
      "Torchaudio",
      "Vocos",
      "NumPy",
    ],
    keyMetrics: [
      "12-component modular pipeline",
      "Audio duration reduced ~22s → 8.46s",
      "Evaluated on 10 video clips (6–10s)",
    ],
    githubUrl: "https://github.com/Nischay2006/DeepFake_Generation_Model",
    githubNote: "Public GitHub Repository",
    caseStudy: {
      problemStatement:
        "Code-mixed Hinglish (Hindi written in Roman script combined with English vocabulary) breaks standard monolingual text-to-speech and lip-sync pipelines. Romanized Hindi causes phonetic mispronunciations in Indic TTS models, while mismatched audio lengths degrade facial alignment.",
      overview:
        "Designed and implemented a 12-component multimodal synthesis pipeline taking a short reference video and a target Hinglish sentence, transcribing speaker reference audio, normalizing Romanized Hindi to Devanagari while keeping English words intact, synthesizing target speech in the reference speaker's voice via IndicF5, and driving frame-accurate lip synchronization with MuseTalk.",
      highlights: [
        "Built a 12-component processing pipeline across audio extraction, ASR, LLM text refinement, zero-shot voice cloning, and lip-sync synthesis.",
        "Integrated Whisper Large-v3-Turbo, Gemini 2.5 Flash, Llama 3, IndicF5, Vocos, and MuseTalk into a cohesive workflow.",
        "Engineered LLM-based Hinglish text refinement converting Romanized Hindi into Devanagari while preserving embedded English words.",
        "Investigated and resolved an IndicF5 text-length estimation bug caused by UTF-8 byte length versus true character count.",
        "On a 221-character Hinglish input, eliminated an unnecessary two-chunk split, reducing generated audio duration from ~22 seconds to 8.46 seconds for a 10.13-second target video.",
        "Evaluated pipeline stability and output alignment across 10 short video samples (6–10 seconds each).",
      ],
      pipeline: [
        {
          id: "input",
          step: "01",
          title: "Reference Video + Hinglish Text",
          subtitle: "Pipeline Inputs",
          details:
            "Accepts a 6–10 second speaker reference video clip alongside the target code-mixed Hinglish sentence.",
          technologies: ["Python"],
          status: "implemented",
        },
        {
          id: "preprocess",
          step: "02",
          title: "Audio/Video Preprocessing",
          subtitle: "Media Normalization",
          details:
            "Extracts clean reference audio tracks, normalizes sample rates, and prepares video frames for downstream facial landmarks and synthesis.",
          technologies: ["FFmpeg", "OpenCV", "Torchaudio"],
          status: "implemented",
        },
        {
          id: "whisper",
          step: "03",
          title: "Whisper Transcription",
          subtitle: "Reference Prompt Alignment",
          details:
            "Transcribes the reference speaker audio using Whisper Large-v3-Turbo to supply accurate reference text conditioning for zero-shot voice cloning.",
          technologies: ["Whisper Large-v3-Turbo", "PyTorch"],
          status: "implemented",
        },
        {
          id: "refinement",
          step: "04",
          title: "LLM-Based Text Refinement",
          subtitle: "Hinglish Normalization",
          details:
            "Uses Gemini 2.5 Flash / Llama 3 prompting to convert Romanized Hindi words into accurate Devanagari script while preserving English terms verbatim.",
          technologies: ["Gemini 2.5 Flash", "Llama 3"],
          status: "implemented",
        },
        {
          id: "indicf5",
          step: "05",
          title: "IndicF5 Voice Generation",
          subtitle: "Zero-Shot Speech Synthesis",
          details:
            "Synthesizes natural Hinglish speech matching the reference speaker's acoustic timbre, reconstructed into waveform audio via Vocos with patched character-count chunking.",
          technologies: ["IndicF5", "Vocos", "NumPy"],
          status: "implemented",
        },
        {
          id: "musetalk",
          step: "06",
          title: "MuseTalk Lip Synchronization",
          subtitle: "Audio-Driven Facial Synthesis",
          details:
            "Aligns mouth region kinematics in the reference video frames to the generated speech waveform for natural temporal lip movement.",
          technologies: ["MuseTalk", "PyTorch", "OpenCV"],
          status: "implemented",
        },
        {
          id: "assembly",
          step: "07",
          title: "Final Audio-Video Assembly",
          subtitle: "Muxing & Encoding",
          details:
            "Combines synchronized video frames with generated speech audio and encodes the output container.",
          technologies: ["FFmpeg"],
          status: "implemented",
        },
        {
          id: "output",
          step: "08",
          title: "Generated Hinglish Video",
          subtitle: "Synthesized Output",
          details:
            "Produces the final lip-synced Hinglish video clip, clearly tagged as AI-modified synthetic media.",
          technologies: ["MP4 Output"],
          status: "implemented",
        },
      ],
      modelExplanations: [
        {
          name: "Whisper Large-v3-Turbo",
          role: "Automatic Speech Recognition",
          detail:
            "Generates a high-accuracy transcription of the reference speaker clip required as conditioning context for zero-shot voice cloning.",
        },
        {
          name: "Gemini 2.5 Flash & Llama 3",
          role: "Code-Mixed Text Refinement",
          detail:
            "Normalizes noisy Romanized Hinglish inputs into structured Devanagari + English text without translating or altering English domain words.",
        },
        {
          name: "IndicF5 + Vocos",
          role: "Zero-Shot Voice Cloning & Neural Vocoding",
          detail:
            "Flow-matching TTS tailored for Indian languages that clones speaker voice characteristics from short reference audio and converts mel/latent features to waveform via Vocos.",
        },
        {
          name: "MuseTalk",
          role: "Real-Time Lip Synchronization",
          detail:
            "Audio-conditioned latent-space inpainting network that drives accurate lip and lower-face motion over the reference video frames.",
        },
      ],
      textRefinementApproach: {
        summary:
          "Romanized Hindi has inconsistent spelling across users (e.g., 'karna', 'krna'), whereas IndicF5 expects Devanagari phonetics for Hindi words and Latin script for English words.",
        exampleInput: "Aaj hum system design aur API scaling ke baare mein baat karenge.",
        exampleOutput: "आज हम system design और API scaling के बारे में बात करेंगे।",
        rules: [
          "Transliterate Romanized Hindi words to standard Devanagari script.",
          "Preserve English technical terms, acronyms, and nouns in Latin script.",
          "Maintain natural punctuation and pause markers for prosody control.",
        ],
      },
      technicalChallenge: {
        title: "IndicF5 UTF-8 Byte-Length vs Character-Count Chunking Bug",
        rootCause:
          "Devanagari characters occupy 3 bytes per character in UTF-8 encoding. IndicF5's text-length estimator measured byte length instead of actual Unicode character count, causing a 221-character Hinglish string to exceed the single-chunk threshold and trigger an unnecessary two-chunk split with duplicated/stretched pacing.",
        fix: "Audited the chunking logic and patched length estimation to measure true Unicode character length rather than UTF-8 byte count, preventing premature splitting and restoring natural speech cadence.",
        metrics: [
          {
            label: "Input Length Evaluated",
            before: "221 chars (miscounted as >600 bytes)",
            after: "221 Unicode characters",
          },
          {
            label: "Chunking Behavior",
            before: "Unnecessary 2-chunk split",
            after: "Single unified synthesis pass",
          },
          {
            label: "Generated Audio Duration (10.13s video)",
            before: "~22.00 seconds",
            after: "8.46 seconds",
          },
        ],
      },
      evaluationMethodology: {
        summary:
          "The end-to-end 12-component pipeline was tested across 10 curated reference video samples ranging from 6 to 10 seconds in duration.",
        metrics: [
          "Verified transcription consistency of reference clips via Whisper Large-v3-Turbo.",
          "Audited Hinglish transliteration fidelity (Devanagari Hindi + preserved English vocabulary).",
          "Measured generated speech duration alignment against target clip length (e.g., 8.46s generated audio for a 10.13s reference video).",
          "Inspected visual frame continuity and lip-audio synchronization across all 10 sample clips.",
        ],
      },
      implementedVsProposed: {
        implemented: [
          "12-component sequential pipeline linking FFmpeg/OpenCV preprocessing, Whisper transcription, LLM refinement, IndicF5 voice synthesis, Vocos decoding, and MuseTalk lip-sync.",
          "Prompt-driven Romanized Hindi to Devanagari + preserved English refinement using Gemini 2.5 Flash / Llama 3.",
          "UTF-8 byte-count vs character-count fix in IndicF5 text chunking.",
          "End-to-end evaluation on 10 short (6–10s) reference video clips.",
        ],
        proposed: [
          "Automated objective lip-sync scoring metrics (e.g., SyncNet LSE-D / LSE-C) integrated into CI evaluation.",
          "Batch GPU inference queue and WebSocket streaming preview for long-form multi-speaker videos.",
          "Embedded C2PA / cryptographic provenance watermarking on generated outputs.",
        ],
      },
      ethicalNote:
        "Responsible AI Notice: Synthetic voice and facial video generation should strictly be executed using authorized reference material with explicit speaker consent. All generated media outputs must be clearly labeled and identified as AI-modified.",
      previewCaption:
        "Interactive architecture schematic illustrating the implemented 12-component multimodal pipeline and IndicF5 bug-fix telemetry.",
    },
  },
  {
    slug: "examsphere-exam-management-system",
    title: "ExamSphere — Exam Management System",
    shortTitle: "ExamSphere",
    category: "Full-Stack Development | Software Engineering",
    domain: "fullstack",
    duration: "September 2026 – November 2026",
    description:
      "Full-stack university examination management platform streamlining exam scheduling, clash detection, room and seating allocation, faculty invigilation duties, attendance verification, and UFM incident tracking.",
    technologies: ["React", "Node.js", "Express.js", "EmailJS"],
    keyMetrics: [
      "10 functional application modules",
      "40 test cases · 100% pass rate",
      "Max 4 duty cap & clash detection",
    ],
    githubUrl: "https://github.com/Nischay2006/ExamSphere",
    githubNote: "Public GitHub Repository",
    caseStudy: {
      problemStatement:
        "University examination cells often rely on fragmented spreadsheets for scheduling, seating plans, faculty invigilation rosters, and day-of-exam incident logging—leading to student timetable clashes, faculty double-bookings, uneven duty distribution, and delayed notifications.",
      overview:
        "ExamSphere unifies university examination operations into a 10-module full-stack web platform built with React, Node.js, and Express.js, paired with EmailJS for automated stakeholder alerts. The system enforces scheduling integrity, fair invigilation caps, attendance verification, and structured UFM incident reporting.",
      highlights: [
        "Engineered 10 cohesive functional modules covering scheduling through post-exam analytics.",
        "Implemented examination scheduling with automated duplicate detection and student timetable clash prevention.",
        "Built smart room and seat allocation workflows mapped to capacity constraints.",
        "Enforced faculty duty rules preventing double-booking and capping assignments at a maximum of 4 duties per faculty member.",
        "Added camera-based student attendance verification and UFM incident reporting with unique case IDs.",
        "Integrated EmailJS notification workflows for students and faculty invigilators.",
        "Validated across 40 structured test cases spanning all 10 modules with a 100% pass rate.",
      ],
      architectureLayers: [
        {
          id: "frontend",
          layer: "Layer 01",
          title: "React Frontend",
          description:
            "Role-aware web interface for exam administrators, faculty members, invigilators, and students.",
          items: [
            "Admin Scheduling & Seating Console",
            "Faculty Portal & Doubt Resolution",
            "Invigilator Attendance & UFM UI",
            "Analytics & Reports Views",
          ],
        },
        {
          id: "backend",
          layer: "Layer 02",
          title: "Express.js / Node.js Backend",
          description:
            "Central server runtime handling request routing, business rule enforcement, and validation checks.",
          items: [
            "Role-Based Access Control",
            "Clash & Duplicate Detection Engine",
            "Duty Cap Constraint Validator (Max 4)",
            "Unique UFM Case ID Generator",
          ],
        },
        {
          id: "api",
          layer: "Layer 03",
          title: "REST API Layer",
          description:
            "Structured HTTP endpoints connecting frontend workflows with backend controllers.",
          items: [
            "CSV Ingestion Endpoints",
            "Schedule & Allocation Routes",
            "Attendance & UFM Submission APIs",
            "Reporting Endpoints",
          ],
        },
        {
          id: "modules",
          layer: "Layer 04",
          title: "Application Modules",
          description:
            "Ten domain-isolated modules encapsulating examination lifecycle workflows.",
          items: [
            "Scheduling & Seating",
            "Duty Allocation",
            "Attendance & UFM",
            "Doubt Resolution & Analytics",
          ],
        },
        {
          id: "services",
          layer: "Layer 05",
          title: "Data & Notification Services",
          description:
            "Application data persistence layer and EmailJS dispatch pipelines for alerts.",
          items: [
            "Master Data & Exam Records",
            "EmailJS Student Notifications",
            "EmailJS Invigilator Duty Alerts",
            "Audit & Incident Logs",
          ],
        },
      ],
      modules: [
        {
          id: "auth",
          title: "Authentication & Role-Based Access Control",
          description:
            "Segregated access scopes for Examination Cell Admins, Faculty, Invigilators, and Students.",
        },
        {
          id: "master-data",
          title: "Master Data Management & CSV Ingestion",
          description:
            "Bulk upload and validation of student rosters, course enrollments, room capacities, and faculty directories.",
        },
        {
          id: "scheduling",
          title: "Examination Scheduling",
          description:
            "Creates exam timetables with automated duplicate entry checks and student clash detection.",
        },
        {
          id: "seating",
          title: "Smart Room & Seat Allocation",
          description:
            "Assigns students to rooms and numbered seats cleanly based on hall capacity and exam slots.",
        },
        {
          id: "duty",
          title: "Faculty Duty & Workload Management",
          description:
            "Allocates invigilation duties while preventing overlapping slot double-bookings and enforcing a max-4 duty limit.",
        },
        {
          id: "faculty-portal",
          title: "Faculty Portal & Doubt Resolution",
          description:
            "Dedicated interface for faculty to view assigned duties and resolve examination-related queries.",
        },
        {
          id: "invigilator",
          title: "Invigilator Portal & Attendance",
          description:
            "Supports exam-day room verification including camera-based student attendance verification.",
        },
        {
          id: "ufm",
          title: "UFM Incident Management",
          description:
            "Logs Unfair Means (UFM) cases during examinations with automatically generated unique case IDs.",
        },
        {
          id: "notifications",
          title: "Notification & Alert System",
          description:
            "Dispatches schedule updates and invigilation duty notifications via EmailJS.",
        },
        {
          id: "analytics",
          title: "Analytics & Reports",
          description:
            "Summarizes room utilization, duty distributions, attendance compliance, and incident logs.",
        },
      ],
      validationSummary: {
        totalTestCases: 40,
        modulesCovered: 10,
        passRate: "100%",
        note: "Validated end-to-end across all 10 application modules including clash detection, max-4 duty enforcement, attendance capture, and UFM case ID generation.",
      },
      previewCaption:
        "Illustrative UI Preview Mockup — interactive simulation of ExamSphere workflows (not actual production screenshots).",
    },
  },
  {
    slug: "smartspot-smart-parking-app",
    title: "SmartSpot — Smart Parking Mobile Application",
    shortTitle: "SmartSpot",
    category: "Android Development | Mobile Application | Full Stack",
    domain: "android",
    duration: "January 2026 – March 2026",
    description:
      "Android smart parking application allowing drivers to view real-time parking slot availability with red/green status indicators, reserve spots in advance, and confirm entry via QR codes.",
    technologies: ["Java", "XML", "MySQL", "Node.js", "XAMPP"],
    keyMetrics: [
      "Real-time red/green slot grid",
      "QR-based booking confirmation",
      "Java + Node.js + MySQL stack",
    ],
    githubUrl: "https://github.com/Nischay2006/SmartSpot",
    githubNote: "Public GitHub Repository",
    caseStudy: {
      problemStatement:
        "Urban commuters and campus visitors frequently waste time circling parking facilities without knowing whether spots are free. Manual entry ticketing offers no advance slot reservation or live occupancy visibility.",
      overview:
        "SmartSpot bridges an intuitive native Android client (built in Java and XML) with a Node.js backend and MySQL database (hosted via XAMPP). Users inspect live slot availability before arrival, reserve a slot with start and end times, and receive a QR-based booking confirmation.",
      highlights: [
        "Built native Android application screens in Java and XML inside Android Studio.",
        "Implemented real-time parking slot availability grid with clear red (occupied/reserved) and green (available) visual indicators.",
        "Added parking slot reservation with booking start and end time management.",
        "Implemented QR-based booking confirmation for frictionless verification at arrival.",
        "Connected the mobile app to a Node.js backend API backed by a MySQL database via XAMPP.",
      ],
      architectureLayers: [
        {
          id: "android",
          layer: "Client Tier",
          title: "Android Frontend (Java + XML)",
          description:
            "Native mobile screens for browsing parking zones, inspecting live slot status, selecting booking windows, and displaying QR passes.",
          items: [
            "Live Red/Green Slot Map UI",
            "Start & End Time Picker",
            "Active Reservation Timer",
            "QR Code Confirmation Screen",
          ],
        },
        {
          id: "nodejs",
          layer: "API Tier",
          title: "Node.js Backend",
          description:
            "REST service mediating reservation requests, validating time overlaps, and synchronizing slot states.",
          items: [
            "Slot Availability Query API",
            "Booking Creation & Validation",
            "Start/End Window Management",
            "QR Token Payload Generation",
          ],
        },
        {
          id: "mysql",
          layer: "Data Tier",
          title: "MySQL Database (XAMPP)",
          description:
            "Relational storage persisting user accounts, parking slot inventory, live occupancy flags, and reservation records.",
          items: [
            "Users & Vehicle Records",
            "Parking Slots Status Table",
            "Reservations & Time Windows",
            "QR Confirmation Reference IDs",
          ],
        },
      ],
      bookingWorkflow: [
        {
          step: "01",
          title: "Explore Live Slot Grid",
          description:
            "Driver opens SmartSpot and inspects the parking lot layout where green tiles represent open spots and red tiles indicate occupied or reserved slots.",
        },
        {
          step: "02",
          title: "Select Slot & Time Window",
          description:
            "User taps an available green slot and configures booking start and end times before leaving for the destination.",
        },
        {
          step: "03",
          title: "Backend Reservation Lock",
          description:
            "Android client sends the booking request to the Node.js API, which writes the reservation to MySQL and updates the slot status to reserved.",
        },
        {
          step: "04",
          title: "QR Confirmation & Arrival",
          description:
            "App generates a QR-based booking confirmation pass used at arrival and tracks the active reservation window until completion.",
        },
      ],
      previewCaption:
        "Interactive Mobile UI Mockup — illustrative Android screens demonstrating live slot selection, reservation timing, and QR confirmation (not actual device screenshots).",
    },
  },
  {
    slug: "student-stress-prediction-ml",
    title: "Student Stress Analysis & Classification",
    shortTitle: "Student Stress ML",
    category: "Machine Learning | Supervised Classification | Streamlit",
    domain: "ml",
    duration: "Academic ML Project",
    description:
      "End-to-end supervised 3-class Machine Learning pipeline and Streamlit application predicting college student perceived stress levels (Low, Medium, High) alongside a transparent 0–100 stress factor score and permutation feature importance.",
    technologies: [
      "Python",
      "scikit-learn",
      "Pandas",
      "NumPy",
      "Streamlit",
    ],
    keyMetrics: [
      "5 ML models compared (Stratified K-Fold)",
      "10 Likert factors · 3 stress classes",
      "0–100 stress factor score + Streamlit app",
    ],
    githubUrl: "https://github.com/Nischay2006/Student-Stress-Prediction",
    githubNote: "Public GitHub Repository",
    caseStudy: {
      problemStatement:
        "College students face academic stress from heavy workloads, tight deadlines, examinations, placement preparation, poor sleep, and competing responsibilities. Because these pressures affect each student differently, single static rules cannot reliably identify stress severity early enough for timely support.",
      overview:
        "Collected primary anonymous student survey data (~200–300 Google Forms responses across 10 Likert 1–5 academic and lifestyle factors) and built a supervised 3-class classification pipeline comparing Logistic Regression, Decision Tree, KNN, SVM, and Random Forest with stratified K-fold cross-validation, grid search tuning, class-weight balancing, and permutation feature importance deployed via Streamlit.",
      highlights: [
        "Collected primary Student Stress Survey dataset (~200–300 anonymous responses) exported to CSV across 10 ordinal 1–5 Likert frequency factors.",
        "Performed EDA and data cleaning preserving 1–5 ordinal values against a 3-class self-reported target variable (Low, Medium, High).",
        "Compared Logistic Regression, Decision Tree, K-Nearest Neighbors (KNN), Support Vector Machine (SVM), and Random Forest inside scikit-learn pipelines.",
        "Applied class-weight balancing, regularization (L2 penalty and bounded tree depth), Stratified K-Fold Cross-Validation, and grid search hyperparameter tuning.",
        "Selected the top classifier using macro F1-score alongside Accuracy, class-wise precision/recall, confusion matrix, macro-averaged OvR ROC-AUC, and untouched holdout testing.",
        "Built a Streamlit app outputting predicted stress category, a formula-based 0–100 stress factor score, and permutation feature importance insights.",
      ],
      architectureLayers: [
        {
          id: "dataset",
          layer: "Data Layer",
          title: "Primary Student Survey & EDA",
          description:
            "Primary anonymous Google Forms dataset (~200–300 student responses) cleaned and encoded across 10 academic and lifestyle factors.",
          items: [
            "10 Likert (1–5) Input Factors",
            "3 Ordered Classes: Low, Medium, High",
            "CSV Export & Missing-Value Check",
            "Exploratory Data Analysis",
          ],
        },
        {
          id: "pipeline",
          layer: "Modeling Layer",
          title: "Stratified K-Fold & Model Selection",
          description:
            "Pipeline-wrapped supervised classifiers tuned via grid search with class weighting and regularization to prevent overfitting.",
          items: [
            "Logistic Regression & SVM (L2)",
            "Decision Tree & Random Forest",
            "K-Nearest Neighbors (KNN)",
            "Macro F1-Score & OvR ROC-AUC",
          ],
        },
        {
          id: "explainability",
          layer: "Explainability Layer",
          title: "Feature Attribution & Scoring",
          description:
            "Combines model-agnostic permutation feature importance with an independent transparent 0–100 formula score.",
          items: [
            "Permutation Feature Importance",
            "Formula-Based 0–100 Stress Score",
            "Holdout Test Set Verification",
            "Confusion Matrix Diagnostics",
          ],
        },
        {
          id: "streamlit",
          layer: "Application Layer",
          title: "Streamlit Interactive Web App",
          description:
            "Interactive web interface taking a student's 10 questionnaire responses and presenting predicted class, 0–100 score, and key stress drivers.",
          items: [
            "1–5 Questionnaire Controls",
            "Instant Stress Category Output",
            "0–100 Factor Score Breakdown",
            "Top Driver Highlights",
          ],
        },
      ],
      teamMembers: [
        "Nischay Mehta",
        "Riwan Bhati",
        "Prateek Garg",
        "Nishtha Gupta",
      ],
      evaluationMethodology: {
        summary:
          "Evaluated all five candidate classifiers under Stratified K-Fold Cross-Validation to preserve class proportions across folds, followed by final verification on an untouched test split.",
        metrics: [
          "Primary model selection criterion: Macro F1-score to evaluate performance fairly across Low, Medium, and High stress classes.",
          "Core metrics tracked: Accuracy, class-wise Precision & Recall, and Confusion Matrix diagnostics.",
          "Supplementary metric: Macro-averaged One-vs-Rest (OvR) ROC-AUC.",
          "Overfitting controls: Class weighting inside pipelines, L2 penalty, bounded tree depth, and self-reported data limitation analysis.",
        ],
      },
      previewCaption:
        "Illustrative Interactive ML Simulator — demonstrates the 10-factor Likert input schema, 0–100 stress factor score, and 5-model pipeline documented in the project synopsis.",
    },
  },
  {
    slug: "nmission-ecommerce-platform",
    title: "NMISSION — Full-Stack E-Commerce Website",
    shortTitle: "NMISSION Streetwear",
    category: "Full-Stack Development | E-Commerce | MongoDB",
    domain: "fullstack",
    duration: "Full-Stack Web Project",
    description:
      "Complete modern full-stack e-commerce web application for the streetwear brand NMISSION featuring frosted-glass cart state, persistent localStorage guest sessions, multi-step modal checkout, RESTful Express APIs, and MongoDB/Mongoose order persistence.",
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JavaScript",
      "HTML",
      "CSS",
      "REST APIs",
    ],
    keyMetrics: [
      "Node.js + Express.js + MongoDB ODM",
      "Frosted-glass cart & multi-step checkout",
      "REST /api/orders + Auth endpoints",
    ],
    githubUrl: "https://github.com/Nischay2006/NMISSION",
    githubNote: "Public GitHub Repository",
    caseStudy: {
      problemStatement:
        "Building an engaging direct-to-consumer streetwear storefront without heavy framework overhead requires synchronized client-side cart persistence, guest session tracking, seamless single-page checkout, and transactional order storage on the backend.",
      overview:
        "Engineered an end-to-end e-commerce web application connecting a dynamic ES6+ Vanilla JavaScript frontend (product detail view with size/quantity selection, frosted-glass drawer cart persisted in localStorage, and single-page multi-step checkout modal) to a Node.js and Express.js REST backend backed by MongoDB and Mongoose.",
      highlights: [
        "Built dynamic Product Detail UI supporting size and quantity selection prior to cart addition.",
        "Implemented a frosted-glass Dynamic Shopping Cart UI with quantity controls, item removal, and localStorage cart + guest session ID persistence.",
        "Designed a single-page Multi-Step Checkout Modal collecting shipping address and payment method without page reloads.",
        "Created an Express.js REST API layer with CORS configuration and user signup/login authentication endpoints.",
        "Built /api/orders endpoint validating checkout payloads, persisting completed orders to MongoDB via Mongoose ODM, and clearing active cart state.",
      ],
      architectureLayers: [
        {
          id: "frontend",
          layer: "Client Layer",
          title: "Vanilla JS + Frosted-Glass UI",
          description:
            "Interactive ES6+ browser interface handling product customization, cart drawer state, and multi-step modal checkout.",
          items: [
            "Product Detail Size & Qty Picker",
            "Frosted-Glass Cart Overlay",
            "localStorage Cart & Guest Session ID",
            "Multi-Step Checkout Fetch Integration",
          ],
        },
        {
          id: "api",
          layer: "Server Layer",
          title: "Node.js + Express.js REST API",
          description:
            "Central application server enforcing CORS, user signup/login endpoints, checkout payload validation, and order routing.",
          items: [
            "Express.js Routing & CORS",
            "User Signup & Login Endpoints",
            "POST /api/orders Validation",
            "Post-Order Cart Reset Flow",
          ],
        },
        {
          id: "database",
          layer: "Persistence Layer",
          title: "MongoDB + Mongoose ODM",
          description:
            "Document database schemas storing user records, catalog items, and permanent customer order documents.",
          items: [
            "Mongoose Schema Modeling",
            "Permanent Order Documents",
            "User Account Storage",
            "Guest-to-Order Reference",
          ],
        },
      ],
      teamMembers: ["Nischay Mehta", "Sai Pattnaik", "Kanisk Chahar"],
      securityNote:
        "Repository Transparency Note: Per the project README, the current branch stores user passwords in plain text for development simplicity while the commit history contains a bcrypt password-hashing version recommended prior to any production deployment.",
      implementedVsProposed: {
        implemented: [
          "Product detail page with size and quantity selection.",
          "Frosted-glass dynamic cart UI with localStorage cart and guest session persistence.",
          "Single-page multi-step checkout modal communicating via fetch API.",
          "Node.js + Express.js REST API with auth endpoints and /api/orders saving orders to MongoDB via Mongoose.",
        ],
        proposed: [
          "Production payment gateway integration (Stripe / PayPal).",
          "Authenticated user profile & order history views + Admin inventory/order dashboard.",
          "Front-end migration to React or Vue.js with enforced bcrypt password hashing.",
        ],
      },
      previewCaption:
        "Illustrative Interactive Storefront Mockup — demonstrates NMISSION's frosted-glass cart, localStorage state, multi-step checkout modal, and /api/orders flow.",
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

