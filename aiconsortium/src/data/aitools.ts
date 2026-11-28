export interface AITool {
  id: number;
  name: string;
  url: string;
  access: string;
  description: string;
  category: string;
}

export const aiToolsCategories = [
  "General-Purpose AI Assistants",
  "Research, Literature Review and Academic Learning",
  "Programming, Application Development and Machine Learning",
  "Image Generation, Design and Presentation",
  "Audio, Video, Speech and Multimedia Creation"
] as const;

export const aiToolsData: AITool[] = [
  // General-Purpose AI Assistants
  {
    id: 1,
    name: "ChatGPT",
    url: "https://chatgpt.com/",
    access: "Free tier",
    description: "A versatile conversational AI assistant for answering questions, explaining concepts, drafting content, analysing files, generating ideas and assisting with coding.",
    category: "General-Purpose AI Assistants"
  },
  {
    id: 2,
    name: "Google Gemini",
    url: "https://gemini.google.com/",
    access: "Free tier",
    description: "Google's multimodal AI assistant for writing, reasoning, coding, image understanding, information synthesis and integration with Google services.",
    category: "General-Purpose AI Assistants"
  },
  {
    id: 3,
    name: "Claude",
    url: "https://claude.ai/",
    access: "Free tier",
    description: "An AI assistant from Anthropic designed for thoughtful writing, document analysis, coding, summarisation and working with long-form content.",
    category: "General-Purpose AI Assistants"
  },
  {
    id: 4,
    name: "Microsoft Copilot",
    url: "https://copilot.microsoft.com/",
    access: "Free tier",
    description: "Microsoft's AI assistant for web-based research, content generation, image creation, summarisation and everyday productivity.",
    category: "General-Purpose AI Assistants"
  },
  {
    id: 5,
    name: "Perplexity",
    url: "https://www.perplexity.ai/",
    access: "Free tier",
    description: "An AI-powered answer engine that searches the web and generates concise, source-linked responses for research and fact-finding.",
    category: "General-Purpose AI Assistants"
  },
  {
    id: 6,
    name: "DeepSeek",
    url: "https://chat.deepseek.com/",
    access: "Free",
    description: "An AI assistant with strong reasoning, mathematics, programming and problem-solving capabilities.",
    category: "General-Purpose AI Assistants"
  },
  {
    id: 7,
    name: "Meta AI",
    url: "https://www.meta.ai/",
    access: "Free",
    description: "Meta's conversational AI assistant for questions, brainstorming, writing, image generation and everyday assistance.",
    category: "General-Purpose AI Assistants"
  },
  {
    id: 8,
    name: "Poe",
    url: "https://poe.com/",
    access: "Free tier",
    description: "A platform that provides access to multiple AI assistants and allows users to explore or create specialised conversational bots.",
    category: "General-Purpose AI Assistants"
  },
  {
    id: 9,
    name: "HuggingChat",
    url: "https://huggingface.co/chat/",
    access: "Free",
    description: "An open AI chat platform that lets users interact with various open-source language models.",
    category: "General-Purpose AI Assistants"
  },
  {
    id: 10,
    name: "Le Chat by Mistral",
    url: "https://chat.mistral.ai/",
    access: "Free tier",
    description: "A fast conversational assistant from Mistral AI for writing, reasoning, document analysis, research and coding.",
    category: "General-Purpose AI Assistants"
  },

  // Research, Literature Review and Academic Learning
  {
    id: 11,
    name: "NotebookLM",
    url: "https://notebooklm.google.com/",
    access: "Free",
    description: "A source-grounded research assistant that answers questions from uploaded documents and generates summaries, study guides, FAQs and audio overviews.",
    category: "Research, Literature Review and Academic Learning"
  },
  {
    id: 12,
    name: "Elicit",
    url: "https://elicit.com/",
    access: "Free tier",
    description: "An AI research assistant that helps locate academic papers, extract key findings and organise evidence for literature reviews.",
    category: "Research, Literature Review and Academic Learning"
  },
  {
    id: 13,
    name: "Consensus",
    url: "https://consensus.app/",
    access: "Free tier",
    description: "An academic search engine that uses AI to identify and summarise findings from peer-reviewed research papers.",
    category: "Research, Literature Review and Academic Learning"
  },
  {
    id: 14,
    name: "Semantic Scholar",
    url: "https://www.semanticscholar.org/",
    access: "Free",
    description: "An AI-supported scholarly search engine for finding research papers, authors, citations, related studies and influential publications.",
    category: "Research, Literature Review and Academic Learning"
  },
  {
    id: 15,
    name: "ResearchRabbit",
    url: "https://www.researchrabbit.ai/",
    access: "Free",
    description: "A visual literature-discovery platform that helps researchers explore related papers, authors and citation networks.",
    category: "Research, Literature Review and Academic Learning"
  },
  {
    id: 16,
    name: "Connected Papers",
    url: "https://www.connectedpapers.com/",
    access: "Free tier",
    description: "A visual research tool that creates graphs showing connections among related academic papers.",
    category: "Research, Literature Review and Academic Learning"
  },
  {
    id: 17,
    name: "SciSpace",
    url: "https://scispace.com/",
    access: "Free tier",
    description: "An AI research platform for discovering papers, understanding technical content, asking questions about PDFs and conducting literature reviews.",
    category: "Research, Literature Review and Academic Learning"
  },
  {
    id: 18,
    name: "Scite",
    url: "https://scite.ai/",
    access: "Limited free access",
    description: "A scholarly research platform that shows how publications have been cited, including supporting, contrasting and mentioning citations.",
    category: "Research, Literature Review and Academic Learning"
  },
  {
    id: 19,
    name: "Explainpaper",
    url: "https://www.explainpaper.com/",
    access: "Free tier",
    description: "An AI tool that explains difficult sentences, equations and concepts found in academic research papers.",
    category: "Research, Literature Review and Academic Learning"
  },
  {
    id: 20,
    name: "Litmaps",
    url: "https://www.litmaps.com/",
    access: "Free tier",
    description: "A literature-mapping tool that helps researchers discover, organise and monitor papers connected to a research topic.",
    category: "Research, Literature Review and Academic Learning"
  },

  // Programming, Application Development and Machine Learning
  {
    id: 21,
    name: "GitHub Copilot",
    url: "https://github.com/features/copilot",
    access: "Free tier",
    description: "An AI coding assistant that provides code suggestions, programming explanations, chat-based support and assistance inside development environments.",
    category: "Programming, Application Development and Machine Learning"
  },
  {
    id: 22,
    name: "Google AI Studio",
    url: "https://aistudio.google.com/",
    access: "Free tier",
    description: "A browser-based environment for experimenting with Gemini models, testing prompts and developing generative AI applications.",
    category: "Programming, Application Development and Machine Learning"
  },
  {
    id: 23,
    name: "Replit",
    url: "https://replit.com/",
    access: "Free tier",
    description: "A cloud-based programming environment with AI-assisted coding, application prototyping, collaboration and deployment tools.",
    category: "Programming, Application Development and Machine Learning"
  },
  {
    id: 24,
    name: "Cursor",
    url: "https://www.cursor.com/",
    access: "Free tier",
    description: "An AI-focused code editor that helps developers generate, understand, modify and debug code using natural-language instructions.",
    category: "Programming, Application Development and Machine Learning"
  },
  {
    id: 25,
    name: "Windsurf",
    url: "https://windsurf.com/",
    access: "Free tier",
    description: "An AI-powered development environment offering code completion, contextual assistance and agent-based coding workflows.",
    category: "Programming, Application Development and Machine Learning"
  },
  {
    id: 26,
    name: "Hugging Face",
    url: "https://huggingface.co/",
    access: "Free tier",
    description: "An open AI community and platform providing models, datasets, demonstrations and tools for building machine-learning applications.",
    category: "Programming, Application Development and Machine Learning"
  },
  {
    id: 27,
    name: "Google Colab",
    url: "https://colab.research.google.com/",
    access: "Free tier",
    description: "A hosted Jupyter Notebook environment that allows users to run Python and machine-learning experiments without local installation.",
    category: "Programming, Application Development and Machine Learning"
  },
  {
    id: 28,
    name: "Kaggle",
    url: "https://www.kaggle.com/",
    access: "Free",
    description: "A data-science platform offering public datasets, notebooks, computing resources, courses and machine-learning competitions.",
    category: "Programming, Application Development and Machine Learning"
  },
  {
    id: 29,
    name: "Ollama",
    url: "https://ollama.com/",
    access: "Free and open source",
    description: "A local AI platform for downloading and running open-source language models privately on a personal computer.",
    category: "Programming, Application Development and Machine Learning"
  },
  {
    id: 30,
    name: "LM Studio",
    url: "https://lmstudio.ai/",
    access: "Free for personal use",
    description: "A desktop application for discovering, downloading and running compatible language models locally and privately.",
    category: "Programming, Application Development and Machine Learning"
  },

  // Image Generation, Design and Presentation
  {
    id: 31,
    name: "Canva",
    url: "https://www.canva.com/",
    access: "Free tier",
    description: "An online design platform with AI-assisted presentation creation, image generation, writing, layout design and social-media content tools.",
    category: "Image Generation, Design and Presentation"
  },
  {
    id: 32,
    name: "Adobe Express",
    url: "https://www.adobe.com/express/",
    access: "Free tier",
    description: "A browser-based creative platform for designing posters, presentations, videos, social posts and other visual content using AI-assisted features.",
    category: "Image Generation, Design and Presentation"
  },
  {
    id: 33,
    name: "Adobe Firefly",
    url: "https://firefly.adobe.com/",
    access: "Free tier",
    description: "Adobe's generative AI platform for creating and editing images, graphics, text effects, audio and video using text instructions.",
    category: "Image Generation, Design and Presentation"
  },
  {
    id: 34,
    name: "Microsoft Designer",
    url: "https://designer.microsoft.com/",
    access: "Free tier",
    description: "An AI-assisted graphic design application for creating posters, invitations, social-media graphics, images and branded content.",
    category: "Image Generation, Design and Presentation"
  },
  {
    id: 35,
    name: "Ideogram",
    url: "https://ideogram.ai/",
    access: "Free tier",
    description: "A text-to-image generation platform particularly useful for posters, logos and images containing readable text.",
    category: "Image Generation, Design and Presentation"
  },
  {
    id: 36,
    name: "Leonardo AI",
    url: "https://leonardo.ai/",
    access: "Free tier",
    description: "A creative AI platform for generating and editing illustrations, concept art, design assets, photographs and short motion content.",
    category: "Image Generation, Design and Presentation"
  },
  {
    id: 37,
    name: "Bing Image Creator",
    url: "https://www.bing.com/images/create",
    access: "Free",
    description: "Microsoft's text-to-image service for generating original visual concepts and illustrations from written prompts.",
    category: "Image Generation, Design and Presentation"
  },
  {
    id: 38,
    name: "Playground AI",
    url: "https://playground.com/",
    access: "Free tier",
    description: "An AI design platform for generating images, editing visual content and producing creative assets from text prompts.",
    category: "Image Generation, Design and Presentation"
  },
  {
    id: 39,
    name: "remove.bg",
    url: "https://www.remove.bg/",
    access: "Limited free access",
    description: "An automated image-editing tool that detects and removes backgrounds from photographs.",
    category: "Image Generation, Design and Presentation"
  },
  {
    id: 40,
    name: "Clipdrop",
    url: "https://clipdrop.co/",
    access: "Free tier",
    description: "A collection of AI image tools for background removal, object cleanup, relighting, upscaling and image generation.",
    category: "Image Generation, Design and Presentation"
  },

  // Audio, Video, Speech and Multimedia Creation
  {
    id: 41,
    name: "CapCut",
    url: "https://www.capcut.com/",
    access: "Free tier",
    description: "A video-editing platform with AI-assisted captioning, background removal, script generation, voice tools and video enhancement.",
    category: "Audio, Video, Speech and Multimedia Creation"
  },
  {
    id: 42,
    name: "Descript",
    url: "https://www.descript.com/",
    access: "Free tier",
    description: "An audio and video editor that lets users edit recordings through text transcripts and provides AI-based transcription and content tools.",
    category: "Audio, Video, Speech and Multimedia Creation"
  },
  {
    id: 43,
    name: "ElevenLabs",
    url: "https://elevenlabs.io/",
    access: "Free tier",
    description: "An AI voice platform for converting text into natural-sounding speech and experimenting with multilingual voice generation.",
    category: "Audio, Video, Speech and Multimedia Creation"
  },
  {
    id: 44,
    name: "Otter.ai",
    url: "https://otter.ai/",
    access: "Free tier",
    description: "An AI transcription assistant that records conversations and generates searchable transcripts, summaries and meeting notes.",
    category: "Audio, Video, Speech and Multimedia Creation"
  },
  {
    id: 45,
    name: "Whisper",
    url: "https://github.com/openai/whisper",
    access: "Free and open source",
    description: "OpenAI's open-source speech-recognition model for transcribing and translating spoken audio.",
    category: "Audio, Video, Speech and Multimedia Creation"
  },
  {
    id: 46,
    name: "VEED",
    url: "https://www.veed.io/",
    access: "Free tier",
    description: "An online video editor offering automatic subtitles, transcription, background removal and other AI-assisted editing features.",
    category: "Audio, Video, Speech and Multimedia Creation"
  },
  {
    id: 47,
    name: "Lumen5",
    url: "https://lumen5.com/",
    access: "Free tier",
    description: "An AI-assisted video-creation platform that converts written content and ideas into short visual presentations and social videos.",
    category: "Audio, Video, Speech and Multimedia Creation"
  },
  {
    id: 48,
    name: "InVideo AI",
    url: "https://invideo.io/ai/",
    access: "Free tier",
    description: "A text-to-video platform that helps generate scripts, scenes, narration, subtitles and edited videos from written instructions.",
    category: "Audio, Video, Speech and Multimedia Creation"
  },
  {
    id: 49,
    name: "Suno",
    url: "https://suno.com/",
    access: "Free tier",
    description: "A generative music platform that creates songs, vocals and instrumental compositions from textual descriptions.",
    category: "Audio, Video, Speech and Multimedia Creation"
  },
  {
    id: 50,
    name: "Udio",
    url: "https://www.udio.com/",
    access: "Free tier",
    description: "An AI music-generation tool for creating and extending original songs and instrumental tracks from text prompts.",
    category: "Audio, Video, Speech and Multimedia Creation"
  }
];
