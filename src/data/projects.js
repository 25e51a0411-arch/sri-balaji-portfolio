export const projects = [
  {
    slug: "esp32-health-band",
    number: "01",
    title: "ESP32 Health Monitoring Band",
    short: "An ESP32 wearable for elderly care with fall detection, vital-sign estimates and an interactive monitoring dashboard.",
    status: "Prototype, tested with simulated inputs",
    image: "/projects/band-overview.webp",
    imageAlt: "Illustration of the health band on a wrist beside the guardian dashboard on a phone",
    tags: ["ESP32", "MAX30102", "MPU6050", "DS18B20", "Web dashboard"],
    team: "Problem Based Learning project at HITAM, built with M Shiva Sanjeev.",
    problem: "Elderly people living alone can suffer falls, abnormal heart rate, low blood oxygen or fever without anyone knowing. Commercial bands are expensive, depend on a maker's cloud and can be hard to read.",
    objective: "Give a guardian early, plain-language warning when an elderly person living alone shows abnormal readings or a possible fall, using low-cost hardware and no cloud account.",
    solution: "A low-cost ESP32 band that gives plain-language advice on an OLED screen and serves its own dashboard over local Wi-Fi, with no cloud account.",
    overview: "Heart rate, estimated SpO₂, skin temperature and movement are classified as normal, warning or urgent. It is not a medical device and has not been clinically validated.",
    highlights: ["Large-text OLED advice", "I'm OK / SOS button", "Fall confirmation", "Local web dashboard"],
    implemented: ["Non-blocking sensor firmware", "Alert rules requiring 10–15 s of abnormal readings", "20 s fall confirmation", "Dashboard with trends, advice and event log", "Verification with simulated inputs"],
    inProgress: [],
    planned: ["Test fall detection with real and simulated falls", "Calibrate SpO₂ against a reference oximeter", "Set thresholds per person with medical advice"],
    components: ["ESP32 DevKit", "MAX30102 optical sensor", "DS18B20 temperature sensor", "MPU6050 accelerometer", "SSD1306 128×64 OLED", "Active buzzer", "Push button"],
    architecture: ["Sensors and button", "ESP32 processing", "OLED and buzzer", "Wi-Fi dashboard"],
    working: ["The ESP32 reads all sensors without blocking.", "An abnormal value must persist for 10–15 seconds before an alert.", "A possible fall asks the wearer to confirm; no reply in 20 seconds raises an alert.", "The guardian views readings, acknowledges alerts or asks for a check-in."],
    visuals: [
      { title: "Block diagram", caption: "Inputs, processing and outputs.", image: "/projects/band-block.webp", generated: true },
      { title: "Wiring diagram", caption: "I²C on GPIO21/22, DS18B20 on GPIO4, buzzer on GPIO18, button on GPIO19.", image: "/projects/band-wiring.webp", generated: true },
      { title: "Fall detection", caption: "State machine from impact to alert.", image: "/projects/band-fall.webp", generated: true },
      { title: "Dashboard, normal", caption: "Guardian dashboard with simulated readings.", image: "/projects/band-dashboard.webp", generated: true },
      { title: "Dashboard, warning", caption: "Advice for the guardian, simulated readings.", image: "/projects/band-warning.webp", generated: true },
      { title: "OLED screens", caption: "Status and vital-sign screens, simulated rendering.", image: "/projects/band-oled.webp", generated: true },
      { title: "OLED, alerts", caption: "Simulated rendering.", image: "/projects/oled-alert.webp" },
    ],
    futureImprovements: ["The dashboard has no password, so use it only on a trusted home network.", "It is reachable only on the same Wi-Fi as the band.", "Skin temperature and SpO₂ are estimates, affected by fit and movement."],
    githubUrl: "",
  },
  {
    slug: "smart-drainage-level-detection",
    number: "02",
    title: "Smart Drainage Level Detection System",
    short: "An IoT monitoring concept for detecting drainage water levels and identifying overflow conditions.",
    status: "Concept / Prototype Planning",
    image: "/projects/drainage-chamber.webp",
    imageAlt: "Concept illustration of a drainage chamber with a level sensor and ESP32 node",
    problem: "Rising water in a drain can overflow before anyone notices.",
    objective: "Classify the drainage water level as normal, warning or overflow so a possible overflow can be noticed early.",
    solution: "A level sensor and microcontroller that classify the level as normal, warning or overflow.",
    tags: ["IoT", "Water Level", "ESP32", "Monitoring"],

    overview:
      "This project focuses on a smart drainage monitoring concept that detects drainage water levels and identifies possible overflow conditions. It is intended as a practical IoT learning project around sensing, threshold-based decision-making, and status monitoring.",

    highlights: [
      "Water-level detection",
      "ESP32 / microcontroller-based monitoring",
      "Automatic condition detection concept",
      "Alert and notification concept",
      "Real-time monitoring dashboard if implemented",
    ],

    implemented: [
      "Problem definition and threshold-based monitoring logic",
      "ESP32 / microcontroller-based system planning",
      "Simulation-first workflow using Wokwi and Tinkercad",
    ],

    inProgress: [
      "Testing water-level sensor input behavior",
      "Designing status states such as normal, warning, and overflow",
      "Planning a simple dashboard or status display",
    ],

    planned: [
      "Field testing with a physical drainage model",
      "Notification integration",
      "Weatherproof enclosure and mounting",
      "Power backup or solar-assisted operation",
      "Final circuit diagram and PCB layout",
    ],

    components: [
      "ESP32 / compatible microcontroller",
      "Water-level sensor or probe",
      "LED / buzzer status indication",
      "Prototype wiring and breadboard",
      "Wokwi or Tinkercad simulation",
      "Optional dashboard interface",
    ],

    architecture: [
      "Level Sensing",
      "Controller Logic",
      "Status Indication",
      "Optional Alert Layer",
      "Monitoring Dashboard",
    ],

    working: [
      "A water-level sensor detects the current drainage level.",
      "The microcontroller compares the reading against defined thresholds.",
      "The system maps the reading to a status such as normal, warning, or overflow.",
      "The prototype can indicate the condition locally and may later send it to a dashboard.",
    ],

    visuals: [
      {
        title: "Concept: drainage chamber",
        caption: "Concept illustration of the intended installation. Sensor type and depth markings are illustrative; the design is not final.",
        image: "/projects/drainage-chamber.webp",
        generated: true,
      },
      {
        title: "Circuit diagram (not drawn yet)",
        caption:
          "The schematic for this concept has not been drawn yet. It is listed under planned work.",
      },
      {
        title: "Physical setup (not built yet)",
        caption:
          "No physical prototype exists yet. Field testing with a drainage model is planned.",
      },
    ],

    futureImprovements: [
      "Create a durable waterproof sensor setup",
      "Add real alert notifications",
      "Test multiple threshold levels",
      "Log water-level data over time",
      "Prepare a final PCB and enclosure design",
    ],

    githubUrl: "",
  },
];