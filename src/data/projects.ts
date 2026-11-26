import { showcaseMedia } from '../showcaseMedia';
import { generatedShowcaseMedia } from '../generatedShowcaseMedia';

export type Project = {
  slug: string;
  title: string;
  eyebrow: string;
  category: string;
  status: string;
  image: string;
  imagePosition?: string;
  alt: string;
  summary: string;
  note: string;
  tags: string[];
  href?: string;
  hrefLabel?: string;
  storyPath?: string;
  links?: { label: string; href: string }[];
  credit?: { label: string; href: string; prefix?: string };
  mediaOrder?: 'priority' | 'provided';
  journeyEyebrow?: string;
  journeyTitle?: string;
  journey?: { label: string; title: string; description: string }[];
  rotation: string;
};

export type Certificate = {
  title: string;
  src: string;
  alt: string;
};

export const projects: Project[] = [
  {
    slug: 'jrb8',
    title: 'JRB8 computer',
    eyebrow: '8-bit CPU on real silicon',
    category: 'Low-level',
    status: 'Working silicon',
    image: '/projects/jrb8-board-cover.webp',
    alt: 'The JRB8 computer running on a Tiny Tapeout demonstration board',
    summary:
      'An 8-bit computer designed in Logisim, ported to Verilog, and fabricated through Tiny Tapeout.',
    note:
      'Started in high school after working through NAND2Tetris. I built it in Logisim with hand-written control words, wrote an assembler and some programs, moved it to Verilog and an FPGA, and eventually taped it out on Tiny Tapeout with its own small language and browser flasher.',
    tags: ['Verilog', 'CPU design', 'Compilers'],
    href: 'https://github.com/AeroX2/tt06-jrb8-computer',
    credit: {
      prefix: 'Fabrication credit:',
      label: 'Tiny Tapeout team and manufacturing platform',
      href: 'https://tinytapeout.com'
    },
    links: [
      { label: 'Original Logisim computer', href: 'https://github.com/AeroX2/8-bit-computer' },
      { label: 'TinyTapeout JRB8', href: 'https://github.com/AeroX2/tt06-jrb8-computer' }
    ],
    journeyEyebrow: 'Build timeline',
    journeyTitle: 'How JRB8 came together',
    journey: [
      { label: 'High school', title: 'NAND2Tetris', description: 'Worked through NAND2Tetris and wanted to design a small computer from scratch.' },
      { label: 'Logisim Evolution', title: 'Architecture & control ROM', description: 'Built the CPU, instruction set, control ROM, ALU, and jumps in Logisim, with 256 8-bit control rows and a later 998-row 16-bit experiment.' },
      { label: 'Software', title: 'Assembler & test programs', description: 'Wrote an assembler and ran Fibonacci, prime generation, memory tests, and an 8-digit Fibonacci program.' },
      { label: 'HDL + FPGA', title: 'Verilog & Tang Nano 9K', description: 'Rewrote the design in Verilog, added tests, and validated it on an FPGA board before sending it to fabrication.' },
      { label: 'TinyTapeout', title: 'Tape-out & web toolchain', description: 'Ported JRB8 to Tiny Tapeout with SPI program storage, a small JRP language and compiler, and a WebSerial compile-flash-run tool.' }
    ],
    rotation: '-0.35deg'
  },
  {
    slug: 'led-display',
    title: 'LED clock',
    eyebrow: 'Wall-mounted HUB75 matrix',
    category: 'Hardware',
    status: 'Built / continuously revised',
    image: '/labeled-media/img_20230129_213119097.jpg',
    alt: 'A large HUB75 LED clock showing a colourful clock face',
    summary: 'A networked HUB75 LED clock and animation display that has gone through several hardware and firmware rebuilds.',
    note: 'Over the years I have swapped out the enclosure, ESP32 driver, matrix library, web UI, auto-brightness, and animations several times.',
    tags: ['ESP32', 'HUB75', 'Web UI'],
    journeyEyebrow: '2019–2026 / commit history',
    journeyTitle: 'Revisions over the years',
    journey: [
      { label: 'Sep 2019', title: 'First NTP clock', description: 'Started with a basic NTP clock and split the display driver out from the animation code.' },
      { label: '2021', title: 'Second hardware revision', description: 'Built a second physical version with updated 3D-printed parts and OTA firmware updates.' },
      { label: 'Jan 2023', title: 'PlatformIO rewrite', description: 'Moved the firmware to PlatformIO, switched to a newer matrix library, and added remote debugging.' },
      { label: 'Mar–Jun 2025', title: 'New enclosure & panel fixes', description: 'Printed a tighter enclosure, capped the frame rate at 60 fps, and fixed panel ghosting.' },
      { label: '2025–2026', title: 'Clean up & web controls', description: 'Separated the animations, web server, fonts, transitions, time sync, and daylight-saving handling.' }
    ],
    rotation: '0.2deg'
  },
  {
    slug: 'robodog',
    title: 'Robot dog',
    eyebrow: 'BLDC quadruped build',
    category: 'Hardware',
    status: 'In progress',
    image: '/labeled-media/img_20260708_141350321.jpg',
    imagePosition: '50% 50%',
    alt: 'The nearly complete blue and white robot dog with its aluminium frame assembled',
    summary:
      'A 3D-printed brushless quadruped built on Paul Gould’s open-source design, with an aluminium spine, custom motor controllers, and my own wiring and frame tweaks.',
    note:
      'The mechanical design and 3D model are Paul Gould’s. My work is the physical build, custom STM32 motor controllers, wiring harness, aluminium spine, and mechanical adjustments to get everything fitting cleanly.',
    tags: ['Robotics', 'CAD', 'BLDC'],
    href: 'https://github.com/AeroX2/robodog',
    links: [
      { label: 'My build repository', href: 'https://github.com/AeroX2/robodog' },
      { label: 'Original quadruped design', href: 'https://hackaday.io/project/184292-1000-3d-printed-bldc-quadruped-robot' }
    ],
    credit: {
      label: 'Original quadruped and 3D model by Paul Gould',
      href: 'https://hackaday.io/project/184292-1000-3d-printed-bldc-quadruped-robot'
    },
    storyPath: '/projects/robodog',
    mediaOrder: 'provided',
    journeyEyebrow: '2025–current / CAD + build history',
    journeyTitle: 'Build progress',
    journey: [
      { label: 'Apr 2025', title: 'Base mechanical design', description: 'Started from Paul Gould’s open-source 3D-printed BLDC quadruped and published CAD model.' },
      { label: 'Rigging', title: 'Phobos URDF setup', description: 'Imported the model into Phobos and set up the body and leg joint hierarchy for simulation.' },
      { label: 'Simulation', title: 'Collision & inertia', description: 'Fixed collision shapes, inertia tensors, and bone links so the URDF simulated properly.' },
      { label: 'Jul 2025', title: 'Rear leg rework', description: 'Adjusted the rear leg geometry and meshes after checking real joint clearances on printed parts.' },
      { label: 'Current build', title: 'Full aluminium frame', description: 'Assembled all four printed leg modules, brushless drives, joint controllers, wiring, and the aluminium spine.' }
    ],
    rotation: '0.25deg'
  },
  {
    slug: 'motor-controller',
    title: 'Custom motor controller',
    eyebrow: 'Joint controller for the robot dog',
    category: 'Hardware',
    status: 'Bench testing',
    image: '/projects/motor-controller.jpg',
    alt: 'A custom motor controller wired into a robot joint',
    summary:
      'A compact STM32 BLDC servo controller with magnetic position sensing, CAN-FD, and firmware updates over the bus.',
    note:
      'Adapted from moteus for cheaper, easier-to-source parts and running SimpleFOC. Updating firmware over CAN-FD saves taking a leg apart every time I tweak the code.',
    tags: ['KiCad', 'STM32', 'CAN-FD'],
    href: 'https://github.com/AeroX2/moteus-controller',
    credit: {
      prefix: 'Controller credit:',
      label: 'Original moteus controller work by the moteus team',
      href: 'https://github.com/mjbots/moteus'
    },
    storyPath: '/projects/motor-controller',
    journeyEyebrow: '2023–2026 / commit history',
    journeyTitle: 'Board & firmware bring-up',
    journey: [
      { label: 'Aug 2023', title: 'Initial schematic & layout', description: 'Laid out the first compact STM32 motor controller and swapped in lower-cost parts.' },
      { label: '2024', title: 'Power & CAN bring-up', description: 'Debugged the op-amps, undervoltage lockout, and thermistor circuits, then got CAN working and spun a motor for the first time.' },
      { label: 'Jul 2025', title: 'Current loop & CAN-FD', description: 'Got current sensing working, added CAN-FD, and built a terminal interface for live motor control.' },
      { label: 'Feb–Apr 2026', title: 'Servo tuning', description: 'Added current control, live PID tuning commands, flash-backed settings, and startup encoder alignment.' },
      { label: 'May 2026', title: 'CAN-FD bootloader', description: 'Added OpenBLT firmware uploads, per-board IDs, bus-off recovery, and target discovery over CAN.' }
    ],
    rotation: '-0.2deg'
  },
  {
    slug: 'light-gun',
    title: 'Wireless light gun',
    eyebrow: 'Cable-free IR tracking & recoil',
    category: 'Hardware',
    status: 'Working prototype',
    image: '/projects/light-gun-side.jpg',
    alt: 'A white, purple, and black custom wireless light gun',
    summary:
      'An OpenFIRE-based wireless light gun using ESP-NOW, a USB receiver dongle, an on-gun OLED display, and a 3D-printed shell.',
    note:
      'Handles IR tracking, filtering, calibration, buttons, recoil solenoid feedback, a wireless foot pedal, and USB HID output.',
    tags: ['ESP32', 'IR tracking', '3D printing'],
    href: 'https://github.com/AeroX2/OpenFIRE-Wireless',
    credit: {
      prefix: 'Project credit:',
      label: 'OpenFIRE project',
      href: 'https://github.com/TeamOpenFIRE/OpenFIRE-Firmware'
    },
    storyPath: '/projects/light-gun',
    journeyEyebrow: 'Aug 2025 / commit history',
    journeyTitle: 'Wireless conversion log',
    journey: [
      { label: '8 Aug', title: 'Fork OpenFIRE', description: 'Forked the wired OpenFIRE firmware and restructured it so the wireless split would compile.' },
      { label: '9 Aug', title: 'Wireless pedal link', description: 'Got the foot pedal talking over ESP-NOW first while bringing up the gun-side radio.' },
      { label: '15 Aug', title: 'End-to-end wireless path', description: 'Wired up tracking, buttons, recoil, ESP-NOW packets, and USB HID output on the receiver.' },
      { label: '17 Aug', title: 'OLED & trigger fixes', description: 'Brought up the rear status display and fixed trigger, docking-mode, and pause-to-hold behaviour.' },
      { label: '21–25 Aug', title: 'MAMEHooker & enclosure', description: 'Tuned serial performance, added MAMEHooker recoil commands, and finished the 3D-printed shell and pedal.' }
    ],
    rotation: '0.3deg'
  },
  {
    slug: 'epaper-smart-watch',
    title: 'E-paper smart watch',
    eyebrow: 'Custom PCB, firmware & Android app',
    category: 'Hardware',
    status: 'In progress',
    image: '/projects/epaper-watch-original-desk.jpg',
    alt: 'Original photo of the working e-paper smart watch in its printed enclosure',
    summary:
      'A working wrist-worn prototype with a round 1.1-inch e-paper display, custom circular PCB, 3D-printed case, and Kotlin Android app.',
    note:
      'The STM32WB firmware runs watch faces, alarms, timers, step tracking, environmental sensors, and BLE sync. The Android app handles phone notifications and Bluetooth firmware updates. Still refining display refreshes, button feel, and case fit; battery life is not measured yet.',
    tags: ['KiCad', 'E-paper', 'STM32', 'Kotlin'],
    href: 'https://github.com/AeroX2/epaper-smart-watch',
    mediaOrder: 'provided',
    journeyEyebrow: '2024–2026 / commit history',
    journeyTitle: 'Hardware & software milestones',
    journey: [
      { label: 'Nov 2024', title: 'First round PCB', description: 'Packed the display power supply, buttons, charging, sensors, and STM32WB onto a circular board.' },
      { label: 'Feb 2025', title: 'Fab prep', description: 'Swapped the accelerometer, widened power traces, fixed button pull-ups, and prepped files for JLCPCB.' },
      { label: 'May 2025', title: 'Firmware bring-up', description: 'Started the embedded firmware once the first boards were ready.' },
      { label: 'Jun 2026', title: 'Display driver & ECO', description: 'Wrote a driver for the ET011TJ1 e-paper panel, migrated to KiCad 9, and collected fixes for rev 2.' },
      { label: 'Jul 2026', title: 'Rev 2 routing', description: 'Routed the second board revision and ran DRC/verification checks.' },
      { label: 'Nov 2026', title: 'Watch UI & Android app', description: 'Added watch screens, alarms, timers, step history, BLE firmware updates, and a Kotlin Android companion app.' },
      { label: 'Nov 2026', title: 'Printed case & wrist test', description: 'Fitted the working board and display into a 3D-printed case with a strap; currently tweaking lugs, buttons, and e-paper refresh cycles.' }
    ],
    rotation: '-0.25deg'
  },
  {
    slug: 'single-key-keyboard',
    title: 'Single-key keyboard',
    eyebrow: 'One switch, assembly firmware',
    category: 'Oddities',
    status: 'Built',
    image: '/projects/single-key-keyboard.jpg',
    alt: 'Two tiny round purple circuit boards, one fitted with a blue keycap',
    summary:
      'A tiny USB-C keyboard with a single key, built on a custom round PCB with ATtiny firmware written in assembly.',
    note:
      'Mostly an excuse to design a tiny round PCB and write bare-metal AVR assembly for USB HID. I made a small batch to hand out as giveaways.',
    tags: ['Assembly', 'PCB design', 'USB'],
    href: 'https://github.com/AeroX2/single-key-keyboard',
    journeyEyebrow: 'Aug–Sep 2023 / commit history',
    journeyTitle: 'Build notes',
    journey: [
      { label: '6 Aug', title: 'Round PCB layout', description: 'Designed the tiny circular PCB around an ATtiny416, USB-C port, and a single key switch.' },
      { label: '24 Aug', title: 'USB stack', description: 'Tried megaTinyCore bootloaders before settling on tinyAVR V-USB.' },
      { label: '25 Aug', title: 'First keystroke', description: 'Matched the pinout to the fabricated board revision and got the key typing over USB.' },
      { label: '31 Aug', title: 'Linux & Windows support', description: 'Got a composite keyboard + serial device working reliably on both Linux and Windows.' },
      { label: 'Sep 2023', title: 'Native assembly rewrite', description: 'Dropped Arduino for native code, added EEPROM-backed configurable strings, and freed up room for longer macros.' }
    ],
    rotation: '0.4deg'
  },
  {
    slug: 'brother-cart',
    title: 'Brother cartridge emulator',
    eyebrow: 'Reverse-engineering proprietary embroidery cards',
    category: 'Reverse engineering',
    status: 'Open source',
    image: '/labeled-media/20220322_172518.jpg',
    alt: 'A Brother embroidery cartridge connected to a hand-wired Arduino Mega reader',
    summary:
      'Reverse-engineered the proprietary memory cartridges used by older Brother embroidery machines and built a replacement.',
    note:
      'Decodes the cartridge memory layout and emulates the original card so you can load custom embroidery designs without tracking down old plastic cartridges.',
    tags: ['C++', 'Protocols', 'Embroidery'],
    href: 'https://github.com/AeroX2/brother-cart-emulator',
    journeyEyebrow: '2022–2024 / commit history',
    journeyTitle: 'Reverse-engineering timeline',
    journey: [
      { label: 'Jul 2022', title: 'Dump the cartridge', description: 'Wired an Arduino Mega to the cartridge pins and moved the reader code to PlatformIO to dump the memory cleanly.' },
      { label: 'Sep 2022', title: 'Replacement hardware', description: 'Simplified the replacement cartridge circuit by cutting out unneeded diodes while keeping the interface compatible.' },
      { label: 'Nov 2022', title: 'Software analysis', description: 'Wrote a Python tool to unpack and patch the stitch format outside the embroidery machine.' },
      { label: 'Mar 2023', title: 'Write up the patches', description: 'Documented how the patches and offsets work so other people could reproduce the process.' },
      { label: 'Aug–Oct 2024', title: 'Community improvements', description: 'Contributors added sanity checks, verbose logging, support for multiple card sizes, CLI flags, and better error handling.' }
    ],
    rotation: '-0.3deg'
  },
  {
    slug: 'sand-table',
    title: 'Sand table',
    eyebrow: 'Kinetic coffee table',
    category: 'Oddities',
    status: 'Paused',
    image: '/projects/sand-table.jpg',
    alt: 'A round glass coffee table with a drawing mechanism underneath',
    summary:
      'A coffee table with a hidden magnet arm underneath that drags a steel ball through sand to draw geometric patterns.',
    note:
      'The mechanism works and draws patterns, but reliability issues put it on hold. Next step is tracking down what binds and slips before spending more time on cosmetics.',
    tags: ['Motion control', '3D printing', 'Furniture'],
    href: 'https://github.com/AeroX2/sand-table',
    storyPath: '/projects/sand-table',
    journeyEyebrow: '2024–2025 / commit history',
    journeyTitle: 'Mechanism iterations',
    journey: [
      { label: 'Jun 2024', title: 'First gear train', description: 'Mocked up the motor-driven gear train and checked how it would sit under the glass.' },
      { label: 'Jul 2024', title: 'Switch to FreeCAD', description: 'Moved the CAD into FreeCAD so dimensions and constraints were easier to tweak.' },
      { label: 'Sep 2024', title: 'Fit inside the table', description: 'Shrank the mechanism across a few revisions until it cleared the table frame.' },
      { label: 'Apr 2025', title: 'Single-arm SCARA', description: 'Simplified the linkage to a single SCARA arm and committed the first control firmware.' },
      { label: 'May 2025', title: 'Prototype & pause', description: 'Built and ran the physical prototype; paused it after hitting mechanical reliability issues.' }
    ],
    rotation: '0.15deg'
  },
  {
    slug: 'moon-lamp',
    title: 'Moon lamp',
    eyebrow: 'Motorised 3D-printed lunar globe',
    category: 'Oddities',
    status: 'Built',
    image: '/projects/moon-lamp.jpg',
    alt: 'A large illuminated moon globe on a yellow custom stand',
    summary:
      'A 3D-printed illuminated moon globe on a custom motorised stand that slowly rotates the lamp.',
    note:
      'Took a few rounds of lighting tests, printed bearing rings, cable routing, and top-mount tweaks to get the glow and rotation right.',
    tags: ['Lighting', 'Fabrication', 'ESP'],
    href: 'https://makerworld.com/en/models/1541080-moon-globe-holder-with-motor#profileId-1617374',
    hrefLabel: 'MakerWorld',
    credit: {
      prefix: 'Moon globe credit:',
      label: 'SVS NASA Moon Globe on MakerWorld',
      href: 'https://makerworld.com/en/models/44705-svs-nasa-moon-globe#profileId-989976'
    },
    links: [
      { label: 'MakerWorld model', href: 'https://makerworld.com/en/models/1541080-moon-globe-holder-with-motor#profileId-1617374' }
    ],
    journeyEyebrow: 'Physical revisions',
    journeyTitle: 'Build steps',
    journey: [
      { label: 'Lighting tests', title: 'Dial in the LED brightness', description: 'Tested internal LED setups so the craters stayed visible without blowing out the surface.' },
      { label: 'Globe print', title: 'One-piece shell', description: 'Printed the revised moon as a single thin-walled shell so light carried evenly through the texture.' },
      { label: 'Stand', title: 'Weighted base', description: 'Designed a printed stand with space for weights and clean cable routing.' },
      { label: 'Drive', title: 'Hidden rotation ring', description: 'Tucked a printed bearing ring, small motor, and LED mount directly under the removable globe.' },
      { label: 'Finished build', title: 'Final assembly', description: 'Put the globe, hidden wiring, and slow motor drive together into the finished lamp.' }
    ],
    rotation: '-0.15deg'
  },
  {
    slug: 'epaper-frame',
    title: 'Ethereal ink frame',
    eyebrow: 'On-device AI art on e-paper',
    category: 'Oddities',
    status: 'Built',
    image: '/projects/epaper-frame.jpg',
    alt: 'A white e-paper picture frame showing generative science-fiction artwork',
    summary:
      'A wall-mounted e-paper picture frame that generates new artwork locally on a Raspberry Pi every day.',
    note:
      'Runs SDXL Turbo locally via OnnxStream, dithers the output for the colour e-paper panel, and holds the image with zero power between refreshes.',
    tags: ['E-paper', 'Generative art', 'Web'],
    href: 'https://github.com/AeroX2/ethereal-ink-frame',
    journeyEyebrow: 'Dec 2023–Feb 2024 / commit history',
    journeyTitle: 'Software pipeline',
    journey: [
      { label: '17 Dec', title: 'Image backend', description: 'Built the initial FastAPI service to generate images and feed them to the display.' },
      { label: '19 Dec', title: 'Web controls', description: 'Added a web UI for prompts and settings while testing the display pipeline.' },
      { label: '21 Dec', title: 'Dithering & BMP output', description: 'Wired up image dithering, history browsing, and BMP conversion for the e-paper driver.' },
      { label: '22 Dec', title: 'End-to-end run', description: 'Connected the web UI, image processing, storage, and e-paper refresh into a working loop.' },
      { label: 'Jan–Feb 2024', title: 'Better dithering', description: 'Cleaned up the data handling and improved the dithering algorithm so colours looked sharper on the panel.' }
    ],
    rotation: '0.35deg'
  }
];

export const archive = [
  {
    title: 'Flare-On',
    description: 'Four years of reverse-engineering challenges, weird binaries, and finisher medals.',
    href: 'https://flare-on.com/',
    tag: 'Reverse engineering',
    slug: 'flare-on'
  },
  {
    title: 'Mechanical wallet',
    description: 'A 3D-printed card wallet with a thumb slider that fans five cards out, plus a rear compartment for cash and coins.',
    href: 'https://github.com/AeroX2/wallet',
    tag: 'FreeCAD',
    slug: 'wallet'
  },
  {
    title: 'Advent of Code',
    description: 'Six years of December programming puzzles in Python, Kotlin, Go, and Nim.',
    href: 'https://github.com/AeroX2?tab=repositories&q=advent-of-code',
    tag: '2019—2024',
    slug: 'advent-of-code'
  },
  {
    title: 'OnnxStream / SDXL',
    description: 'Added Stable Diffusion XL and SDXL Turbo support to a lightweight C++ inference engine that runs on a Raspberry Pi Zero 2.',
    href: 'https://github.com/vitoplantamura/OnnxStream',
    tag: 'AI inference',
    slug: 'onnxstream-sdxl'
  },
  {
    title: 'Seed reversal GPU optimization',
    description: 'Split seed filtering and tree-position checks into separate CUDA kernels, more than doubling search speed.',
    href: 'https://github.com/pack-png-mods/seed-reversal-gpu/pull/10',
    tag: 'CUDA',
    slug: 'seed-reversal'
  },
  {
    title: 'FTL ship models',
    description: '3D-printable Blender models of the Kestrel, Rebel Flagship, and Stealth Cruiser from FTL.',
    href: 'https://github.com/AeroX2/ftl-models',
    tag: 'Blender',
    slug: 'ftl-models'
  },
  {
    title: 'Nintendo DS repair',
    description: 'Replaced a broken display connector with hot air and verified the screens, touch, and audio.',
    href: 'https://github.com/AeroX2',
    tag: 'Repair',
    slug: 'nintendo-ds'
  },
  {
    title: 'Side quests',
    description: 'Motorised blinds, reactive TV backlighting, infrared photography, clocks, a voice kitchen assistant, and other bench experiments.',
    href: 'https://github.com/AeroX2',
    tag: 'Assorted',
    slug: 'side-quests'
  }
];

export const drawerProjects: Record<string, Project> = {
  'nintendo-ds': {
    slug: 'nintendo-ds', title: 'Nintendo DS repair', eyebrow: 'Hot-air SMD rework', category: 'Hardware', status: 'Repaired',
    image: '/labeled-media/img_20250910_104542261.jpg', alt: 'An opened Nintendo DS during repair', summary: 'Replaced a damaged ribbon connector on a Nintendo DS motherboard with hot air.',
    note: 'Tested both screens, touch input, buttons, and audio afterwards to make sure everything survived the rework.', tags: ['Repair', 'Hot air', 'Diagnostics'], rotation: '0deg'
  },
  'flare-on': {
    slug: 'flare-on', title: 'Flare-On', eyebrow: 'Annual reverse-engineering CTF', category: 'Reverse engineering', status: '4× finisher',
    image: '/labeled-media/img_20250205_194546494.jpg', alt: 'A Flare-On reverse engineering medal', summary: 'Reverse-engineering challenges covering Windows internals, obfuscation, custom VMs, crypto, and more.',
    note: 'Finished all challenges four years running (2022–2025), placing 157th out of 4,100+ entrants in 2025.', tags: ['Reverse engineering', 'Security', 'Binary analysis'], href: 'https://flare-on.com/', rotation: '0deg'
  },
  'onnxstream-sdxl': {
    slug: 'onnxstream-sdxl', title: 'OnnxStream / SDXL', eyebrow: 'Low-RAM C++ inference', category: 'Low-level', status: 'Open-source contribution',
    image: '/projects/epaper-frame.jpg', alt: 'A compact generative-art display', summary: 'Added SDXL and SDXL Turbo support to OnnxStream, a streaming C++ inference engine.',
    note: 'OnnxStream keeps RAM usage low enough to run Stable Diffusion XL on a Raspberry Pi Zero 2 by streaming weights from disk and tightly managing intermediate tensors. Five of my PRs were merged upstream.', tags: ['C++', 'ONNX', 'SDXL', 'Raspberry Pi'], href: 'https://github.com/vitoplantamura/OnnxStream',
    links: [
      { label: 'Upstream repository', href: 'https://github.com/vitoplantamura/OnnxStream' },
      { label: 'SDXL Turbo pull request', href: 'https://github.com/vitoplantamura/OnnxStream/pull/46' },
      { label: 'My fork', href: 'https://github.com/AeroX2/OnnxStream' }
    ], rotation: '0deg'
  },
  'seed-reversal': {
    slug: 'seed-reversal', title: 'Seed reversal GPU optimization', eyebrow: 'Minecraft pack.png CUDA speedup', category: 'Low-level', status: 'Merged contribution',
    image: '/projects/pack.png', alt: 'The original Minecraft pack.png landscape', summary: 'CUDA kernel optimisation that more than doubled throughput for the Minecraft pack.png seed search.',
    note: 'Profiled the kernel with NVIDIA Visual Profiler and saw threads exiting early and wasting warp cycles. Splitting seed filtering and tree-position checks into separate kernels more than doubled speed.', tags: ['CUDA', 'GPU compute', 'Reverse engineering'], href: 'https://github.com/pack-png-mods/seed-reversal-gpu/pull/10',
    links: [
      { label: 'My fork', href: 'https://github.com/AeroX2/seed-reversal-gpu' },
      { label: 'Merged pull request', href: 'https://github.com/pack-png-mods/seed-reversal-gpu/pull/10' }
    ], rotation: '0deg'
  },
  'advent-of-code': {
    slug: 'advent-of-code', title: 'Advent of Code', eyebrow: 'Annual programming puzzles', category: 'Low-level', status: '2019—2024',
    image: '/projects/jrb8-still.jpg', alt: 'A home-built computer representing low-level puzzle work', summary: 'Six years of Advent of Code solutions across Python, Kotlin, Go, and Nim.',
    note: 'Mostly parsing, graph search, simulation, and dynamic programming puzzles. Switching languages each year is a good excuse to pick up something new.', tags: ['Python', 'Kotlin', 'Go', 'Nim'], href: 'https://github.com/AeroX2/advent-of-code-2024',
    links: [
      { label: '2024', href: 'https://github.com/AeroX2/advent-of-code-2024' },
      { label: '2023', href: 'https://github.com/AeroX2/advent-of-code-2023' },
      { label: '2022', href: 'https://github.com/AeroX2/advent-of-code-2022' },
      { label: '2021', href: 'https://github.com/AeroX2/advent-of-code-2021' },
      { label: '2020', href: 'https://github.com/AeroX2/advent-of-code-2020' },
      { label: '2019', href: 'https://github.com/AeroX2/advent-of-code-2019' }
    ], rotation: '0deg'
  },
  'side-quests': {
    slug: 'side-quests', title: 'Side quests', eyebrow: 'Smaller builds & experiments', category: 'Oddities', status: 'Assorted',
    image: '/labeled-media/20211226_144000.jpg', alt: 'A workbench covered in electronics and tools', summary: 'Smaller builds, repairs, and weekend experiments that didn’t need their own full write-up.',
    note: 'Includes motorised blinds, reactive TV backlighting, full-spectrum infrared photography, air-quality clocks, a mechanical segment clock, and an ESP32 kitchen assistant.', tags: ['Electronics', 'Fabrication', 'Experiments'], rotation: '0deg'
  },
  'ftl-models': {
    slug: 'ftl-models', title: 'FTL ship models', eyebrow: '3D-printable Blender models', category: 'Oddities', status: 'Printable',
    image: '/projects/ftl-kestrel-render.png', alt: 'A rendered printable model of the Kestrel from FTL', summary: '3D-printable Blender models of the Kestrel, Rebel Flagship, and Stealth Cruiser from FTL.',
    note: 'Modeled in Blender from the 2D top-down game sprites so they print cleanly and hold up in 3D.', tags: ['Blender', '3D printing', 'FTL'], href: 'https://github.com/AeroX2/ftl-models', rotation: '0deg'
  },
  wallet: {
    slug: 'wallet', title: 'Mechanical wallet', eyebrow: '3D-printed card ejector', category: 'Oddities', status: 'Printable',
    image: '/projects/wallet.jpg', alt: 'A printed mechanical wallet', summary: 'A 3D-printed card wallet whose thumb slider fans five cards out in a staggered cascade, with a rear compartment for cash and coins.',
    note: 'The slider, drive cam, and swing arm pivot together on a single axis; a stepped profile engages each card lane at a different point in the throw so the cards fan out evenly.', tags: ['FreeCAD', '3D printing', 'Mechanisms'], href: 'https://makerworld.com/en/models/3140570-sliding-wallet#profileId-3546008',
    credit: {
      prefix: 'Printable model:',
      label: 'Sliding Wallet on MakerWorld',
      href: 'https://makerworld.com/en/models/3140570-sliding-wallet#profileId-3546008'
    },
    links: [
      { label: 'MakerWorld model', href: 'https://makerworld.com/en/models/3140570-sliding-wallet#profileId-3546008' },
      { label: 'GitHub source', href: 'https://github.com/AeroX2/wallet' }
    ], rotation: '0deg'
  }
};

export const allProjects: Project[] = [
  ...projects,
  ...Object.values(drawerProjects)
];

export function findProject(slug: string | null | undefined) {
  if (!slug) return null;
  return allProjects.find((project) => project.slug === slug) ?? null;
}

export function projectMedia(slug: string) {
  if (slug === 'robodog') return showcaseMedia[slug] || [];
  return [
    ...(showcaseMedia[slug] || []),
    ...(generatedShowcaseMedia[slug] || [])
  ];
}

export function projectImages(project: Project) {
  const media = projectMedia(project.slug);
  const candidates = [
    { src: project.image, alt: project.alt },
    ...media.flatMap((item) => {
      if (item.type === 'image') return [{ src: item.src, alt: item.alt, label: item.label }];
      if ('poster' in item && item.poster) {
        return [
          { src: item.poster, alt: 'alt' in item ? item.alt : project.alt }
        ];
      }
      return [];
    })
  ];
  return candidates.filter(
    (image, index) =>
      /\.(?:jpe?g|png|webp)$/i.test(image.src) &&
      candidates.findIndex((candidate) => candidate.src === image.src) ===
        index
  );
}
