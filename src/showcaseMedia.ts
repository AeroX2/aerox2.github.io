export type ShowcaseMedia =
  | { type: 'image'; src: string; alt: string; caption: string; wide?: boolean; label?: string }
  | { type: 'video'; src: string; poster?: string; caption: string; crop?: boolean; position?: string }
  | { type: 'youtube'; src: string; title: string; caption: string }
  | { type: 'model'; src: string; poster?: string; alt: string; caption: string }
  | { type: 'robot-model'; src: string; poster?: string; alt: string; caption: string }
  | { type: 'board'; src: string; poster?: string; title: string; caption: string };

export const showcaseMedia: Record<string, ShowcaseMedia[]> = {
  robodog: [
    { type: 'robot-model', src: '/models/robodog-interactive.glb', poster: '/labeled-media/img_20260708_141350321.jpg', alt: 'Interactive articulated robot dog assembly', caption: 'Interactive view of Paul Gould’s original quadruped model, prepared for the web from the Phobos URDF.' },
    { type: 'image', src: '/labeled-media/img_20241111_122437126.jpg', alt: 'A side view of the first articulated robot dog leg module', caption: 'One leg proved the printed joints, belt reductions, motor, and controller could work as a module.' },
    { type: 'image', src: '/labeled-media/img_20250713_014440354.jpg', alt: 'An assembled robot dog half-chassis with two legs and an aluminium spine', caption: 'Two legs and the aluminium spine turned the joint design into the first half-chassis.' },
    { type: 'image', src: '/labeled-media/img_20260524_220322875.jpg', alt: 'The nearly complete robot dog during final bench integration', caption: 'Final bench integration brought the four leg modules, controllers, and power wiring together.' },
    { type: 'image', src: '/projects/robodog-controllers.jpg', alt: 'The current robot dog assembly with joint-mounted motor controllers', caption: 'The current assembly shows the final leg spacing and a controller mounted at every joint.' }
  ],
  'motor-controller': [
    { type: 'image', src: '/projects/motor-controller.jpg', alt: 'Custom motor controller installed beside a joint', caption: 'Compact BLDC control built for the robot dog.' },
    { type: 'board', src: '/boards/motor-controller.kicad_pcb', poster: '/projects/motor-controller.jpg', title: 'Robot-dog motor controller', caption: 'Open the real KiCad source in KiCanvas.' }
  ],
  'light-gun': [
    { type: 'model', src: '/models/light-gun.glb', poster: '/projects/light-gun-side.jpg', alt: 'Interactive wireless light gun enclosure', caption: 'Inspect the three-part enclosure.' }
  ],
  'sand-table': [
    { type: 'image', src: '/projects/sand-table-mechanism.jpg', alt: 'Printed gear train inside the sand table', caption: 'The compact polar drawing mechanism.' },
    { type: 'image', src: '/projects/sand-table.jpg', alt: 'The complete coffee-table prototype', caption: 'Built and moving, but paused while reliability problems are diagnosed.' }
  ],
  'moon-lamp': [],
  'single-key-keyboard': [
    { type: 'board', src: '/boards/single-key-keyboard.kicad_pcb', poster: '/projects/single-key-keyboard.jpg', title: 'Single-key keyboard', caption: 'Pan, zoom, and inspect the original round keyboard PCB in KiCanvas.' },
    { type: 'image', src: '/projects/single-key-keyboard-schematic.svg', alt: 'Complete single-key keyboard schematic', caption: 'The complete USB-C, ATtiny416, programming, and single-switch circuit.', wide: true }
  ],
  'brother-cart': [
    { type: 'image', src: '/projects/brother-cartridge.jpg', alt: 'Disassembled Brother embroidery cartridge', caption: 'Reverse-engineered storage hardware and a replacement cartridge.' }
  ],
  'epaper-frame': [
    { type: 'image', src: '/projects/epaper-frame.jpg', alt: 'E-paper frame showing generative artwork', caption: 'Generated images presented with the permanence of a print.' }
  ],
  'flare-on': [
    { type: 'image', src: '/labeled-media/img_20250205_194546494.jpg', alt: 'Flare-On 2024 reverse-engineering medal', caption: 'The 2024 Flare-On medal, earned by finishing the full challenge set for a fourth year.' }
  ],
  jrb8: [
    { type: 'model', src: '/models/jrb8-gds-stack.glb', poster: '/projects/jrb8-gds-layout.webp', alt: 'Interactive layered 3D reconstruction of the JRB8 silicon layout', caption: 'The final Sky130 fabrication GDS reconstructed as a layered chip stack; routing geometry is preserved while vertical spacing is exaggerated for inspection.' },
    { type: 'image', src: '/projects/jrb8-still.jpg', alt: 'JRB8 running on a Tiny Tapeout board', caption: 'A home-grown CPU, toolchain, and browser programmer running in silicon.' },
    { type: 'youtube', src: 'https://www.youtube-nocookie.com/embed/FRaOzFBtV3o', title: 'Original Logisim 8-bit Fibonacci demonstration', caption: 'The original Logisim computer runs an eight-digit Fibonacci program before the design moved to HDL and silicon.' }
  ],
  wallet: [
    { type: 'video', src: '/projects/wallet-product-film.mp4', poster: '/projects/wallet-film-poster.png', caption: 'The V2 product film, built from the exact FreeCAD solids: the slider fans five cards into a cascade, then the rear compartment loads notes and coins.' },
    { type: 'image', src: '/projects/wallet.jpg', alt: 'Printed mechanical wallet prototype', caption: 'A compact card wallet explored through several retention mechanisms.', wide: true },
    { type: 'model', src: '/models/wallet.glb', poster: '/projects/wallet.jpg', alt: 'Interactive mechanical wallet model', caption: 'Inspect the wallet body and mechanism.' }
  ],
  'onnxstream-sdxl': [],
  'seed-reversal': [
    { type: 'image', src: '/projects/pack.png', alt: 'The original Minecraft pack.png landscape', caption: 'The seed-reversal work starts from the most recognisable image in Minecraft.' }
  ],
  'advent-of-code': [],
  'ftl-models': [
    { type: 'model', src: '/models/ftl-kestrel.glb', poster: '/projects/ftl-kestrel-render.png', alt: 'Interactive FTL Kestrel model', caption: 'A printable Blender interpretation of the Kestrel.' },
    { type: 'model', src: '/models/ftl-rebel-flagship.glb', poster: '/projects/ftl-rebel-flagship-render.png', alt: 'Interactive FTL Rebel Flagship model', caption: 'The Rebel Flagship translated from game artwork into a printable model.' },
    { type: 'model', src: '/models/ftl-stealth-cruiser.glb', poster: '/projects/ftl-stealth-cruiser-render.png', alt: 'Interactive FTL Stealth Cruiser model', caption: 'The Stealth Cruiser recreated as a printable Blender model.' }
  ],
  'epaper-smart-watch': [
    { type: 'image', src: '/projects/epaper-watch-ai-studio-watermarked.png', alt: 'AI-generated studio illustration of the e-paper watch based on prototype photos', caption: 'AI-generated studio image based on the original photos below. Button details differ from the physical prototype.', wide: true },
    { type: 'image', src: '/projects/epaper-watch-original-desk.jpg', alt: 'Original photo of the working e-paper watch and black strap on a desk mat', caption: 'Original, unedited photo — the working watch in its printed enclosure on the desk.' },
    { type: 'image', src: '/projects/epaper-watch-original-wrist.jpg', alt: 'Original photo of the working e-paper watch worn on a wrist', caption: 'Original, unedited photo — the physical prototype worn on the wrist.' },
    { type: 'board', src: '/boards/epaper-smart-watch.kicad_pcb', title: 'E-paper smart watch', caption: 'Pan, zoom, and inspect the latest routed watch PCB in KiCanvas.' },
    { type: 'image', src: '/projects/epaper-watch-schematic.svg', alt: 'Complete e-paper smart watch schematic', caption: 'The latest power, display, sensing, charging, USB, and wireless design on one schematic sheet.', wide: true },
    { type: 'image', src: '/projects/epaper-watch-3d.png', alt: 'Three-quarter 3D render of the latest e-paper smart watch PCB', caption: 'The latest routed board rendered with the USB-C connector, controls, sensing, charging, and wireless hardware populated.', wide: true },
    { type: 'image', src: '/projects/epaper-watch-front.jpg', alt: 'Earlier fabricated round e-paper smart watch PCB', caption: 'The dense component side of the earlier fabricated revision.' },
    { type: 'image', src: '/projects/epaper-watch-back.jpg', alt: 'Back of an earlier round e-paper smart watch PCB', caption: 'Display and programming connections on the earlier fabricated revision.' },
    { type: 'image', src: '/projects/epaper-watch-current-board.jpg', alt: 'The newer purple e-paper smart watch circuit board', caption: 'The newer fabricated board brings the wireless MCU, display connector, power system, sensors, and controls onto the round layout.' },
    { type: 'image', src: '/projects/epaper-watch-display-prototype.jpg', alt: 'The e-paper smart watch display running in the bare watch assembly', caption: 'The display and firmware running together in the bare watch assembly.' },
    { type: 'image', src: '/projects/epaper-watch-case-prototype.jpg', alt: 'A working e-paper smart watch in its first printed enclosure', caption: 'The working display fitted into the first printed enclosure for an on-wrist proportion check.' }
  ]
};
