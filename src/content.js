// Every word and link on the site lives here. Edit this file to update the page.

export const links = {
  email: "anveshayadav396@gmail.com",
  linkedin: "https://www.linkedin.com/in/anvesha-yadav-51389b298/",
  github: "https://github.com/Anveshayadav28",
};

export const hero = {
  lead: "I train medical AI, then shrink it until it runs on a phone with no signal.",
};

export const chai = {
  title: "Come in, sit. I’ll pour the chai.",
  text: "I am a final-year Computer Science student who likes using technology on real problems, especially in healthcare and rural communities. Almost everything on this desk is a project of mine.",
};

// "id" ties each project to its object on the desk, see scene/objects.js
export const projects = [
  {
    id: "promoai", title: "PromoAI",
    text: "Reads the scripts of a short-drama series and returns ranked 20 to 60 second promo clips. An LLM proposes the cuts and code checks every one.",
    tech: "LLM, rule checks, Render",
    live: "https://promoai-zbl2.onrender.com",
  },
  {
    id: "asha", title: "ASHA",
    text: "An AI career guide that holds a real back-and-forth with students. React in front, a Node backend and an LLM behind it.",
    tech: "React.js, Node.js, LLM API",
    live: "https://asha-career-ai.netlify.app/",
    code: "https://github.com/Anveshayadav28/ASHA",
  },
  {
    id: "mandi", title: "Mandi",
    text: "A marketplace that connects farmers with service providers and explains government schemes. One push ships it live.",
    tech: "React.js, Node.js, MongoDB, Docker, GitHub Actions",
    live: "http://51.20.60.217",
    code: "https://github.com/Anveshayadav28/MANDI",
  },
  {
    id: "retina", title: "RetinaSense AI",
    text: "Finds retinal disease, predicts how it will progress and extracts biomarkers, across 9 ophthalmology datasets. 96.58% accuracy on retinal disease.",
    tech: "Python, TensorFlow, Keras, PyTorch",
  },
  {
    id: "vibeforge", title: "VibeForge",
    text: "A Spotify rethink with AI playlists and a journal that talks back, on local or cloud models.",
    tech: "React.js, Node.js, Ollama, Mistral-7B, Gemini 2.0 Flash",
  },
  {
    id: "sickle", title: "Sickle cell detection",
    text: "Checks blood smear images for sickle cell disease, fully offline, for clinics with no connection.",
    tech: "Flutter, TFLite, ONNX, EfficientNet-B0, YOLOv8, LSTM",
  },
  {
    id: "bp", title: "Hypertension classifier",
    text: "Put a fingertip on the phone camera. The app reads your pulse wave and classifies hypertension in real time, on the device.",
    tech: "Android, TFLite, PPG signal processing",
    code: "https://github.com/Anveshayadav28/Hypertension_App",
  },
];

export const about = {
  title: "That’s me",
  text: [
    "IIT Bhilai and IIIT Naya Raipur introduced me to optical image encryption, biomedical signals and edge AI.",
    "Away from the desk I enjoy public speaking, dancing, painting, reading and driving.",
  ],
};

export const skills = {
  Languages: ["Python", "Java", "JavaScript", "TypeScript", "Kotlin", "SQL", "HTML", "CSS", "C++"],
  "Frameworks and libraries": ["React.js", "Node.js", "TensorFlow", "Keras", "PyTorch", "Flutter (learning)"],
  "Tools and platforms": ["Git & GitHub", "Docker (learning)", "GitHub Actions", "TFLite", "ONNX", "Postman", "Android Studio"],
  Databases: ["MongoDB", "PostgreSQL", "Firebase", "Supabase"],
};

export const experience = [
  {
    when: "Apr to Jul 2026", title: "IIT Bhilai, Optics Research Lab", role: "AI/ML research intern",
    text: "Worked on AI-integrated optical image encryption, applying machine learning to optical and imaging systems.",
  },
  {
    when: "Jun to Aug 2025", title: "IIIT Naya Raipur", role: "Research intern, biomedical signal processing",
    text: "Built efficient inference pipelines for small devices, aimed at real healthcare use.",
  },
  {
    when: "Nov to Dec 2026", title: "Published in IJSRMES", role: "Vol. 1, Issue 5, pages 272 to 276",
    text: "Design of an Android-Based Cuffless Blood Pressure and Hypertension Monitoring System Using Smartphone PPG.",
  },
];
