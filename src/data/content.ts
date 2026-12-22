// All site content lives here. Edit this file to update the portfolio.

// Years of experience, counted from the first full-time role (Jul 2022) at build time.
const yearsOfExperience = Math.floor(
  (Date.now() - new Date('2022-07-01').getTime()) / (365.25 * 24 * 3600 * 1000),
);

export const profile = {
  name: 'Garvit Gupta',
  role: 'GenAI Engineer',
  company: 'Capgemini',
  location: 'Gurugram, India',
  headline: 'I build AI systems that hold up in production.',
  intro:
    `Machine learning engineer with ${yearsOfExperience}+ years of taking GenAI and computer vision work from first sketch to shipped: fine-tuned LLMs, agentic pipelines, RAG systems and synthetic data at scale.`,
  email: 'guptagarvit009@gmail.com',
  github: 'https://github.com/garvit586',
  linkedin: 'https://www.linkedin.com/in/garvit-gupta-7020341b3/',
  // Put your resume PDF at public/resume.pdf
  resume: '/resume.pdf',
};

// Hero trace: the stages a query passes through in the multimodal RAG system.
// `start` and `width` are relative positions (0–100) for the waterfall bars.
export const heroTrace = {
  query: 'Pump P-204 bearing runs hot after 40 minutes. Likely cause?',
  spans: [
    { name: 'embed.query', tool: 'text + CLIP', kind: 'retrieve', start: 0, width: 14 },
    { name: 'search.dense', tool: 'Qdrant', kind: 'retrieve', start: 14, width: 20 },
    { name: 'search.sparse', tool: 'BM25', kind: 'retrieve', start: 14, width: 12 },
    { name: 'search.images', tool: 'CLIP', kind: 'retrieve', start: 14, width: 17 },
    { name: 'fuse', tool: 'RRF', kind: 'retrieve', start: 34, width: 5 },
    { name: 'rerank', tool: 'FlashRank', kind: 'retrieve', start: 39, width: 13 },
    { name: 'generate', tool: 'local GPU LLM', kind: 'generate', start: 52, width: 48 },
  ],
};

export type Role = {
  title: string;
  company: string;
  start: string; // YYYY-MM
  end: string | null; // null = present
  startLabel: string;
  endLabel: string;
  points: string[];
  stack: string[];
};

export const experience: Role[] = [
  {
    title: 'GenAI Engineer',
    company: 'Capgemini',
    start: '2026-05',
    end: null,
    startLabel: 'May 2026',
    endLabel: 'Present',
    points: [
      'Built an end-to-end multimodal RAG system for industrial maintenance. It combines Qdrant dense retrieval, BM25, reciprocal rank fusion, FlashRank reranking and CLIP image embeddings to surface the right service-manual pages and visually similar equipment failures.',
      'Shipped a synthetic document pipeline that produced 26,400 hyperrealistic logistics documents with 100% JSON schema validity.',
      'Shipped a multi-agent image pipeline (FLUX.2-pro, GPT-4o) with CLIP and DINOv2 validation, producing training data for edge-device models.',
    ],
    stack: ['Qdrant', 'CLIP', 'DINOv2', 'FLUX.2', 'FastAPI', 'React', 'Docker'],
  },
  {
    title: 'Machine Learning Engineer',
    company: 'Klearnow.ai',
    start: '2025-03',
    end: '2026-05',
    startLabel: 'Mar 2025',
    endLabel: 'May 2026',
    points: [
      'Fine-tuned Qwen, Phi-4 and Mistral with LoRA to improve structured extraction across varied enterprise document formats.',
      'Built a Kafka-based microservices pipeline for high-throughput document processing, with agentic extraction in Agno. Template-aware prompt caching cut LLM cost by 15% and reduced latency.',
      'Deployed an LSTM document classifier at 90% accuracy that routes documents automatically.',
      'Built document intelligence pipelines that align LLM output with ground-truth JSON for high-fidelity extraction.',
    ],
    stack: ['LoRA', 'Qwen', 'Phi-4', 'Mistral', 'Kafka', 'Agno', 'PyTorch'],
  },
  {
    title: 'Data Scientist',
    company: 'Zypp Electric',
    start: '2022-07',
    end: '2025-03',
    startLabel: 'Jul 2022',
    endLabel: 'Mar 2025',
    points: [
      'Built a YOLOv7 logo detection system that checks rider uniform compliance automatically.',
      'Built an ArcFace face recognition pipeline that matches new riders against a blacklist to catch fraud at onboarding.',
      'Built Zypp Tracker on FastAPI for real-time rider hotspot detection across thousands of daily trips.',
      'Detected rash driving from high-frequency IoT streams with anomaly detection and unsupervised clustering, and inferred trip patterns and home/work zones with geospatial analysis.',
    ],
    stack: ['YOLOv7', 'ArcFace', 'FastAPI', 'Geospatial', 'scikit-learn'],
  },
];

export type Project = {
  name: string;
  summary: string;
  details?: string[];
  metrics?: { value: string; label: string }[];
  stack: string[];
  repo?: string;
  live?: { label: string; url: string };
  media?: { video: string; poster: string; label: string };
  size: 'feature' | 'wide' | 'normal';
};

export const projects: Project[] = [
  {
    name: 'Devotional Shorts Automation',
    summary:
      'An AI pipeline that writes, voices, illustrates, edits, schedules and uploads Hindi devotional videos to YouTube with no manual work.',
    details: [
      'Runs four content series on one shared core: Bhagavad Gita Shorts, a daily horoscope, bhajan music videos and long-form meditation music.',
      'Aligns Whisper word timestamps to known lyrics with dynamic programming, so Shorts cut on complete verses rather than mid-line.',
      'Composes video in FFmpeg with Ken Burns motion, Devanagari overlays and loudness normalised to −14 LUFS. A locally hosted Sanskrit TTS model chants the shlokas.',
    ],
    metrics: [
      { value: '420+', label: 'videos published' },
      { value: '44.5k', label: 'views' },
      { value: '0', label: 'manual steps for Gita and horoscope videos' },
    ],
    stack: ['Gemini 2.5 Flash', 'GPT-Image', 'CosyVoice 2', 'faster-whisper', 'FFmpeg', 'YouTube API'],
    repo: 'https://github.com/garvit586/devotional-shorts-automation',
    live: { label: 'Watch the channel', url: 'https://www.youtube.com/@PureDevotionOfficial' },
    media: {
      video: '/media/devotional-demo.mp4',
      poster: '/media/devotional-demo.jpg',
      label: 'Clip from a Bhagavad Gita Short generated by the pipeline',
    },
    size: 'feature',
  },
  {
    name: 'Voice Chatbot',
    summary:
      'A self-hosted assistant for your own documents. Ask by typing, speaking or sending a photo, and get a streamed answer that cites its sources and is read aloud.',
    details: [
      'Hybrid retrieval: pgvector plus Postgres full-text search, merged with reciprocal rank fusion.',
      'Speech starts as soon as the first sentence is ready, while the model is still writing the rest.',
      'Works with any OpenAI-compatible provider, including vLLM and Ollama.',
    ],
    stack: ['FastAPI', 'React', 'pgvector', 'WebSockets', 'Whisper', 'TTS'],
    repo: 'https://github.com/garvit586/Voice_chatbot',
    size: 'wide',
  },
  {
    name: 'Veelora',
    summary:
      'A self-hosted Shorts generator. Turns a topic, an article or a long YouTube video into captioned vertical clips, with a job queue and live progress.',
    stack: ['Next.js', 'FastAPI', 'Gemini', 'gpt-image-1', 'FFmpeg', 'Docker'],
    repo: 'https://github.com/garvit586/ai-shorts-generator',
    size: 'normal',
  },
  {
    name: 'RLHF pipeline',
    summary:
      'Reward model training, PPO policy optimisation and inference for text summarisation, all in one configurable pipeline.',
    stack: ['PyTorch', 'Transformers', 'TRL', 'PPO'],
    repo: 'https://github.com/garvit586/RLHF',
    size: 'normal',
  },
  {
    name: 'Template-aware prompt database',
    summary:
      'Different document layouts need different extraction prompts, and one generic prompt leads to hallucinations. This system matches each incoming document to its template by embedding similarity, then retrieves the prompt written for that template.',
    stack: ['Sentence-BERT', 'ChromaDB', 'SQL', 'Docker'],
    repo: 'https://github.com/garvit586/Template-based-prompts',
    size: 'wide',
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'LLMs and GenAI', items: ['Fine-tuning (LoRA, QLoRA)', 'RAG and hybrid retrieval', 'Prompt engineering', 'RLHF', 'Hugging Face', 'Vector databases'] },
  { group: 'Agents', items: ['LangChain', 'LangGraph', 'CrewAI', 'Agno', 'Ollama'] },
  { group: 'ML and vision', items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'Transformers', 'YOLO', 'CLIP and DINOv2'] },
  { group: 'Backend and MLOps', items: ['FastAPI', 'Flask', 'Kafka', 'Docker', 'AWS EC2', 'PostgreSQL'] },
  { group: 'Edge AI', items: ['Jetson Nano', 'Raspberry Pi', 'Arduino', 'On-device inference'] },
  { group: 'Languages', items: ['Python', 'SQL', 'Java'] },
];

export const education = {
  degree: 'B.Tech in Computer Science',
  school: 'GLA University, Mathura',
  years: '2019 – 2023',
  certification: 'IBM Data Science Professional Certificate (2024)',
};
