export const portfolioData = {
  personal: {
    name: "Abhishek Gaur",
    role: "Electronics Engineer (Defence Technology) · Hardware & IoT Innovator",
    university: "Rashtriya Raksha University (RRU)",
    degree: "B.Tech in Electronics Engineering (Specialization in Defence Technology)",
    specialization: "Defence Technology",
    location: "Rashtriya Raksha University, Gandhinagar, Gujarat, India",
    email: "gaurabhishek2309@gmail.com",
    institutionalEmail: "26beedt005@student.rru.ac.in",
    phone: "+91 94246 30318",
    github: "https://github.com/abhi23gaur07",
    linkedin: "https://www.linkedin.com/in/abhishek-gaur-855a3b388/?isSelfProfile=true",
    avatar: "/profile.jpg",
    resumeUrl: "/Abhishek_Gaur_Resume.pdf",
    bio: "Full Stack & Embedded IoT Developer bridging physical hardware and web applications. Experienced in developing responsive, real-time dashboards and interfacing microcontrollers with scalable cloud backends using modern JavaScript, C/C++, and IoT protocols. Committed to building robust, data-driven connected products that deliver measurable real-world impact.",
    quote: "Be a living electronic circuit: Practice resistance where needed, like a Resistor. Preserve energy where needed, like a Capacitor. Direct energy where needed, like a Diode. And above all, be driven by a purpose, like an Integrated Circuit.",
    stats: [
      { label: "Major", value: "Electronics Engineering", context: "B.Tech Undergraduate" },
      { label: "Specialization", value: "Defence Technology", context: "Rashtriya Raksha University" },
      { label: "Core Competency", value: "Embedded & IoT", context: "Firmware & Circuitry" },
      { label: "Flagship Repositories", value: "4+", context: "Aqua Saviour, Nexus Nurture, Social Ears & More" }
    ]
  },

  workflow: {
    badge: "Engineering Methodology",
    heading: "Here's How I Turn Ideas Into Real-World Applications",
    description: "I follow an end-to-end, structured engineering methodology to transform raw concepts and problem statements into reliable, field-tested embedded devices and connected platforms.",
    steps: [
      {
        number: "01",
        title: "Research & Problem Statement Analysis",
        subtitle: "Groundwork & Feasibility Study",
        description: "Every successful project starts with identifying genuine operational pain points. I dissect real-world requirements, assess edge vs. cloud computing trade-offs, conduct sensor feasibility analyses, and define strict power, thermal, and bandwidth boundaries.",
        tags: ["Problem Framing", "Feasibility Study", "Sensor Trade-offs", "Power Budgeting"]
      },
      {
        number: "02",
        title: "Circuit Design & Component Selection",
        subtitle: "Hardware Architecture & Schematics",
        description: "Selecting optimal microcontrollers (ARM Cortex-M, STM32, ESP32, Arduino) based on processing power, peripherals, and pinout mapping. Designing circuit schematics with proper voltage regulation, noise isolation, pull-up/pull-down topologies, and reliable communication buses.",
        tags: ["Microcontroller Selection", "Schematic Design", "Bus Protocols (I2C/SPI)", "Power Regulation"]
      },
      {
        number: "03",
        title: "Firmware & Hardware Prototyping",
        subtitle: "Low-Level Coding & Assembly",
        description: "Developing robust, modular firmware in Embedded C/C++ or Python. Structuring deterministic finite state machines, interrupt service routines, hardware debouncing, sensor calibration, and rapid breadboard verification before custom PCB fabrication.",
        tags: ["Embedded C/C++", "State Machines", "Sensor Calibration", "Breadboard Verification"]
      },
      {
        number: "04",
        title: "Cloud Telemetry, Testing & Deployment",
        subtitle: "Edge-to-Cloud & Field Validation",
        description: "Bridging physical hardware to web backends via MQTT, HTTP, and WebSockets. Implementing offline-to-online sync buffers, automated alerts (such as WhatsApp/email alerts), stress-testing under extreme field conditions, and final field deployment.",
        tags: ["MQTT & HTTP APIs", "Offline Buffering", "Automated Alerts", "Field Validation"]
      }
    ]
  },

  projects: [
    {
      id: "aqua-saviour",
      repoName: "AQUA-SAVIOUR",
      title: "Aqua Saviour 💧 · AI-Powered Underground Pipeline Crack & Leakage Detector",
      shortTitle: "Aqua Saviour",
      category: "Smart Infrastructure IoT · Acoustic ToF & GIS Telemetry",
      featured: true,
      githubUrl: "https://github.com/abhi23gaur07/AQUA-SAVIOUR",
      demoUrl: "https://aqua-saviour-iota.vercel.app",
      year: "2026",
      period: "2026 – Present",
      role: "Lead & Project Head (Present)",
      roleStatus: "Present",
      badge: "Smart Infrastructure IoT",
      status: "Live Deployment · 2026 Present",
      summary: "An end-to-end underground pipeline crack and leakage localization platform using low-cost ESP32 wireless sensor nodes, INMP441 I²S MEMS acoustic hydrophones, Time-of-Flight (ToF) cross-correlation math, and 3D/GIS hydro-geological moisture surveillance to prevent road bursts without blind excavation.",
      fullDescription: "Engineered to solve the critical problem of hidden underground pipeline leaks and sudden road bursts across Indian cities. Aqua Saviour clamps non-invasive INMP441 I²S MEMS omnidirectional microphones and solar-powered ESP32-WROOM-32D + NEO-6M GPS nodes onto buried PVC/ductile-iron water mains. By computing the Time-of-Flight arrival difference (Δt) of 820 Hz–1.25 kHz acoustic waves between adjacent nodes and fusing it with live 5-layer Open-Meteo & NASA POWER SMAP soil moisture telemetry, the 10-portal React + Three.js GIS command center pinpoints subsurface leaks to centimeter accuracy before surface infrastructure collapses.",
      highlights: [
        "Time-of-Flight (ToF) acoustic cross-correlation pinpointing buried leaks (X = (D + v·Δt)/2) without destructive road excavation",
        "Interactive 3D Underground Cutaway Model (Three.js/WebGL) visualizing 5cm asphalt, 15cm soil strata, 10cm pressurized PVC pipe, and acoustic wave rings",
        "10-Portal Multi-Role GIS Command Center with Satellite Node Telemetry (N01–N04), R-01/R-02 Valve Relay Controls, and 5 RBAC Engineering Roles",
        "Live 5-Layer Open-Meteo (0–100cm) & NASA POWER SMAP Hydro-Geological Soil Moisture & Pore-Pressure Risk Heatmaps",
        "Ultra-low-cost (~₹1,010/node) solar-powered ESP32 + INMP441 I²S + NEO-6M GPS edge hardware architecture"
      ],
      techStack: ["ESP32-WROOM-32D", "INMP441 I²S MEMS", "NEO-6M GPS", "Three.js / WebGL", "React 19", "Leaflet GIS", "Open-Meteo & NASA SMAP API", "Acoustic ToF DSP", "Tailwind CSS"],
      stats: {
        localizationError: "< ±15 cm ToF",
        nodeCost: "₹1,010 / Node",
        architecture: "10 GIS & 3D Portals"
      }
    },
    {
      id: "nexus-nurture",
      repoName: "NEXUS-NURTURE",
      title: "Nexus Nurture 🏠 · Next-Gen 3D Smart Home & Edge Energy Automation Platform",
      shortTitle: "Nexus Nurture",
      category: "Smart Living IoT · Spatial mmWave & Edge HVAC Control",
      featured: true,
      githubUrl: "https://github.com/abhi23gaur07/NEXUS-NURTURE",
      demoUrl: "https://nexus-nurture-lake.vercel.app",
      year: "2026",
      period: "2026 – Present",
      role: "Lead & Project Head (Present)",
      roleStatus: "Present",
      badge: "Smart Living & Energy IoT",
      status: "Live Deployment · 2026 Present",
      summary: "A next-generation IoT smart living and electrical energy conservation platform featuring interactive 3D smart home visualization, spatial 24GHz mmWave human presence & micro-motion sensing, load-cell seated occupancy fusion, and instant edge Smart AC airflow automation.",
      fullDescription: "Designed for modern energy-conscious smart homes, Nexus Nurture eliminates wasted electrical power by fusing 24GHz spatial mmWave radar (tracking distance, azimuth angle, and breathing micro-motion energy) with furniture load-cell weight sensors and real-time temperature/humidity/CO₂ telemetry across distributed ESP32 room nodes. Instead of cooling empty spaces, its deterministic edge state machine actuates motorized HVAC louvers ('Target Follow' & 'Ceiling Indirect Coanda' modes) and integrates sleep-cycle biometric thermal regulation, voice/Siri shortcuts, and an interactive 3D architectural digital twin.",
      highlights: [
        "Spatial 24GHz mmWave Radar + Load-Cell Sensor Fusion tracking occupant distance, azimuth (-22°), and seated micro-motion energy",
        "Instant Edge Smart AC Actuation with motorized servo louver steering (Follow-Me, Desk Comfort, and Indirect Coanda modes)",
        "Interactive 3D Smart Home Architectural Digital Twin with live room-by-room ESP32 mesh telemetry (Temp, Humidity, CO₂, RSSI)",
        "Sleep-Cycle Biometrics Dashboard dynamically adjusting nocturnal thermal setpoints to save electrical energy",
        "Built-in Edge Payload Console, Node Mesh Topology Viewer, and Voice / Siri Shortcut Automation"
      ],
      techStack: ["ESP32 Mesh Nodes", "24GHz mmWave Radar", "Load-Cell ADC", "Three.js / 3D Twin", "React 19 & TypeScript", "Edge HVAC Servo Control", "Voice & Siri Webhooks", "Tailwind CSS"],
      stats: {
        energySavings: "Up to 38% HVAC",
        edgeLatency: "< 15ms Actuation",
        sensorFusion: "mmWave + Load Cell"
      }
    },
    {
      id: "social-ears",
      repoName: "SOCIALEARS-BY-DELTA-NEURONS",
      title: "Social Ears 🤟 · Two-Way Offline ISL ↔ Speech & 3D AI Avatar Translator",
      shortTitle: "Social Ears",
      category: "Edge AI & Accessibility · Two-Way Offline ISL & 3D Avatar",
      featured: true,
      githubUrl: "https://github.com/abhi23gaur07/SOCIALEARS-BY-DELTA-NEURONS",
      demoUrl: "https://socialears-by-delta-neurons.vercel.app",
      year: "2026",
      period: "2026 – Present",
      role: "Head & Team Lead (Present)",
      roleStatus: "Present",
      badge: "Edge AI & Accessibility",
      status: "Live Deployment · Offline PWA",
      summary: "A 100% offline, two-way Indian Sign Language (ISL) ↔ Speech & 3D AI Avatar translator built for public counters (banks, railways, hospitals) by Team Delta Neurons. Runs a quantized Dual-Head MS-TCN + Bi-GRU ONNX model, MediaPipe 204-dim landmark tracking, and a 60 FPS female 3D interpreter purely on-device — even in Airplane Mode.",
      fullDescription: "Spearheaded as Head & Team Lead of Team Delta Neurons for Problem Statement PS2 (Indian Sign Language to Speech, Both Ways). Millions of Deaf citizens in India face communication barriers at everyday public service counters where staff rarely know ISL. Social Ears solves this completely offline on mid-range Android phones and desktops: it captures continuous multi-sign ISL streams with both hands and facial Non-Manual Markers (NMMs), extracts signer-normalized 204-dimensional features via local MediaPipe Tasks, decodes glosses and sentence modality (Statement / Yes-No / WH-Question / Negation) in 1.62 ms using a 3.08 MB QUInt8 ONNX Dual-Head MS-TCN + 2-Layer Bi-GRU + CTC model, and speaks natural English via local TTS. Replies from hearing staff are translated back into ISL SOV + WH-final grammar (with ₹ currency expansion and fingerspelling fallback) signed by a pre-rigged female 3D AI interpreter featuring 113 baked animation clips and 52 ARKit facial NMM blendshapes.",
      highlights: [
        "0.89% WER, 96.7% Sentence Accuracy & 99.7% Modality Accuracy across 994 unseen-signer test clips (NVIDIA RTX 5050 CUDA)",
        "Dual-Head MS-TCN + 2-Layer Bi-GRU + CTC model quantized to 3.08 MB QUInt8 ONNX running in 1.62 ms CPU latency",
        "100% Offline-First PWA (77.62 MB Service Worker + IndexedDB bundle) with Phone Eco Mode (18 FPS / 320×240) for mid-range Android",
        "Pre-rigged Female 3D AI Interpreter (isl_girl_animated.glb) with 113 baked AnimationClips, One-Euro IK & 52 ARKit facial NMMs",
        "111 ISL Glosses, 48 continuous sentence templates, 180° split-screen counter mode & 2-second custom sign teaching"
      ],
      techStack: ["PyTorch CUDA", "ONNX Runtime Web", "MediaPipe Tasks", "Three.js / GLB Avatar", "TypeScript", "Vite PWA", "ISL SOV NLP", "IndexedDB & SW", "Python"],
      stats: {
        wordErrorRate: "0.89% WER",
        sentenceAcc: "96.7% Acc",
        architecture: "113 3D Clips · 1.62ms"
      }
    },
    {
      id: "delta-neurons",
      repoName: "DELTA-NEURONS-",
      title: "Delta Neurons 🧠 · AI-Assisted Cognitive Healthcare Platform for NER",
      shortTitle: "Delta Neurons",
      category: "Assistive IoT & Cognitive Healthcare",
      featured: true,
      githubUrl: "https://github.com/abhi23gaur07/DELTA-NEURONS-",
      demoUrl: "https://delta-neurons.vercel.app",
      year: "2026",
      period: "2026 – Present",
      role: "Lead & Project Head (Present)",
      roleStatus: "Present",
      badge: "Healthcare Innovation",
      status: "Deployed Prototype · 2026 Present",
      summary: "An AI-powered cognitive stimulation, reminiscence therapy, and memory assistance platform engineered specifically for elderly dementia patients in India's North Eastern Region (NER).",
      fullDescription: "Engineered to overcome severe healthcare infrastructure and connectivity hurdles in remote North Eastern India. Features an innovative Automatic Offline-to-Online Synchronization Engine with local buffer queuing so elderly patients can play cognitive games, log hydration, and take medications even with zero internet. The platform features Assamese and NER regional linguistic and sensory localization, providing familiar folk music (Bihu), cultural imagery, and telemetry dashboards for doctors and caregivers.",
      highlights: [
        "Proprietary Offline-to-Online Synchronization Engine via local storage buffer queue",
        "Culturally curated Reminiscence Sensory Stimuli tailored for North Eastern heritage",
        "Tri-role Portal ecosystem: Accessible Patient Game UI, Caregiver Logs, Doctor Telemetry",
        "Cognitive degradation telemetry tracking reaction times and score regressions",
        "Lightweight architecture built without heavy framework bloat for maximum accessibility"
      ],
      techStack: ["Node.js Native", "SQLite (node:sqlite)", "Offline Telemetry Sync", "Linguistic Localization", "HTML5 / Audio API", "CSS3", "JavaScript"],
      stats: {
        syncCapability: "100% Offline-First",
        languages: "MULTILINGUAL/NER",
        telemetry: "Real-time Reaction Analytics"
      }
    }
  ],

  // ONLY SECTION WITH SIH ACHIEVEMENTS AS REQUESTED
  achievements: [
    {
      id: "sih-rru-winner",
      rank: "#1 in Hardware Category",
      overallRank: "#8 Overall Category",
      title: "Smart India Hackathon (SIH) — Rashtriya Raksha University Internal Round",
      venue: "Rashtriya Raksha University (RRU)",
      location: "Gandhinagar, Gujarat",
      year: "2026 – Present",
      type: "Competitive Hackathon Win",
      highlight: true,
      description: "Secured 1st Place in the Hardware Category and 8th Place in the Overall Category among the top 64 teams at the university-wide SIH Internal Round. Competed against multidisciplinary engineering teams by demonstrating an end-to-end working hardware prototype that merged microcontrollers, sensor arrays, and low-latency digital communication.",
      takeaways: [
        "Honored with #1 Hardware position by academic and industry jury panels",
        "Pioneered rapid embedded hardware troubleshooting and live demonstration under tight deadlines",
        "Demonstrated technical leadership, agile problem solving, and circuit optimization"
      ],
      tags: ["SIH Internal Round", "Rank #1 Hardware", "Rank #8 Overall", "Embedded Systems", "Rashtriya Raksha University"]
    },
    {
      id: "kaya-hackathon-finalist",
      rank: "Top 10 Finalist (Out of 240 Teams)",
      overallRank: "National Offline Finals · IIT Roorkee",
      title: "KAYA Software Hackathon — National Hackathon, IIT Roorkee",
      venue: "Co-hosted by IIT Roorkee (Team Delta Neurons · SASET, RRU)",
      location: "IIT Roorkee Campus · Offline Finals: 29–31 January",
      year: "2026 – 2027",
      type: "National Hackathon Finalist",
      highlight: true,
      linkedinUrl: "https://lnkd.in/p/dD6m7qMD",
      mentor: "Vikram Maurya Sir",
      description: "Team Delta Neurons (representing SASET, Rashtriya Raksha University) cleared all online screening rounds to qualify for the offline finals of the KAYA Software Hackathon, co-hosted by IIT Roorkee (29–31 January). Secured a Top 10 spot out of 240 competing teams in the very first year of engineering.",
      takeaways: [
        "Qualified Top 10 out of 240 teams nationwide in the very first year of engineering",
        "Cleared all online evaluation rounds to earn an on-campus pitch at IIT Roorkee (29–31 January)",
        "Represented SASET, Rashtriya Raksha University as Team Delta Neurons",
        "Guided and supported by Mentor Vikram Maurya Sir"
      ],
      tags: ["IIT Roorkee", "KAYA Hackathon", "Top 10 / 240 Teams", "Team Delta Neurons", "AI & Software", "SASET · RRU"]
    },
    {
      id: "rru-tech-showcase",
      rank: "Institutional Honors",
      overallRank: "Top Electronics Innovator",
      title: "RRU Engineering & Technology Innovation Showcase",
      venue: "School of Engineering & Technology, RRU",
      location: "Gandhinagar, Gujarat",
      year: "2026",
      type: "Technical Exhibition",
      highlight: false,
      description: "Presented research prototypes in IoT sensor integration and automated data logging systems. Recognized for designing accessible electronic devices that address public safety, institutional efficiency, and assistive healthcare.",
      takeaways: [
        "Mentored junior engineering students in microcontrollers and circuit debugging",
        "Showcased live telemetry between physical edge sensors and cloud dashboards"
      ],
      tags: ["Technical Exhibition", "Defence & IoT Prototyping", "Sensor Telemetry", "Peer Mentorship"]
    },
    {
      id: "ner-healthcare-impact",
      rank: "Special Recognition",
      overallRank: "Social Innovation",
      title: "Assistive Healthcare Engineering Initiative for NER Dementia Patients",
      venue: "Community Healthcare Engineering Project",
      location: "North East Region Outreach",
      year: "2026",
      type: "Healthcare Innovation",
      highlight: false,
      description: "Spearheaded the Delta Neurons initiative to address rural geriatric cognitive challenges in the North Eastern Region. Validated offline telemetry buffering and localized sensory stimuli with healthcare stakeholders.",
      takeaways: [
        "Engineered zero-connectivity tolerant telemetry architectures",
        "Integrated medical insights with accessible electronics and interactive software"
      ],
      tags: ["Social Innovation", "Assistive Tech", "Geriatric Care", "Offline Engine"]
    }
  ],

  leadership: [
    {
      id: "lead-aqua-saviour",
      role: "Lead & Project Head (Present)",
      project: "Aqua Saviour (AQUASAFE AI Underground Pipeline Leak Detector)",
      organization: "Smart Infrastructure & IoT Initiative",
      period: "2026 – Present",
      description: "Spearheaded the hardware-software co-design of an AI-assisted underground pipeline crack and leakage localization platform using acoustic Time-of-Flight (ToF) and hydro-geological GIS surveillance.",
      responsibilities: [
        "Architected the solar-powered ESP32-WROOM-32D + INMP441 I²S MEMS acoustic hydrophone + NEO-6M 1Hz GPS PPS edge sensor node topology",
        "Formulated and implemented the 256-sample DMA cross-correlation Time-of-Flight math engine (X = (D + v·Δt)/2) to pinpoint buried leaks within centimeter accuracy",
        "Designed the 10-portal React + Three.js 3D underground road/pipeline cutaway and multi-role RBAC GIS command center",
        "Integrated live 5-layer Open-Meteo (0–100cm) and NASA POWER SMAP soil moisture & pore-pressure risk heatmaps for zero-damage surgical excavation"
      ],
      impact: "Enabled non-invasive, centimeter-accurate subsurface leak pinpointing at ~₹1,010/node, preventing catastrophic road bursts and saving 98.8% of excavation costs."
    },
    {
      id: "lead-nexus-nurture",
      role: "Lead & Project Head (Present)",
      project: "Nexus Nurture (3D Smart Home & Edge Energy Automation)",
      organization: "Smart Living & Energy Conservation Initiative",
      period: "2026 – Present",
      description: "Directed the end-to-end engineering of a next-generation smart home electrical energy conservation platform combining spatial mmWave radar, load-cell fusion, and 3D digital twin telemetry.",
      responsibilities: [
        "Engineered multi-sensor edge fusion combining 24GHz spatial mmWave human presence radar (distance, azimuth, micro-motion) with seated load-cell weight sensing",
        "Programmed deterministic ESP32 edge state machines for motorized Smart AC servo louver actuation ('Target Follow', 'Desk Comfort', and 'Indirect Coanda' airflow modes)",
        "Built an interactive Three.js 3D Smart Home architectural digital twin with real-time room-by-room environmental telemetry (Temp, Humidity, CO₂, RSSI)",
        "Developed the Sleep-Cycle Biometrics thermal controller, Node Mesh Topology Viewer, and Voice / Siri webhook automation"
      ],
      impact: "Eliminated unoccupied HVAC cooling waste and reduced residential electrical energy consumption by up to 38% with sub-15ms edge actuation latency."
    },
    {
      id: "lead-social-ears",
      role: "Head & Team Lead (Present)",
      project: "Social Ears (Two-Way Offline ISL ↔ Speech & 3D AI Avatar)",
      organization: "Team Delta Neurons · Problem Statement PS2",
      period: "2026 – Present",
      description: "Led Team Delta Neurons end-to-end as Head & Team Lead, architecting an offline-first, two-way Indian Sign Language translator combining deep sequence modeling, real-time computer vision, and a 3D AI avatar.",
      responsibilities: [
        "Directed the full ML-to-edge pipeline: MediaPipe 204-dim signer-normalized extraction, 6+1 domain augmentations, and CUDA training of the Dual-Head MS-TCN + 2-Layer Bi-GRU + CTC model",
        "Achieved 0.89% WER, 96.7% sentence accuracy, and 99.7% modality accuracy on 994 unseen-signer clips, then quantized to a 3.08 MB QUInt8 ONNX model (1.62 ms CPU latency)",
        "Engineered the 60 FPS female 3D ISL interpreter (113 baked GLB AnimationClips, One-Euro smooth arm IK & 52 ARKit facial NMMs) paired with ISL SOV + WH-final grammar translation",
        "Architected the 77.62 MB Airplane-Mode Progressive Web App with Phone Eco Mode (18 FPS / 320×240), 180° counter split-screen mode, and IndexedDB 2-second custom sign teaching"
      ],
      impact: "Enabled zero-internet, sub-second two-way ISL communication at public counters (banks, railways, hospitals) with 100% real-video verification and mid-range Android support."
    },
    {
      id: "lead-delta-neurons",
      role: "Lead & Project Head (Present)",
      project: "Delta Neurons (NER Dementia Care Platform)",
      organization: "Healthcare Innovation Initiative",
      period: "2026 – Present",
      description: "Spearheaded the research, architecture, and deployment of a culturally localized cognitive assistance platform for dementia patients.",
      responsibilities: [
        "Conducted in-depth research on dementia symptoms, sensory reminiscence therapy, and geriatric UX guidelines",
        "Invented and coded the resilient offline-to-online sync engine to combat rural Northeast internet dropouts",
        "Directed the multi-role portal design across clinical, caregiver, and patient interfaces",
        "Spearheaded regional language integration (Assamese/NER) and sensory multimedia integration"
      ],
      impact: "Created an inclusive, life-improving tool for marginalized dementia patients, praised for its empathy and technical robustness."
    }
  ],

  // Placed ABOVE Certification Section as instructed
  skills: {
    badge: "Engineering Skillset",
    heading: "Core Technical & Professional Skills",
    description: "A comprehensive, industry-grade breakdown of my capabilities across foundational electronics engineering, microcontrollers, specialized IoT & defence technology domains, and essential leadership soft skills.",
    categories: [
      {
        id: "core-technical",
        title: "Core Technical Skills",
        subtitle: "Basic Electronics Engineering & Microcontrollers",
        badge: "Foundational Hardware",
        icon: "Cpu",
        skills: [
          {
            name: "Circuit Design & Analysis",
            categoryTag: "Analog & Digital",
            description: "Build and test both analog and digital circuits using discrete resistors, capacitors, transistors (BJTs, MOSFETs), and operational amplifiers (Op-Amps) for signal conditioning and filtering.",
            tools: ["Resistors & Capacitors", "BJTs & MOSFETs", "Op-Amps", "Analog Filters", "Voltage Dividers"],
            level: 92
          },
          {
            name: "PCB Development",
            categoryTag: "EDA & Layout",
            description: "Perform schematic capture, component footprint assignment, and multi-layer board layout using industry software like Altium Designer and KiCad, ensuring optimal trace routing and noise immunity.",
            tools: ["Altium Designer", "KiCad", "Schematic Capture", "Multi-layer PCB", "Gerber Generation"],
            level: 88
          },
          {
            name: "Embedded Systems & Microcontrollers",
            categoryTag: "Firmware & Silicon",
            description: "Write low-overhead, deterministic firmware in C and C++, configuring registers, timers, interrupts, and peripherals on microcontrollers like ARM Cortex-M, STM32, ESP32, and Arduino.",
            tools: ["ARM Cortex-M", "STM32", "ESP32", "Arduino", "Embedded C / C++", "RTOS"],
            level: 94
          },
          {
            name: "Hardware Testing & Troubleshooting",
            categoryTag: "Lab Instrumentation",
            description: "Validate, calibrate, and troubleshoot custom circuit boards in lab environments using digital oscilloscopes, multimeters, logic analyzers, and DC power supplies.",
            tools: ["Digital Oscilloscope", "Digital Multimeter", "Logic Analyzer", "Signal Generator", "Power Bench"],
            level: 90
          },
          {
            name: "Simulation & Modeling Tools",
            categoryTag: "Verification",
            description: "Model complex system behavior, analyze transient and frequency responses, and run pre-fabrication circuit simulations using SPICE and MATLAB/Simulink.",
            tools: ["SPICE / LTspice", "MATLAB", "Simulink", "Transient Analysis", "Frequency Response"],
            level: 86
          }
        ]
      },
      {
        id: "specialized-modern",
        title: "Specialized & Modern Skills",
        subtitle: "IoT, Power Electronics & Defence Systems",
        badge: "Advanced Engineering",
        icon: "Zap",
        skills: [
          {
            name: "IoT & Connectivity Protocols",
            categoryTag: "Communication Buses",
            description: "Deep understanding and implementation of hardware and wireless communication protocols including I²C, SPI, UART, USB, Wi-Fi, Bluetooth Low Energy (BLE), and lightweight MQTT pub/sub.",
            tools: ["I²C", "SPI", "UART", "USB", "Wi-Fi (802.11)", "Bluetooth LE (BLE)", "MQTT", "HTTP REST"],
            level: 93
          },
          {
            name: "Power Electronics",
            categoryTag: "Power Conversion",
            description: "Design efficient DC-DC converters (Buck, Boost, Buck-Boost), linear regulators, and work with high-efficiency power semiconductors like MOSFETs and wide-bandgap Gallium Nitride (GaN) devices.",
            tools: ["DC-DC Converters", "Buck / Boost", "Power MOSFETs", "GaN Semiconductors", "LDOs", "Thermal Sinking"],
            level: 86
          },
          {
            name: "FPGA Integration & Digital Design",
            categoryTag: "HDL & Silicon Logic",
            description: "Design high-speed digital systems, finite state machines, and hardware accelerators using hardware description languages like Verilog and VHDL for deterministic logic execution.",
            tools: ["Verilog", "VHDL", "RTL Design", "Digital Logic", "FPGA Development"],
            level: 88
          },
          {
            name: "Sensor Interfacing & Telemetry",
            categoryTag: "Signal Acquisition",
            description: "Interface real-world analog and digital sensors (RFID, ultrasonic, IMUs, environmental sensors), implement ADC sampling, hardware debouncing, and low-latency edge telemetry.",
            tools: ["ADC Conditioning", "RFID Readers", "IMU / Accelerometers", "Edge Buffering", "Sensor Fusion"],
            level: 92
          }
        ]
      },
      {
        id: "essential-soft",
        title: "Essential Professional Soft Skills",
        subtitle: "Leadership, Critical Problem Solving & Direction",
        badge: "Professional Excellence",
        icon: "Award",
        skills: [
          {
            name: "Analytical Problem-Solving",
            categoryTag: "Root-Cause Diagnostics",
            description: "Systematically diagnose complex, intermittent hardware faults, signal integrity glitches, and timing races using first-principles debugging and empirical isolation.",
            tools: ["Root-Cause Analysis", "Fault Isolation", "Signal Integrity", "Empirical Testing"],
            level: 95
          },
          {
            name: "Technical Leadership & Project Direction",
            categoryTag: "Team Stewardship",
            description: "Lead multidisciplinary engineering teams from scratch, managing sprint milestones, technical reviews, and executing flagship solutions like Social Ears, Aqua Saviour, and Delta Neurons.",
            tools: ["Team Leadership", "Sprint Milestones", "Architecture Ownership", "Milestone Delivery"],
            level: 94
          },
          {
            name: "Cross-Disciplinary Teamwork",
            categoryTag: "Collaboration",
            description: "Collaborate smoothly with software engineers, cloud architects, mechanical designers, and medical/institutional stakeholders to deliver cohesive, field-ready products.",
            tools: ["Cross-functional Sync", "Hardware-Software Co-Design", "Stakeholder Alignment"],
            level: 92
          },
          {
            name: "Technical Communication",
            categoryTag: "Presentation & Pitch",
            description: "Explain intricate electronic circuit concepts, firmware logic, and hardware trade-offs clearly to non-technical stakeholders, academic juries, and competitive panels.",
            tools: ["Jury Pitching", "Schematic Walkthroughs", "Technical Documentation", "Client Demos"],
            level: 90
          },
          {
            name: "Creativity & Hardware Innovation",
            categoryTag: "Inventive Thinking",
            description: "Devise inventive engineering architectures for constrained environments, such as the zero-internet offline sync engine built for rural Northeast India dementia patients.",
            tools: ["Inventive Architecture", "Constrained Design", "Resourceful Prototyping"],
            level: 92
          },
          {
            name: "Time Management & Rapid Sprint Execution",
            categoryTag: "Agile Hardware",
            description: "Thrive under tight deadline crunches, delivering functional working prototypes under pressure, proven through rapid prototype builds.",
            tools: ["Rapid Sprints", "Rapid Prototyping", "Agile Execution", "Prioritization"],
            level: 91
          }
        ]
      }
    ]
  },

  certifications: [
    {
      id: "cert-quantum",
      title: "One-Day Workshop on Quantum Computing",
      organization: "Specialized Technical Workshop (Rashtriya Raksha University)",
      issueDate: "Verified LinkedIn Credential",
      badge: "Quantum Mechanics & Computing",
      description: "Completed intensive training on foundational quantum computing principles, including quantum bits (qubits), quantum superposition, quantum entanglement, quantum circuit gates, and mathematical matrix representations. Explored prospective future implications for quantum cryptography, hardware security, and post-quantum computing hardware interfaces.",
      skillsGained: ["Quantum Bits & States", "Superposition & Entanglement", "Quantum Gates & Circuits", "Quantum Security Implications"]
    },
    {
      id: "cert-embedded-iot",
      title: "Embedded Systems & IoT Hardware Masterclass",
      organization: "Electronics Engineering Curriculum & Applied Labs",
      issueDate: "Academic Credential",
      badge: "Applied Electronics",
      description: "Rigorous laboratory and project credential covering embedded microcontroller architectures, sensor telemetry acquisition, analog-to-digital conversions, interrupt latency minimization, and wireless edge communication.",
      skillsGained: ["Microcontroller Architecture", "Sensor Acquisition", "Edge Wireless Networking", "Firmware Optimization"]
    },
    {
      id: "cert-defence-embedded",
      title: "Applied Microcontroller & Sensor Interfacing Masterclass",
      organization: "School of Engineering & Technology (RRU)",
      issueDate: "Academic Credential",
      badge: "Hardware & Telemetry",
      description: "Intensive practical laboratory work covering microcontrollers (ARM Cortex-M, STM32, ESP32), sensor telemetry acquisition, analog-to-digital conversions, interrupt service routines, and hardware communication protocols.",
      skillsGained: ["ARM Cortex-M & STM32", "Sensor Telemetry", "I2C/SPI Protocols", "Circuit Calibration"]
    }
  ],

  contact: {
    heading: "Let's Build Something Impactful Together",
    subheading: "Whether you want to discuss electronics engineering, collaborate on defence technology and IoT hardware, or explore opportunities — my inbox is always open.",
    email: "gaurabhishek2309@gmail.com",
    linkedin: "https://www.linkedin.com/in/abhishek-gaur-855a3b388/?isSelfProfile=true",
    github: "https://github.com/abhi23gaur07",
    location: "Rashtriya Raksha University, Gandhinagar, Gujarat, India"
  }
};
