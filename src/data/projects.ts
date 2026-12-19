import type { Project } from "./types";

import captioningImg from "@/assets/images/projects/enhanced-img-captioning.jpg";
import deltavPipelineImg from "@/assets/images/projects/deltavpipeline.png";
import monitoringImg from "@/assets/images/projects/monitoring.png";
import rayTracerImg from "@/assets/images/projects/global-illumination.png";
import glitterImg from "@/assets/images/projects/glitter-texture.png";
import pomochiImg from "@/assets/images/projects/pom.png";
import dahliaImg from "@/assets/images/projects/dahlia-fields.png";
import dahliaDialogue from "@/assets/images/projects/dahlia-dialogue.png";
import dahliaInterior from "@/assets/images/projects/dahlia-house-interior.png";
import dahliaPost from "@/assets/images/projects/dahlia-post-office.png";
import dahliaPlant from "@/assets/images/projects/dahlia-planting.png";
import pipeline3d from "@/assets/images/projects/3d-pipeline-demo.png";
import spotify from "@/assets/images/projects/spotify-viz.png";
import readers from "@/assets/images/projects/rr.png";
import autoviz from "@/assets/images/projects/m-study.png";
import mimc from "@/assets/images/projects/mimc.png";
import cnn from "@/assets/images/projects/cnn-examples.png";
import pos from "@/assets/images/projects/pos-system.png";
import earlyRay from "@/assets/images/projects/ray-tracer.png";
import critter from "@/assets/images/projects/critter-clicks.png";
import hanging from "@/assets/images/projects/hanging-on.png";
import inverse from "@/assets/images/projects/inverse-rendering.png";
import irises from "@/assets/images/projects/irises.png";
import whatTheDuck from "@/assets/images/projects/what-the-duck.png";
import nprInterfaceImg from "@/assets/images/projects/nprInterfaceImg.png";
import stylizationResultsImg from "@/assets/images/projects/stylizationResultsImg.jpg";
import systemArchitectureImg from "@/assets/images/projects/systemArchitectureImg.png";
import controlFidelityImg from "@/assets/images/projects/controlFidelityImg.png";
import magicMirrorCover from "@/assets/images/projects/magicmirrorcover.jpg";
import magicMirrorInUse from "@/assets/images/projects/magicmirrorinuse.jpg";
import magicMirrorSetup from "@/assets/images/projects/magicmirrorsetup.jpg";

export const projects: Project[] = [
  {
    id: "enhanced-image-captioning",
    slug: "enhanced-image-captioning",
    title: "Enhanced Image Captioning",
    shortDescription: "Fine-tuning image captioning models with richer Qwen2-VL-generated descriptions to improve semantic accuracy.",
    description: "A study of how richer, more detailed captions generated via Qwen2-VL-7B-Captioner affect image captioning models. A custom dataset contains over 6,600 Flickr8k images, each with five enhanced captions. ViT-GPT2, BLIP, and CNN-LSTM models were fine-tuned on both original and enhanced captions, then evaluated on the Flickr8k test set. Enhanced captions improved semantic metrics; BLIP Enhanced achieved a 32.07 CLIP score. All enhanced models showed limitations on n-gram metrics because of the shift in captioning style.",
    role: "Model fine-tuning & evaluation",
    year: "April-May 2026",
    sortDate: 202605,
    technologies: ["Python", "Hugging Face", "PyTorch", "NumPy", "Generative AI"],
    category: "archive",
    display: "gba",
    rotation: 1.5,
    accent: "green",
    image: captioningImg,
    links: [
      {
        label: "Image Captioning GitHub",
        href: "https://github.com/kaclark219/extended-image-captioning",
        external: true,
      },
    ],
  },
  {
    id: "npr-3dgs",
    slug: "npr-3dgs",
    title: "Artist-Directed NPR for 3DGS Through a Parameterized Style Space",
    shortDescription: "An interactive system for artist-directed stylization of 3D Gaussian Splatting scenes through intuitive, real-time controls.",
    description: "My graduate research explores non-photorealistic rendering (NPR) for 3D Gaussian Splatting (3DGS), giving artists greater control over the visual appearance of reconstructed 3D scenes. I developed an interactive rendering system with six adjustable style parameters: color palette, abstraction, stroke scale, directionality, elongation, and density. The system allows users to create expressive, painterly renderings without retraining the underlying scene. I evaluated the effectiveness and consistency of these controls across 540 experimental trials, supplemented by a vision-language model evaluation of visual specification adherence.",
    role: "",
    year: "Aug.-Dec. 2026",
    technologies: [
      "JavaScript",
      "Three.js",
      "WebGL",
      "GLSL",
      "3D Gaussian Splatting",
      "Python"
    ],
    category: "selected",
    display: "cassette",
    rotation: -2,
    accent: "blue",
    image: nprInterfaceImg,
    links: [
      {
        label: "NPR 3DGS GitHub",
        href: "https://github.com/kaclark219/controllable-npr-3dgs",
        external: true,
      },
    ],
    caseStudy: {
      overview:
        "A browser-based rendering system that enables artist-directed stylization of existing 3D Gaussian Splatting scenes through six independently adjustable appearance controls, without requiring scene retraining.",
      contributions: [
        "Parameterized style space with six controls: color palette, abstraction, stroke scale, directionality, elongation, and density",
        "Custom GLSL shader modifications for screen-space Gaussian geometry and color manipulation",
        "Spatial density selection using a 16×16 screen-space grid with per-cell sampling",
        "Editable artistic presets inspired by impressionism, watercolor, oil painting, and woodblock printing",
        "Automated control fidelity evaluation across 3 scenes, 3 camera views, and 540 experimental trials",
        "Vision-language model evaluation of visual specification adherence with 94.4% accuracy",
      ],
      architecture:
        "A Vite and Three.js browser application built on a modified GaussianSplats3D v0.4.7 renderer. User controls update shader uniforms and spatial sampling parameters, with vertex shaders handling covariance projection, stroke geometry, abstraction, and palette mapping before WebGL rasterization and alpha blending.",
      challenges: [
        "Preserving recognizable scene structure while introducing expressive, painterly stylization",
        "Designing independent appearance controls with predictable visual responses",
        "Separating abstraction and density through distinct primitive selection mechanisms",
        "Quantifying artistic properties using geometric and image-space metrics across different scenes and viewpoints",
      ],
      gallery: [
        {
          src: stylizationResultsImg,
          alt: "Comparison of the original 3DGS scene with impressionism, watercolor, oil paint, woodblock, and custom palette variations",
        },
        {
          src: systemArchitectureImg,
          alt: "System architecture detailing the browser application, modified Gaussian Splatting renderer, GPU shaders, and rendering pipeline",
        },
        {
          src: controlFidelityImg,
          alt: "Quantitative control fidelity results for directionality, abstraction, and density across the Garden, Kitchen, and Bicycle scenes",
        },
      ],
    },
  },
  {
    id: "magic-mirror",
    slug: "magic-mirror",
    title: "Magic Mirror",
    shortDescription:
      "Gesture-controlled AR try-on of historical museum garments.",
    description:
      "An interactive augmented reality experience developed in collaboration with the Genesee Country Village & Museum (GCVM). Visitors can browse and virtually try on pieces from the museum's historical clothing collection using touch-free gesture controls. I designed the system architecture and led the software implementation, combining real-time gesture recognition, 3D body tracking, and AR rendering to create an interactive magic mirror. Developed alongside Jessica Nguyen and Rylie Platt and exhibited at RIT's 11th Annual Frameless XR Showcase.",
    role: "Lead Developer & System Designer",
    year: "Aug.-Nov. 2026",
    sortDate: 202611,
    technologies: [
      "Unity 6",
      "C#",
      "Universal Render Pipeline",
      "Azure Kinect",
      "MediaPipe",
      "HLSL",
      "Blender",
      "Scaniverse",
    ],
    category: "selected",
    display: "gameboy",
    rotation: 1.5,
    accent: "green",
    image: magicMirrorCover,
    links: [
      {
        label: "Project Demo",
        href: "https://youtu.be/N4ef0y7CqSA",
        external: true,
      },
    ],
    caseStudy: {
      overview:
        "A touch-free AR installation that lets museum visitors explore and virtually wear historical garments without physically handling the original artifacts.",
      contributions: [
        "Designed the overall system architecture, including camera acquisition, gesture interaction, body tracking, and AR rendering pipelines",
        "Led the software implementation of the interactive experience in Unity 6 and C#",
        "Integrated Azure Kinect for real-time RGB-D camera acquisition and calibration",
        "Implemented gesture-controlled navigation with fingertip tracking, cursor smoothing, and dwell-based selection",
        "Developed an asynchronous hand-tracking pipeline with latest-frame processing to minimize interaction latency",
        "Implemented 3D body tracking using 33 MediaPipe pose landmarks, Kinect depth data, and camera intrinsics",
        "Developed dynamic humanoid rig positioning and scaling based on user body proportions",
        "Integrated four digitized historical garments modeled and rigged by teammates into the AR rendering pipeline",
        "Implemented calibrated virtual camera rendering and custom shader-based transparent garment compositing",
        "Designed and implemented a portrait-oriented interface with an animated introduction, interactive carousel, and live mirror mode",
      ],
      architecture:
        "A modular Unity 6 URP application receiving 720p RGB and depth frames at 30 FPS from an Azure Kinect. Separate hand and body tracking pipelines handle gesture-based navigation and real-time pose estimation. Hand landmarks drive a smoothed interaction cursor, while body landmarks are projected into 3D camera space using depth data and camera calibration to animate humanoid garment rigs. A calibrated virtual camera renders the selected garment to a transparent texture composited over the mirrored camera feed on a 720×1280 portrait display.",
      challenges: [
        "Designing a modular architecture that coordinates camera acquisition, landmark inference, user interaction, and real-time rendering",
        "Integrating Azure Kinect color and depth streams with Unity",
        "Maintaining responsive gesture controls while processing continuous camera frames",
        "Aligning virtual garments with the live camera feed through camera calibration and 3D pose estimation",
        "Reducing tracking jitter and adapting garment rigs to different body proportions",
        "Integrating independently produced 3D garment assets into a consistent runtime pipeline",
        "Designing an intuitive, touch-free interaction flow for visitors without prior AR experience",
      ],
      gallery: [
        {
          src: magicMirrorInUse,
          alt: "Visitor trying on a historical garment through real-time body tracking and AR rendering at Frameless",
        },
        {
          src: magicMirrorSetup,
          alt: "Magic Mirror hardware setup featuring an Azure Kinect depth camera, portrait display, and development workstation",
        },
      ],
    },
  },
  {
    id: "process-pipeline",
    slug: "data-pipeline-for-process-learning",
    title: "Data Pipeline for Process Learning",
    shortDescription:
      "Visual process-learning platform for Emerson DeltaV analytics + ML workflows.",
    description:
      "A visual process-learning platform for Emerson DeltaV that lets engineers build, execute, and monitor reusable industrial data analytics/machine learning workflows through a drag-and-drop interface. Built as an asynchronous DAG-based execution framework using Python asyncio, FastAPI, WebSockets, and React Flow, integrating data preparation, statistical analysis (DTW, Granger Causality, PCA), and machine learning (PLS, XGBoost, LSTM) while supporting concurrent pipeline execution and real-time monitoring.",
    role: "Graduate Software Engineering Intern (R&D/Engineering), Emerson Process Systems & Solutions",
    year: "May-July 2026",
    sortDate: 202607,
    technologies: [
      "Python",
      "React",
      "JavaScript",
      "asyncio",
      "FastAPI",
      "WebSockets",
      "React Flow",
    ],
    category: "archive",
    display: "cassette",
    rotation: -1.5,
    accent: "blue",
    image: deltavPipelineImg,
    links: [
      {
        label: "Project overview",
        href: "https://drive.google.com/file/d/1XAy-2qLt-NIiLxb7t6mQcbBGDBXTp0JX/view?usp=sharing",
        external: true,
      },
    ],
  },
  {
    id: "cuda-ray-tracer",
    slug: "cuda-ray-tracer",
    title: "CUDA Ray Tracer + Procedural Glitter",
    shortDescription:
      "CPU/GPU ray tracer with advanced shading, photon mapping, + a procedural glitter material.",
    description:
      "Implemented a C++/CUDA ray tracer that renders the same scenes on either CPU or GPU, then extended it with Phong shading, supersampling, multiple lights, recursive reflection/refraction, procedural checkerboard and Perlin noise textures, photon mapping, and tone reproduction. Also engineered a fully procedural glitter material using deterministic hash-driven lattice sampling with jitter, signed-distance flake shaping, triplanar sampling, and bump-style normal perturbation.. including visualization passes for mask, height, normal response, and rotation.",
    role: "",
    year: "Jan.-April 2026",
    technologies: ["C++", "CUDA", "CMake", "C", "Linear Algebra"],
    category: "selected",
    display: "cd",
    rotation: 1.5,
    accent: "red",
    image: rayTracerImg,
    links: [
      {
        label: "Glitter GitHub",
        href: "https://github.com/kaclark219/glitter-rendering",
        external: true,
      },
      {
        label: "Ray Tracer GitHub",
        href: "https://github.com/kaclark219/ray-tracer.git",
        external: true,
      },
    ],
    caseStudy: {
      overview:
        "A dual-path CPU/GPU ray tracer paired with a procedural glitter material researched and implemented in the same rendering codebase.",
      contributions: [
        "CPU and CUDA rendering paths for the same scenes",
        "Phong shading, supersampling, multi-light support, reflection/refraction",
        "Procedural textures, photon mapping, and tone reproduction",
        "Naive KD-tree acceleration for triangle-heavy meshes (e.g. Stanford Bunny): ~134s → ~52s on a test render, tree build under 2ms",
        "Procedural glitter flakes with triplanar sampling, SDF shaping, and debug visualization passes",
      ],
      architecture:
        "Shared scene description rendered through either a CPU path or CUDA kernels, with material evaluation supporting procedural textures and a dedicated glitter shading model.",
      challenges: [
        "Keeping CPU and GPU results consistent across lighting and material features",
        "Debugging flake scale, feathering, and sparkle response under warm and cool lighting",
      ],
      gallery: [
        {
          src: rayTracerImg,
          alt: "CUDA ray tracer render with global illumination features",
        },
        {
          src: glitterImg,
          alt: "Procedural glitter texture visualization",
        },
      ],
    },
  },
  {
    id: "dahlia-fields",
    slug: "dahlia-fields",
    title: "Dahlia Fields: Meet the Basement Dwellers",
    shortDescription:
      "Psychological horror flower shop sim with trust-based dialogue.",
    description:
      "Welcome to Dahlia Fields, a cozy little town with new friends, cute scenery, and an unsettling hunger growing beneath the surface. In this cozy farming sim turned psychological horror experience, you play as a florist who's just moved in... and brought something dark with them. Tend your flowerboxes by day. Befriend your neighbors. Fulfill their requests. Learn their secrets. And at night? Well, someone has to feed the basement.",
    role: "Project Manager, Creative Director, UI/UX Designer, Narrative Author, 2D Artist",
    year: "Jan.-April 2025",
    technologies: ["Unity", "C#", "Ink"],
    category: "selected",
    display: "ds",
    rotation: -1,
    accent: "green",
    image: dahliaImg,
    links: [
      {
        label: "Play on itch.io",
        href: "https://kaclark219.itch.io/dahlia-fields",
        external: true,
      },
      {
        label: "Trailer",
        href: "https://www.youtube.com/watch?v=U7xINoVDyug",
        external: true,
      },
    ],
    caseStudy: {
      overview:
        "A psychological horror flower-shop sim with trust-based dialogue, shipped to beta with a six-person team.",
      contributions: [
        "Project management and creative direction",
        "UI/UX design and 2D art",
        "Narrative authorship with trust-based dialogue systems (Ink)",
      ],
      outcomes: ["Beta release on itch.io", "Team of 6 · PC"],
      gallery: [
        { src: dahliaImg, alt: "Dahlia Fields cover art" },
        { src: dahliaDialogue, alt: "Dialogue screenshot" },
        { src: dahliaInterior, alt: "House interior screenshot" },
        { src: dahliaPost, alt: "Post office screenshot" },
        { src: dahliaPlant, alt: "Planting gameplay screenshot" },
      ],
    },
  },
  {
    id: "pomochi",
    slug: "pomochi",
    title: "Pomochi",
    shortDescription:
      "Desktop focus companion with Pomodoro timing, camera/screen focus modes, + a virtual pet.",
    description:
      "Winner of WiCHacks '26 Best Accessible UI/UX. Pomochi is a desktop focus companion that helps you stay productive using two real-time focus modes and a structured 25/5 Pomodoro system. In Camera Mode, Pomochi uses your webcam to detect distractions like phone usage or closed eyes, translating your habits into your virtual pet's mood and growth. In Screen Mode, it monitors keyboard and mouse activity across applications to determine whether you're actively working. Optional adaptive audio enhances the experience: calm lo-fi beats play while you're focused, and alert-style music cues you when attention drops.",
    role: "UI/UX Designer, Frontend Programmer",
    year: "Feb. 2026",
    technologies: [
      "JavaScript",
      "React",
      "Electron",
      "Python",
      "Flask",
      "OpenCV",
      "YOLO",
      "MediaPipe",
    ],
    category: "selected",
    display: "gba",
    rotation: 2,
    accent: "red",
    image: pomochiImg,
    links: [
      {
        label: "Devpost",
        href: "https://devpost.com/software/focus-buddy-wke39a",
        external: true,
      },
    ],
    caseStudy: {
      overview:
        "A desktop focus companion combining Pomodoro timing, dual focus-sensing modes, and a virtual pet.. awarded Best Accessible UI/UX at WiCHacks '26.",
      outcomes: ["WiCHacks '26 Best Accessible UI/UX"],
      contributions: [
        "Real-time Camera Mode distraction detection and Screen Mode activity monitoring",
        "25/5 Pomodoro loop tied to pet mood and growth",
        "Optional adaptive focus audio",
      ],
    },
  },



  // Archive (chronological shelf.. sorted in archive.ts)
  {
    id: "what-the-duck",
    slug: "what-the-duck",
    title: "What the Duck?",
    shortDescription:
      "Minigame-filled dating sim where you're bread in a duck pond.. romance or become lunch.",
    description:
      "Love is hard. Being bread is harder. A minigame-filled dating simulator where you're a piece of bread that just escaped the kitchen & found itself very popular in the backyard duck pond. Talk through branching conversations with four dateable ducks while managing love meters that decide friendship, romance, or lunch. Better dialogue options unlock by beating eight minigames.. four signature games tied to each duck plus a random pool. Built as a TypeScript monorepo with a React + Vite + Tailwind client, an Express API, shared dialogue/minigame packages, and Postgres (Tiger Data) with an in-memory fallback. Optional Grok (xAI) support can batch-generate extra dialogue offline.",
    role: "Lead Designer + Minigame Developer",
    year: "Nov. 2026",
    sortDate: 202610,
    technologies: [
      "TypeScript",
      "React",
      "Vite",
      "Tailwind",
      "Node.js",
      "PostgreSQL",
      "Drizzle",
      "Zustand",
    ],
    category: "archive",
    display: "ds",
    rotation: -2,
    accent: "green",
    image: whatTheDuck,
    links: [
      // {
      //   label: "Play",
      //   href: "https://www.playwhattheduck.us",
      //   external: true,
      // },
      // {
      //   label: "Minigames only",
      //   href: "https://www.playwhattheduck.us/?minigames",
      //   external: true,
      // },
      {
        label: "Devpost",
        href: "https://devpost.com/software/what-the-duck-2avkfn",
        external: true,
      },
    ],
    // caseStudy: {
    //   overview:
    //     "A joke idea that became a playable dating sim.. you are bread, the ducks are hungry, and the best dialogue options are locked behind eight minigames.",
    //   contributions: [
    //     "Branching conversations with four ducks + love meters for friendship, romance, or lunch",
    //     "Eight minigames (Pixel Paint, Bullet Hell, Bread Snake, Slide Puzzle, Simon Quacks, Flappy Duck, Rhythm Quacker, Duckling Dash) gating better dialogue",
    //     "TypeScript monorepo.. React/Vite client, Express API, shared dialogue + minigame registry, Postgres/Tiger Data with in-memory fallback",
    //     "Hand-drawn characters, backgrounds, + character writing for each duck",
    //   ],
    //   challenges: [
    //     "Wiring frontend, backend, + database under a 25-hour hackathon clock",
    //     "Fitting eight minigames, four storylines, + a concerning amount of duck lore into one weekend",
    //   ],
    //   outcomes: [
    //     "Best Use of Tiger Data + Honorable Mention (Game), hack.coms 2026",
    //   ],
    //   gallery: [
    //     {
    //       src: whatTheDuck,
    //       alt: "What the Duck? title art with bread character in a duck pond",
    //     },
    //   ],
    // },
  },
  {
    id: "process-monitoring",
    slug: "process-monitoring-platform",
    title: "Dynamic Rule-Based Process Monitoring Platform",
    shortDescription:
      "Multi-agent industrial monitoring with YAML rule agents + real-time alerts.",
    description:
      "Multi-agent industrial monitoring platform that ingests historian process data into a shared-memory state model, enabling coordinated evaluation of equipment conditions across independent agents. Utilizes a dynamic rule engine and web-based control interface that converts YAML-defined operational policies into runtime Rule Agents, generating violations and operator recommendations for real-time data ingestion.",
    role: "",
    year: "July-Aug. 2026",
    sortDate: 202608,
    technologies: ["Go", "SQLite", "HTML", "JavaScript"],
    category: "archive",
    display: "cd",
    rotation: 1,
    accent: "blue",
    image: monitoringImg,
    links: [
      {
        label: "GitHub",
        href: "https://github.com/kaclark219/process-engine",
        external: true,
      },
    ],
    // caseStudy: {
    //   overview:
    //     "Multi-agent industrial monitoring platform that ingests historian process data into a shared-memory state model for coordinated equipment evaluation.",
    //   contributions: [
    //     "Shared-memory state model for historian process data ingestion",
    //     "Dynamic rule engine converting YAML operational policies into runtime Rule Agents",
    //     "Web-based control interface with real-time violations and operator recommendations",
    //   ],
    //   architecture:
    //     "Independent agents evaluate equipment conditions against a shared state model; YAML policies become Rule Agents that emit alerts during live data ingestion.",
    //   outcomes: ["July-Aug. 2026"],
    //   gallery: [
    //     {
    //       src: monitoringImg,
    //       alt: "Rule creation form and real-time alerts for the process monitoring platform",
    //     },
    //   ],
    // },
  },
  {
    id: "graphics-3d",
    slug: "3d-graphics-pipeline",
    title: "3D Graphics Pipeline",
    shortDescription:
      "Complete 3D pipeline in Python with multiple shading models + textures.",
    description:
      "Developed a complete 3D graphics pipeline in Python that adheres to OpenGL conventions, with buffers, shader code, and a single rendering call that uses them in different contexts for flexibility. Shading systems include Phong, Gouraud, Gooch, image texture mapping, and procedural texture generation.",
    role: "",
    year: "Sept.-Dec. 2025",
    sortDate: 202512,
    technologies: ["Python", "PyGLM", "NumPy", "PyGame", "Linear Algebra"],
    category: "archive",
    display: "cd",
    rotation: -1.5,
    accent: "blue",
    image: pipeline3d,
    links: [
      {
        label: "GitHub",
        href: "https://github.com/kaclark219/3d-rasterization-pipeline",
        external: true,
      },
    ],
  },
  {
    id: "graphics-2d",
    slug: "2d-graphics-pipeline",
    title: "2D Graphics Pipeline",
    shortDescription:
      "Lightweight 2D pipeline with barycentric rasterization + scene graphs.",
    description:
      "Designed a lightweight 2D graphics pipeline in Python that follows OpenGL conventions end-to-end: vertices flow through model to normalize to view transforms, then hit a rasterizer on CPU. Triangles are filled using a barycentric test with smooth per-pixel color interpolation and Sutherland-Hodgman polygon clipping, plus a scene graph for hierarchical modeling.",
    role: "",
    year: "Aug.-Sept. 2025",
    sortDate: 202509,
    technologies: ["Python", "PyGLM", "NumPy", "PyGame"],
    category: "archive",
    display: "gba",
    rotation: -2,
    accent: "green",
    image: irises,
    links: [
      {
        label: "GitHub",
        href: "https://github.com/kaclark219/2d-rasterization-pipeline",
        external: true,
      },
    ],
  },
  {
    id: "spotify-viz",
    slug: "spotify-music-visualizer",
    title: "Spotify Music Visualizer",
    shortDescription:
      "Real-time 3D music visualization driven by Spotify playback + audio features.",
    description:
      "Real-time music visualization tool connected to Spotify's Web Playback API that generates dynamic 3D visualizations based on song data, while analyzing audio features like frequency and volume in real time.",
    role: "",
    year: "March-April 2025",
    sortDate: 202504,
    technologies: [
      "Svelte",
      "TypeScript",
      "Three.js",
      "WebGL",
      "Spotify Web API",
      "Web Audio API",
    ],
    category: "archive",
    display: "cassette",
    rotation: -1,
    accent: "green",
    image: spotify,
    links: [
      {
        label: "GitHub",
        href: "https://github.com/kaclark219/Spotify-Music-Visualizer",
        external: true,
      },
    ],
  },
  {
    id: "art-cnn",
    slug: "art-style-classification",
    title: "Art Style Classification",
    shortDescription:
      "Classical ML + EfficientNet CNN classifier for painting styles (>84% test accuracy).",
    description:
      "Trained and evaluated an art style classifier for famous paintings using both classical models (k-NN, decision tree forest, SVM) and a CNN with EfficientNetB0 transfer learning, achieving >84% testing accuracy across five categories.",
    role: "",
    year: "Sept.-Nov. 2025",
    sortDate: 202511,
    technologies: [
      "Python",
      "TensorFlow",
      "Scikit-learn",
      "NumPy",
      "Pandas",
      "Matplotlib",
    ],
    category: "archive",
    display: "ds",
    rotation: 1.5,
    accent: "red",
    image: cnn,
    links: [
      {
        label: "GitHub",
        href: "https://github.com/kaclark219/CSCI-635-01-Group-2",
        external: true,
      },
    ],
  },
  {
    id: "critter-clicks",
    slug: "critter-clicks",
    title: "Critter Clicks",
    shortDescription:
      "Cozy wildlife photography game jam entry with timing-based capture.",
    description:
      "Made for Chillennium 2025. Play as an aspiring wildlife photographer tasked with capturing animals in the savanna by learning behavioral patterns and timing shots.",
    role: "Lead Programmer, Assistant Designer (UI/UX)",
    year: "Feb. 2025",
    sortDate: 202502,
    technologies: ["Unity", "C#"],
    category: "archive",
    display: "gba",
    rotation: 2,
    accent: "blue",
    image: critter,
    links: [
      {
        label: "Play",
        href: "https://kaclark219.itch.io/critter-clicks",
        external: true,
      },
    ],
  },
  {
    id: "inverse-rendering",
    slug: "inverse-rendering",
    title: "Inverse Rendering of Scene Lighting",
    shortDescription:
      "Synthetic inverse-rendering research for theatrical lighting reconstruction.",
    description:
      "As part of an independent study for the XR Live VIP program, researched reconstructing interpretable theatrical lighting from images using a synthetic inverse-rendering pipeline that predicts discrete light sources with meaningful attributes.",
    role: "Independent study researcher, XR Live VIP",
    year: "Jan.-April 2026",
    sortDate: 202604,
    technologies: [
      "Python",
      "TensorFlow",
      "Blender",
      "NumPy",
      "Pandas",
      "Scikit-learn",
    ],
    category: "archive",
    display: "gameboy",
    rotation: 2,
    accent: "blue",
    image: inverse,
    links: [],
  },
  {
    id: "readers-recs",
    slug: "readers-recs",
    title: "Reader's Recs",
    shortDescription:
      "Social cataloging platform with ML book recommendations.",
    description:
      "A social cataloging platform offering personalized book recommendations, user reviews, collection organization, and community features. The built-in ML recommendation algorithm allows users to discover new books based on reading history and preferences. Achieved 2x higher satisfaction than Goodreads in a user study (5.2 vs. 2.6 out of 7).",
    role: "Lead Frontend Developer",
    year: "Feb.-May 2025",
    sortDate: 202505,
    technologies: [
      "Python",
      "Flask",
      "React",
      "MongoDB",
      "SentenceTransformers",
      "Scikit-learn",
    ],
    category: "archive",
    display: "gameboy",
    rotation: 1,
    accent: "green",
    image: readers,
    links: [
      {
        label: "GitHub",
        href: "https://github.com/kaclark219/Readers-Recs",
        external: true,
      },
    ],
  },

  // Archive-leaning projects still addressable as projects
  {
    id: "autoviz",
    slug: "autoviz",
    title: "AUTOVIZ",
    shortDescription:
      "AI-powered visualization tool with co-authored research comparison.",
    description:
      "Part of a larger research project, AUTOVIZ automatically generates insightful visualizations from raw datasets and user input contextualization.",
    role: "Co-author/developer",
    year: "Sept.-Dec. 2024",
    sortDate: 202412,
    technologies: ["Python", "OpenAI Assistants API", "Pandas", "Matplotlib"],
    category: "archive",
    display: "cd",
    rotation: -2,
    accent: "blue",
    image: autoviz,
    links: [
      {
        label: "GitHub",
        href: "https://github.com/kaclark219/autoviz",
        external: true,
      },
    ],
  },
  {
    id: "mimc",
    slug: "make-it-make-cents",
    title: "Make It Make Cents",
    shortDescription:
      "Financial literacy web experience.. Best Domain at TAMU Datathon 2024.",
    description:
      "Created for Capital One's Challenge at TAMU Datathon 2024 as a solution to low financial literacy skills in children and young teens. Designed and programmed alone; won Best Domain from Major League Hacking.",
    role: "",
    year: "Nov. 2024",
    sortDate: 202411,
    technologies: ["Svelte", "JavaScript", "Node.js", "Sass", "Figma"],
    category: "archive",
    display: "gameboy",
    rotation: 1.5,
    accent: "green",
    image: mimc,
    links: [
      {
        label: "Devpost",
        href: "https://devpost.com/software/make-it-make-cents",
        external: true,
      },
    ],
  },
  {
    id: "pos",
    slug: "fast-food-pos",
    title: "Fast Food POS Web App",
    shortDescription:
      "Agile full-stack POS with kitchen tickets, reports, + accessibility APIs.",
    description:
      "A web application developed in an Agile team to allow authenticated users to view the menu, place orders, view/complete kitchen tickets, edit menu items/ingredients, and view monetary reports.",
    role: "Agile team developer",
    year: "March-May 2024",
    sortDate: 202405,
    technologies: [
      "TypeScript",
      "React",
      "Node.js",
      "PostgreSQL",
      "Adobe XD",
    ],
    category: "archive",
    display: "cassette",
    rotation: -1.5,
    accent: "red",
    image: pos,
    links: [
      {
        label: "GitHub",
        href: "https://github.com/csce-315-331-2024a/project-3-full-stack-agile-web-project-3-team-11",
        external: true,
      },
    ],
  },
  {
    id: "hanging-on",
    slug: "hanging-on",
    title: "Hanging On",
    shortDescription: "Choose-your-own-adventure narrative survival game jam demo.",
    description:
      "Made for Chillennium 2024. A narrative survival demo about balancing life and humanity across branching choices.",
    role: "",
    year: "Feb. 2024",
    sortDate: 202402,
    technologies: ["Java", "Java Swing"],
    category: "archive",
    display: "gameboy",
    rotation: 2,
    accent: "red",
    image: hanging,
    links: [
      // {
      //   label: "Play",
      //   href: "https://kaclark219.itch.io/hanging-on",
      //   external: true,
      // },
      {
        label: "GitHub",
        href: "https://github.com/kaclark219/chillenium-24",
        external: true,
      },
    ],
  },
  {
    id: "early-ray",
    slug: "early-ray-tracer",
    title: "Ray Tracer (2023)",
    shortDescription:
      "Recursive OpenGL ray tracer with .obj geometry, mirrors, + shadows.",
    description:
      "Created for a final project: a recursive ray tracer in OpenGL using C++ and tinyobjloader that can handle spheres, planes, imported .obj geometry, mirrored surfaces, and multiple light sources/shadows.",
    role: "",
    year: "Oct.-Nov. 2023",
    sortDate: 202311,
    technologies: ["C++", "OpenGL", "tinyobjloader"],
    category: "archive",
    display: "cd",
    rotation: -1,
    accent: "blue",
    image: earlyRay,
    links: [{ label: "GitHub", href: "https://github.com/kaclark219", external: true }],
  },
];

export const selectedWork = projects.filter((p) => p.category === "selected");

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}
