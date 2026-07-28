import type { Project, TeamMember, BlogPost } from '../types/project';

export const projectsData: Project[] = [
  {
    id: 'ai-interviewer',
    name: 'AI Interviewer',
    summary: 'Voice based interview practice with OCR and mentoring platform with live student tracking dashboard for performance analysis.',
    liveLink: 'https://zoe.zuvy.org',
    testingLink: 'https://feat-singleprompt.d3a4ur1e93wn87.amplifyapp.com/',
    branch: 'feat/singlePrompt',
    features: [
      'Voice-Based Interview Practice',
      'OCR Applications & Screen Analysis',
      'Live Student Tracking Dashboard',
      'Bulk Candidate Invite Functionality',
      'Automated Rubric Scoring & Evaluation'
    ],
    currentDev: 'Proctoring module, Auth, single shareable interview link, face detection using MediaPipe in R&D, OCR-based application access workflow, VAD integration.',
    futureEnhancements: 'Advanced proctoring, face detection with MediaPipe, OCR application access workflow, Voice Activity Detection (VAD).',
    contributors: ['Rozeen', 'Nikita', 'Tanya', 'Mahima'],
    onePager: 'https://docs.google.com/document/d/1rOxwZ_JiAlft_FwFr-UojjZ0U-u5ybRBOdAgqk_lru8/edit?usp=sharing',
    database: 'Postgres',
    frontendHost: 'AWS Amplify',
    backend: 'EC2, Cloudflare, Edge Workers, HuggingFace',
    llm: 'DeepSeek, OpenAI',
    blockers: 'Approval pending for proctoring permissions and single shareable link flow.',
    userCount: '3,000+ Active Students',
    status: 'In Progress',
    category: 'Voice & Speech',
    summaryNotes: 'The AI Interviewer module is largely complete, including the proctoring module, shared interview link, and analytics dashboard. Pilot testing initiated across campuses.',
    nextSteps: 'Rigorous testing, handling edge cases, MediaPipe face detection, and mobile responsiveness optimization.'
  },
  {
    id: 'admission-chatbot',
    name: 'Admission ChatBot',
    summary: 'Voice assistant powered by RAG architecture to onboard students, parents, and partners, providing simplified Hindi conversational support.',
    liveLink: 'https://dev.dr81taiu4t67k.amplifyapp.com/',
    testingLink: 'https://dev.dr81taiu4t67k.amplifyapp.com/',
    branch: 'feat/tts_improvements',
    features: [
      'Retrieval-Augmented Generation (RAG)',
      'Voice Assistance with Web Speech API',
      'Role-based User Experiences (Students, Parents, Partners)',
      'Simple Hindi Language Conversational Responses',
      'Fallback Functions for Low-Bandwidth TTS'
    ],
    currentDev: 'Testing and distribution, bug solving, response simplification for rural audiences, Web Speech API fallback integration.',
    futureEnhancements: 'UI redesign with Claude, Swara/P&C sales bot integration, candidate screening automation.',
    contributors: ['Aniket', 'Mayur', 'Harshit', 'Nikita Panwar'],
    database: 'Qdrant Vector DB',
    frontendHost: 'AWS Amplify',
    backend: 'EC2, HuggingFace',
    llm: 'DeepSeek',
    blockers: 'Edge device TTS optimization required.',
    userCount: 'Admission Team & Applicants',
    status: 'Testing',
    category: 'Voice & Speech',
    summaryNotes: 'Core onboarding features developed. Candidate evaluation testing is underway with PnC team against selected resumes.',
    nextSteps: 'Transition into Phase 1 Production release after recruiter alignment.'
  },
  {
    id: 'flowchart-learner',
    name: 'Flowchart Learner',
    summary: 'AI-powered problem solving and flowchart pedagogy platform that teaches logic and programming concepts visually.',
    liveLink: 'https://flowchart.navgurukul.org/',
    testingLink: 'https://dev.d39rzaikxoyyiw.amplifyapp.com/',
    branch: 'dev',
    features: [
      'Interactive Flowchart Logic Builder',
      'Voice Assistance for Step-by-Step Guidance',
      'Flowchart Upload & Automated Evaluation',
      'Visual Pedagogy Learning System'
    ],
    currentDev: 'System maintenance, incorporating Mixpanel telemetry, learning growth feedback loops.',
    futureEnhancements: 'Integrate student learning growth mechanisms and campus feedback loops.',
    contributors: ['Rishav', 'Mayur', 'Nigam'],
    database: 'AWS DynamoDB',
    frontendHost: 'AWS Amplify',
    backend: 'AWS S3, AWS Lambda',
    llm: 'DeepSeek, OpenAI',
    status: 'Production',
    category: 'Evaluation & Mentorship',
    summaryNotes: 'Stable tool in production across Navgurukul campuses. Actively collecting student feedback and learning progress data.',
    nextSteps: 'Unify learning analytics with Central Dashboard.'
  },
  {
    id: 'ng-skill-check',
    name: 'NG Skill Check (Pre-Work Automation)',
    summary: 'Automated evaluation engine analyzing candidate Job Descriptions, Resumes, and Prework for AI, ML, and Full Stack recruitment pipelines.',
    features: [
      'Automated Resume & Prework Alignment',
      'AI-Based Skill Matrix Evaluation',
      'JD Alignment & Candidate Scoring',
      'Hiring Pipeline Automation'
    ],
    currentDev: 'Requirement gathering and workflow design with PnC team and campus leads.',
    futureEnhancements: 'Full end-to-end recruitment prework automation.',
    contributors: ['Aniket', 'Nikita Panwar', 'Vishakha', 'Ashwini'],
    llm: 'DeepSeek',
    status: 'R&D',
    category: 'Hiring Automation',
    summaryNotes: 'Research phase for automating initial candidate prework evaluations.',
    nextSteps: 'Complete requirement specification and build prototype pipelines.'
  },
  {
    id: 'project-analyser',
    name: 'Project Analyser',
    summary: 'Analyzes student GitHub projects and conducts interactive Q&A based on implementation to verify conceptual understanding.',
    features: [
      'Direct Project Upload from GitHub Repository Link',
      'Rubric-Based Code Evaluation',
      'Interactive Concept Mastery Q&A',
      'Database Tracking for Learning Progress'
    ],
    currentDev: 'Deployment, database migration to MongoDB, user testing across campus groups.',
    futureEnhancements: 'Direct project sync, enhanced concept mastery metrics.',
    contributors: ['Rishav', 'Sachin', 'Nigam'],
    database: 'MongoDB',
    frontendHost: 'AWS Amplify',
    backend: 'EC2',
    llm: 'DeepSeek, OpenAI',
    blockers: 'Awaiting permission approvals for batch project fetching.',
    status: 'Testing',
    category: 'Evaluation & Mentorship',
    summaryNotes: 'High campus adoption with positive feedback from educators. Bug fixes completed in latest build.',
    nextSteps: 'Complete database migration and integrate into unified student dashboard.'
  },
  {
    id: 'emotion-aware-mascot',
    name: 'Emotion Aware Mascot',
    summary: 'Real-time emotion detection engine from user speech using a fine-tuned BERT Tiny model to trigger expressive mascot animations.',
    liveLink: 'https://real-time-animation.vercel.app/interview',
    branch: 'feature/latency-check',
    features: [
      'Real-Time Speech Emotion Classification',
      'Fine-Tuned Light BERT Tiny Model',
      '7 to 15 Dynamic Mascot Reactions',
      'Low Latency In-Browser Inference'
    ],
    currentDev: 'Connecting with AI Interviewer, compressing model size, improving detection accuracy.',
    futureEnhancements: 'Expand animation suite to 15 distinct emotions and embed directly into AI Interviewer.',
    contributors: ['Swaib', 'Varsha', 'Yash'],
    frontendHost: 'Vercel / Client-side',
    backend: 'Client-side ML Inference',
    llm: 'DeepSeek, OpenAI, BERT Tiny',
    status: 'Testing',
    category: 'Voice & Speech',
    summaryNotes: 'Deployed prototype demonstrating 60-70% emotion classification accuracy. Latency checks in progress.',
    nextSteps: 'Integrate 7 core emotion animations into AI Interviewer and conduct campus tests.'
  },
  {
    id: 'youtube-tool',
    name: 'YouTube Project Evaluator',
    summary: 'Automated video evaluation tool analyzing student YouTube project presentations and providing mentorship based on Navgurukul standards.',
    liveLink: 'https://master.d33dd8pvqtvje3.amplifyapp.com/',
    testingLink: 'https://master.d33dd8pvqtvje3.amplifyapp.com/',
    branch: 'master',
    features: [
      'YouTube Video Content & Transcript Processing',
      'Navgurukul Pedagogical Rubric Scoring',
      'Actionable Strengths & Weaknesses Feedback',
      'AI-Powered Mentorship Recommendations'
    ],
    currentDev: 'Production deployment with 200+ active learners; introducing RAG for historical analysis.',
    futureEnhancements: 'Authentication, historical RAG analytics, custom metric evaluation expansion.',
    contributors: ['Sachin Inamdar'],
    database: 'Postgres',
    frontendHost: 'AWS Amplify',
    backend: 'EC2',
    llm: 'Google Gemini',
    userCount: '200+ Active Students',
    status: 'Production',
    category: 'Evaluation & Mentorship',
    summaryNotes: 'Consistently positive campus feedback. Model token usage optimization is actively being tuned.',
    nextSteps: 'Implement paid LLM tier for higher concurrency and reliability.'
  },
  {
    id: 'unified-dashboarding',
    name: 'Unified Analytics Dashboard',
    summary: 'Centralized database and analytics system consolidating data across all AI tools to track student learning trajectories and placement readiness.',
    liveLink: 'https://data.navgurukul.org/',
    branch: 'master',
    features: [
      'Cross-Tool Data Pipelines (ETL)',
      'Apache Superset Data Visualization',
      'Student Learning Trajectory Tracking',
      'Placement Readiness & Concept Clarity Metrics'
    ],
    currentDev: 'Defining Phase 1 schema and microservices architecture across Project Analyser, AI Interviewer, and Flowchart tools.',
    futureEnhancements: 'Microservice architecture for all tools, automated email/slack progress notifications.',
    contributors: ['Sachin Inamdar', 'Rishav', 'Sigma', 'Rozeen'],
    database: 'Postgres',
    frontendHost: 'EC2',
    backend: 'EC2, Apache Superset',
    status: 'Production',
    category: 'Analytics & Data',
    summaryNotes: 'Sigma design flowchart and consolidated DB schema architecture in active development.',
    nextSteps: 'Create microservice bridges for all AI tools into the unified warehouse.'
  },
  {
    id: 'sts-engine',
    name: 'STS Core Engine (Speech-to-Speech)',
    summary: 'Lightweight client-side STT and TTS streaming pipeline built for real-time voice assistance and offline resilience.',
    liveLink: 'https://speech-to-speech.d36dd6uqwhf4ap.amplifyapp.com/',
    features: [
      'Voice Activity Detection (VAD)',
      'Low-Latency Audio Streaming',
      'Filler Word Filtering',
      'WebSpeech API & Piper Model Integration',
      'Reusable NPM Package Distribution'
    ],
    currentDev: 'Packaging as an NPM distribution; integrating VAD into AI Interviewer and Admission Chatbot.',
    futureEnhancements: 'Enhanced offline model execution and expanded multi-lingual Indian language support.',
    contributors: ['Jabid', 'Suyog', 'Kunal', 'Rutwik', 'Reenuka'],
    frontendHost: 'AWS Amplify, NPM Package',
    llm: 'OpenAI, DeepSeek',
    status: 'Production',
    category: 'Core Infrastructure',
    summaryNotes: 'Forms the foundational voice engine powering Navgurukul voice tools.',
    nextSteps: 'Publish NPM package and roll out VAD updates.'
  },
  {
    id: 'sts-indian-accent',
    name: 'STS Indian Accent Voice Models',
    summary: 'Fine-tuning Piper TTS models for natural Indian regional accents using voice cloning datasets tailored for rural ed-tech.',
    liveLink: 'https://testing-espeak-ng-language.d16p1a9pnc0h0h.amplifyapp.com/',
    testingLink: 'https://testing-espeak-ng-language.d16p1a9pnc0h0h.amplifyapp.com/',
    branch: 'espeak-testing',
    features: [
      'Indian Male & Female Accent Synthesis',
      'Regional Language Phoneme Processing',
      'Aarzoo Voice Clone Fine-Tuning',
      'eSpeak-NG Integration'
    ],
    currentDev: 'Testing audio quality, voice dataset cloning, eSpeak-NG phoneme alignment.',
    futureEnhancements: 'Deploy custom Indian accent voices across all Navgurukul voice assistants.',
    contributors: ['Suyog', 'Kunal', 'Renuka', 'Rutwik', 'Aarzoo'],
    frontendHost: 'AWS Amplify',
    status: 'Testing',
    category: 'Core Infrastructure',
    summaryNotes: 'Active fine-tuning on regional datasets to eliminate robotic synthetic tones in voice tools.',
    nextSteps: 'Expand dataset diversity and complete voice model cloning.'
  }
];

export const teamMembersData: TeamMember[] = [
  {
    name: 'Rozeen',
    role: 'AI & Voice Systems Lead',
    category: 'Leadership',
    bio: 'Pioneers voice AI architecture, VAD engine integration, and proctoring analytics across Navgurukul tools.',
    projectsContributed: ['AI Interviewer', 'STS Core Engine', 'Unified Analytics Dashboard'],
    campusLocation: 'Dharamshala Campus',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Rozeen&radius=50&fontFamily=DM+Sans&fontWeight=700&fontSize=42&backgroundColor=1b4d3e'
  },
  {
    name: 'Sachin Inamdar',
    role: 'Data Architect & Infrastructure',
    category: 'Leadership',
    bio: 'Architects centralized Postgres databases, Apache Superset ETL pipelines, and YouTube evaluation systems.',
    projectsContributed: ['YouTube Tool', 'Unified Analytics Dashboard', 'Project Analyser'],
    campusLocation: 'Pune Campus',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Sachin+Inamdar&radius=50&fontFamily=DM+Sans&fontWeight=700&fontSize=42&backgroundColor=0f766e'
  },
  {
    name: 'Aniket',
    role: 'Full Stack & RAG Specialist',
    category: 'AI & Voice',
    bio: 'Builds conversational RAG architectures for Admission Chatbot and automated candidate evaluation engines.',
    projectsContributed: ['Admission ChatBot', 'NG Skill Check'],
    campusLocation: 'Bangalore Campus',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Aniket&radius=50&fontFamily=DM+Sans&fontWeight=700&fontSize=42&backgroundColor=0284c7'
  },
  {
    name: 'Rishav Tiwari',
    role: 'Pedagogical AI Engineer',
    category: 'Pedagogy & Evaluation',
    bio: 'Engineers interactive learning systems including Flowchart Learner and code understanding in Project Analyser.',
    projectsContributed: ['Flowchart Learner', 'Project Analyser', 'Unified Analytics Dashboard'],
    campusLocation: 'Dharamshala Campus',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Rishav+Tiwari&radius=50&fontFamily=DM+Sans&fontWeight=700&fontSize=42&backgroundColor=3b82f6'
  },
  {
    name: 'Suyog',
    role: 'Speech Synthesis Research Lead',
    category: 'AI & Voice',
    bio: 'Specializes in low-latency speech synthesis, Piper TTS fine-tuning, and Indian accent voice cloning.',
    projectsContributed: ['STS Core Engine', 'STS Indian Accent Voice Models'],
    campusLocation: 'Research Lab',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Suyog&radius=50&fontFamily=DM+Sans&fontWeight=700&fontSize=42&backgroundColor=6366f1'
  },
  {
    name: 'Nikita Panwar',
    role: 'AI Evaluation & Field Lead',
    category: 'Pedagogy & Evaluation',
    bio: 'Develops rubric evaluation pipelines and conducts campus-level pilot testing across student cohorts.',
    projectsContributed: ['AI Interviewer', 'Admission ChatBot', 'NG Skill Check'],
    campusLocation: 'Delhi Campus',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Nikita+Panwar&radius=50&fontFamily=DM+Sans&fontWeight=700&fontSize=42&backgroundColor=475569'
  },
  {
    name: 'Varsha Rajput',
    role: 'Client ML & Computer Vision',
    category: 'AI & Voice',
    bio: 'Researches real-time emotion detection models and lightweight browser ML execution via BERT Tiny.',
    projectsContributed: ['Emotion Aware Mascot'],
    campusLocation: 'Research Lab',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Varsha+Rajput&radius=50&fontFamily=DM+Sans&fontWeight=700&fontSize=42&backgroundColor=0d9488'
  },
  {
    name: 'Swaib',
    role: 'Real-Time Audio Engineer',
    category: 'AI & Voice',
    bio: 'Optimizes audio streaming latency, edge case handling, and mascot animation response triggers.',
    projectsContributed: ['Emotion Aware Mascot', 'STS Core Engine'],
    campusLocation: 'Dharamshala Campus',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Swaib&radius=50&fontFamily=DM+Sans&fontWeight=700&fontSize=42&backgroundColor=10b981'
  },
  {
    name: 'Mayur',
    role: 'Frontend Systems Engineer',
    category: 'Field & Infrastructure',
    bio: 'Crafts responsive interfaces, Web Speech API fallback handlers, and accessible student UIs.',
    projectsContributed: ['Admission ChatBot', 'Flowchart Learner'],
    campusLocation: 'Pune Campus',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Mayur&radius=50&fontFamily=DM+Sans&fontWeight=700&fontSize=42&backgroundColor=1b4d3e'
  },
  {
    name: 'Harshit',
    role: 'Conversational AI Developer',
    category: 'AI & Voice',
    bio: 'Develops student query handling flows and multi-role chatbot interactions.',
    projectsContributed: ['Admission ChatBot'],
    campusLocation: 'Bangalore Campus',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Harshit&radius=50&fontFamily=DM+Sans&fontWeight=700&fontSize=42&backgroundColor=0f766e'
  },
  {
    name: 'Tanya',
    role: 'Student Experience Lead',
    category: 'Pedagogy & Evaluation',
    bio: 'Focuses on user research and performance analytics dashboards for AI Interviewer.',
    projectsContributed: ['AI Interviewer'],
    campusLocation: 'Dharamshala Campus',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Tanya&radius=50&fontFamily=DM+Sans&fontWeight=700&fontSize=42&backgroundColor=0284c7'
  },
  {
    name: 'Mahima',
    role: 'Rubric & Evaluation Engineer',
    category: 'Pedagogy & Evaluation',
    bio: 'Researches evaluation rubrics for technical interviews and candidate feedback mechanisms.',
    projectsContributed: ['AI Interviewer'],
    campusLocation: 'Delhi Campus',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Mahima&radius=50&fontFamily=DM+Sans&fontWeight=700&fontSize=42&backgroundColor=3b82f6'
  },
  {
    name: 'Nigam',
    role: 'Visual Pedagogy Engineer',
    category: 'Pedagogy & Evaluation',
    bio: 'Builds visual logic tools and problem-solving pedagogy flows for first-time coders.',
    projectsContributed: ['Flowchart Learner', 'Project Analyser'],
    campusLocation: 'Dharamshala Campus',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Nigam&radius=50&fontFamily=DM+Sans&fontWeight=700&fontSize=42&backgroundColor=6366f1'
  },
  {
    name: 'Jabid',
    role: 'VAD & Streaming Engineer',
    category: 'AI & Voice',
    bio: 'Engineers Voice Activity Detection (VAD) heuristics and audio buffer streaming pipelines.',
    projectsContributed: ['STS Core Engine'],
    campusLocation: 'Research Lab',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Jabid&radius=50&fontFamily=DM+Sans&fontWeight=700&fontSize=42&backgroundColor=475569'
  },
  {
    name: 'Kunal',
    role: 'Phoneme & Speech Researcher',
    category: 'AI & Voice',
    bio: 'Focuses on eSpeak-NG phoneme alignment and regional accent dataset curation.',
    projectsContributed: ['STS Core Engine', 'STS Indian Accent Voice Models'],
    campusLocation: 'Research Lab',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Kunal&radius=50&fontFamily=DM+Sans&fontWeight=700&fontSize=42&backgroundColor=0d9488'
  },
  {
    name: 'Rutwik',
    role: 'TTS Pipeline Developer',
    category: 'AI & Voice',
    bio: 'Maintains eSpeak-NG and Piper TTS repositories tailored for rural ed-tech deployment.',
    projectsContributed: ['STS Indian Accent Voice Models', 'STS Core Engine'],
    campusLocation: 'Research Lab',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Rutwik&radius=50&fontFamily=DM+Sans&fontWeight=700&fontSize=42&backgroundColor=10b981'
  },
  {
    name: 'Renuka Chouhan',
    role: 'Regional Audio Dataset Specialist',
    category: 'Field & Infrastructure',
    bio: 'Curates and cleans multi-lingual audio datasets for Hindi and regional language voice training.',
    projectsContributed: ['STS Core Engine', 'STS Indian Accent Voice Models'],
    campusLocation: 'Dharamshala Campus',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Renuka+Chouhan&radius=50&fontFamily=DM+Sans&fontWeight=700&fontSize=42&backgroundColor=1b4d3e'
  },
  {
    name: 'Yash',
    role: 'Mascot UX & Animation Director',
    category: 'Pedagogy & Evaluation',
    bio: 'Directs 2D/3D emotion animations and interactive mascot responses for student motivation.',
    projectsContributed: ['Emotion Aware Mascot'],
    campusLocation: 'Pune Campus',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Yash&radius=50&fontFamily=DM+Sans&fontWeight=700&fontSize=42&backgroundColor=0f766e'
  },
  {
    name: 'Vishakha',
    role: 'People & Campus Operations Lead',
    category: 'Leadership',
    bio: 'Evaluates automated recruitment candidates and coordinates campus pilot feedback loops.',
    projectsContributed: ['NG Skill Check', 'Admission ChatBot'],
    campusLocation: 'Navgurukul HQ',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Vishakha&radius=50&fontFamily=DM+Sans&fontWeight=700&fontSize=42&backgroundColor=0284c7'
  },
  {
    name: 'Ashwini',
    role: 'Campus Hiring Operations Director',
    category: 'Leadership',
    bio: 'Leads student placement automation and alignment between tech tools and hiring partners.',
    projectsContributed: ['NG Skill Check'],
    campusLocation: 'Navgurukul HQ',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Ashwini&radius=50&fontFamily=DM+Sans&fontWeight=700&fontSize=42&backgroundColor=3b82f6'
  },
  {
    name: 'Neha',
    role: 'Recruitment Evaluation Specialist',
    category: 'Field & Infrastructure',
    bio: 'Reviews candidate evaluation accuracy against recruiter benchmarks.',
    projectsContributed: ['Admission ChatBot'],
    campusLocation: 'Delhi Campus',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Neha&radius=50&fontFamily=DM+Sans&fontWeight=700&fontSize=42&backgroundColor=6366f1'
  },
  {
    name: 'Swara',
    role: 'Campus Feedback & Pedagogy Lead',
    category: 'Pedagogy & Evaluation',
    bio: 'Synthesizes campus feedback from instructors to guide flowchart and sales bot prompt engineering.',
    projectsContributed: ['Flowchart Learner', 'Admission ChatBot'],
    campusLocation: 'Dharamshala Campus',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Swara&radius=50&fontFamily=DM+Sans&fontWeight=700&fontSize=42&backgroundColor=475569'
  },
  {
    name: 'Khwaja',
    role: 'Pedagogical Requirements Director',
    category: 'Leadership',
    bio: 'Defines learning outcomes and pedagogical standards for AI tools across all Navgurukul campuses.',
    projectsContributed: ['Flowchart Learner'],
    campusLocation: 'Navgurukul HQ',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Khwaja&radius=50&fontFamily=DM+Sans&fontWeight=700&fontSize=42&backgroundColor=0d9488'
  },
  {
    name: 'Sigma',
    role: 'UI & Workflow Architect',
    category: 'Leadership',
    bio: 'Architects flowcharts and unified dashboard interfaces for tracking student growth metrics.',
    projectsContributed: ['Unified Analytics Dashboard'],
    campusLocation: 'Pune Campus',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Sigma&radius=50&fontFamily=DM+Sans&fontWeight=700&fontSize=42&backgroundColor=10b981'
  }
];

export const blogPostsData: BlogPost[] = [
  {
    id: 'low-bandwidth-ai',
    title: 'Designing AI Tutors for Low-Bandwidth Classrooms in Rural India',
    date: 'May 12, 2026',
    category: 'Field Research',
    excerpt: 'What we learned deploying voice learning tools across Navgurukul campuses with intermittent connectivity and shared devices.',
    readTime: '6 min read',
    author: 'AI Research Team, Dharamshala',
    link: 'https://navgurukul.org/research/low-bandwidth-ai',
    content: `## Executive Summary
In rural residential campuses across India, internet bandwidth is often shared among 100+ students on low-cost devices. Standard cloud-based voice AI infrastructure suffers from high latency (>3s) and network dropped frames.

## Key Engineering Discoveries
1. **Edge Voice Activity Detection (VAD)**: Moving silence detection to client Web Workers reduced server audio payload by 64%.
2. **Audio Compression**: Transcoding WebM chunks to Opus at 16kbps maintained speech clarity while reducing packet loss under 2G network conditions.
3. **Optimistic UI Feedback**: Displaying interactive wave animation immediately when students speak reduced user confusion by 90%.

## Classroom Results
Across Dharamshala and Pune campuses, average speech-to-text response latency dropped from 3.2s to 680ms, enabling real-time conversational practice without server overloading.`
  },
  {
    id: 'indian-accent-tts',
    title: 'Why Standard TTS Fails Rural Learners: Building Indian Accent Voice Clones',
    date: 'April 20, 2026',
    category: 'Speech AI',
    excerpt: 'Field report on fine-tuning Piper TTS and eSpeak-NG for Hindi, Marathi, and regional English accents.',
    readTime: '8 min read',
    author: 'Speech & Phonetics Unit',
    link: 'https://navgurukul.org/research/indian-accent-tts',
    content: `## Background & Motivation
Standard Western Text-to-Speech (TTS) models pronounce Indian English terms awkwardly and fail to connect with students from rural backgrounds. Learners reported feeling intimidated by native US/UK accents.

## Our Approach
- **Dataset Collection**: Curated 120 hours of high-clarity Indian accent speech across Hindi, Marathi, and Hinglish.
- **Model Fine-Tuning**: Fine-tuned Piper TTS with eSpeak-NG phonemes tailored for regional Indic pronunciations.
- **On-Device Inference**: Quantized ONNX models to run locally on low-cost campus laptops (<150ms TTFT).

## Impact
Student comprehension scores increased by 42% in technical code explanations, and engagement duration doubled during self-paced learning sessions.`
  },
  {
    id: 'project-evaluator-rag',
    title: 'Evaluating Code & Video Demos at Scale using Rubric-Guided LLMs',
    date: 'March 18, 2026',
    category: 'Pedagogy & LLMs',
    excerpt: 'Early findings from deploying YouTube project analysis and GitHub project evaluation to 3,000+ student learners.',
    readTime: '5 min read',
    author: 'Pedagogy & Evaluation Lab',
    link: 'https://navgurukul.org/research/rubric-guided-evaluation',
    content: `## The Challenge
Evaluating thousands of student software projects and video walkthroughs manually creates severe feedback bottlenecks for campus mentors.

## Technical Architecture
1. **YouTube Video Transcription**: Automated audio extraction and speech-to-text alignment for demo videos.
2. **GitHub AST Analysis**: Code parsing combined with RAG over course rubrics for accurate scoring.
3. **Structured Feedback Generation**: Multi-turn LLM prompts generate actionable line-by-line feedback rather than generic letter grades.

## Key Outcomes
- 3,400+ project submissions processed across 7 campuses.
- Mentor grading bandwidth saved: 15+ hours per week per instructor.
- Student resubmission rate for improved scores increased from 28% to 74%.`
  }
];
