export const projects = [
  {
    slug: "esp32-health-band",
    number: "01",
    title: "Health Band: Smart Assistant for the Elderly",
    short: "An ESP32 wearable for elderly care with fall detection, vital-sign estimates and an interactive monitoring dashboard.",
    category: "Wearable & health IoT",
    status: "Prototype, tested with simulated inputs",
    image: "/projects/band-overview.webp",
    imageGenerated: true,
    // Real photo slots: drop these files into public/projects/photos/ and they appear automatically.
    cover: "/projects/photos/health-band-cover.jpg",
    coverPosition: "center",
    photos: [
      { file: "health-band-assembled.jpg", title: "Assembled prototype", caption: "The health band prototype." },
      { file: "health-band-esp32.jpg", title: "ESP32 board", caption: "The ESP32 development board." },
      { file: "health-band-max30102.jpg", title: "MAX30102 sensor", caption: "Pulse oximeter and heart-rate sensor." },
      { file: "health-band-mpu6050.jpg", title: "MPU6050", caption: "3-axis accelerometer used for fall detection." },
      { file: "health-band-oled.jpg", title: "OLED display", caption: "The wearer display." },
    ],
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
    title: "Intelligent Drain Blockage Early Warning System",
    short: "An IoT monitoring concept for detecting drainage water levels and identifying overflow conditions.",
    category: "Water & environment IoT",
    status: "Concept / Prototype Planning",
    image: "/projects/drainage-chamber.webp",
    imageGenerated: true,
    imageAlt: "Concept illustration of a drainage chamber with a level sensor",
    cover: "/projects/photos/drain-cover.jpg",
    coverPosition: "center",
    photos: [
      { file: "drain-assembled.jpg", title: "Assembled prototype", caption: "The drain monitoring prototype." },
      { file: "drain-arduino-uno.jpg", title: "Arduino Uno", caption: "The microcontroller board." },
      { file: "drain-ultrasonic.jpg", title: "Ultrasonic sensor", caption: "Measures the distance to the water surface." },
      { file: "drain-flow-sensor.jpg", title: "Water flow sensor", caption: "Measures how fast water is moving." },
      { file: "drain-wiring.jpg", title: "Electronic connections", caption: "Wiring between the sensors and the Arduino." },
    ],
    problem: "Rising water in a drain can overflow before anyone notices.",
    objective: "Classify the drainage water level as normal, warning or overflow so a possible overflow can be noticed early.",
    solution: "An Arduino Uno reads an ultrasonic level sensor and a water flow sensor and classifies the drain as normal, warning or overflow risk.",
    tags: ["IoT", "Arduino Uno", "Ultrasonic sensor", "Water flow sensor"],

    overview:
      "This project focuses on a smart drainage monitoring concept that detects drainage water levels and identifies possible overflow conditions. It is intended as a practical IoT learning project around sensing, threshold-based decision-making, and status monitoring.",

    highlights: [
      "Water-level detection",
      "Arduino Uno based monitoring",
      "Automatic condition detection concept",
      "Alert and notification concept",
      "Real-time monitoring dashboard if implemented",
    ],

    implemented: [
      "Problem definition and threshold-based monitoring logic",
      "Arduino Uno based system planning",
      "Simulation-first workflow using Wokwi and Tinkercad",
    ],

    inProgress: [
      "Testing ultrasonic and flow sensor input behavior",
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
      "Arduino Uno",
      "Ultrasonic sensor",
      "Water flow sensor",
      "LED / buzzer status indication",
      "Prototype wiring and breadboard",
      "Wokwi or Tinkercad simulation",
      "Optional dashboard interface",
    ],

    architecture: [
      "Ultrasonic + Flow Sensing",
      "Controller Logic",
      "Status Indication",
      "Optional Alert Layer",
      "Monitoring Dashboard",
    ],

    working: [
      "The ultrasonic sensor measures the water level and the flow sensor measures how fast water is moving.",
      "The microcontroller compares the reading against defined thresholds.",
      "The system maps the reading to a status such as normal, warning, or overflow.",
      "The prototype can indicate the condition locally and may later send it to a dashboard.",
    ],

    visuals: [
      {
        title: "Concept: drainage chamber",
        caption: "Concept illustration of the intended installation. It shows an ESP32 node and depth markings for illustration only; the build uses an Arduino Uno.",
        image: "/projects/drainage-chamber.webp",
        generated: true,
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