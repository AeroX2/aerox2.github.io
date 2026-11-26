export type ShowcaseMedia =
  | { type: 'image'; src: string; alt: string; caption: string; wide?: boolean; label?: string }
  | { type: 'video'; src: string; poster?: string; caption: string; crop?: boolean; position?: string }
  | { type: 'youtube'; src: string; title: string; caption: string }
  | { type: 'model'; src: string; poster?: string; alt: string; caption: string }
  | { type: 'robot-model'; src: string; poster?: string; alt: string; caption: string }
  | { type: 'board'; src: string; poster?: string; title: string; caption: string };

export const showcaseMedia: Record<string, ShowcaseMedia[]> = {
  robodog: [
    { type: 'robot-model', src: '/models/robodog-interactive.glb', poster: '/labeled-media/img_20260708_141350321.jpg', alt: 'Interactive articulated robot dog assembly', caption: 'Interactive view of Paul Gould’s quadruped model, exported from the Phobos URDF.' },
    { type: 'image', src: '/labeled-media/img_20241111_122437126.jpg', alt: 'A side view of the first articulated robot dog leg module', caption: 'First single leg module with printed joints, belt reductions, motor, and controller.' },
    { type: 'image', src: '/labeled-media/img_20250713_014440354.jpg', alt: 'An assembled robot dog half-chassis with two legs and an aluminium spine', caption: 'First half-chassis: two legs mounted to the aluminium spine.' },
    { type: 'image', src: '/labeled-media/img_20260524_220322875.jpg', alt: 'The nearly complete robot dog during final bench integration', caption: 'All four leg modules, controllers, and power wiring coming together on the bench.' },
    { type: 'image', src: '/projects/robodog-controllers.jpg', alt: 'The current robot dog assembly with joint-mounted motor controllers', caption: 'Current assembly showing the final leg spacing and a motor controller on each joint.' }
  ],
  'motor-controller': [
    { type: 'image', src: '/projects/motor-controller.jpg', alt: 'Custom motor controller installed beside a joint', caption: 'Custom BLDC controller mounted on a robot dog joint.' },
    { type: 'board', src: '/boards/motor-controller.kicad_pcb', poster: '/projects/motor-controller.jpg', title: 'Robot-dog motor controller', caption: 'Interactive KiCad board view in KiCanvas.' }
  ],
  'light-gun': [
    { type: 'model', src: '/models/light-gun.glb', poster: '/projects/light-gun-side.jpg', alt: 'Interactive wireless light gun enclosure', caption: '3D view of the three-part printed shell.' }
  ],
  'sand-table': [
    { type: 'image', src: '/projects/sand-table-mechanism.jpg', alt: 'Printed gear train inside the sand table', caption: 'The polar drawing mechanism underneath the table.' },
    { type: 'image', src: '/projects/sand-table.jpg', alt: 'The complete coffee-table prototype', caption: 'Working coffee-table prototype, currently paused while debugging reliability issues.' }
  ],
  'moon-lamp': [],
  'single-key-keyboard': [
    { type: 'board', src: '/boards/single-key-keyboard.kicad_pcb', poster: '/projects/single-key-keyboard.jpg', title: 'Single-key keyboard', caption: 'Interactive KiCad layout of the round single-key PCB.' },
    { type: 'image', src: '/projects/single-key-keyboard-schematic.svg', alt: 'Complete single-key keyboard schematic', caption: 'Full schematic: USB-C, ATtiny416, programming header, and single switch.', wide: true }
  ],
  'brother-cart': [
    { type: 'image', src: '/projects/brother-cartridge.jpg', alt: 'Disassembled Brother embroidery cartridge', caption: 'Original cartridge hardware next to the replacement board.' }
  ],
  'epaper-frame': [
    { type: 'image', src: '/projects/epaper-frame.jpg', alt: 'E-paper frame showing generative artwork', caption: 'Locally generated artwork displayed on the colour e-paper panel.' }
  ],
  'flare-on': [
    { type: 'image', src: '/labeled-media/img_20250205_194546494.jpg', alt: 'Flare-On 2024 reverse-engineering medal', caption: '2024 Flare-On finisher medal (fourth year completing the full challenge set).' }
  ],
  jrb8: [
    { type: 'model', src: '/models/jrb8-gds-stack.glb', poster: '/projects/jrb8-gds-layout.webp', alt: 'Interactive layered 3D reconstruction of the JRB8 silicon layout', caption: 'Sky130 fabrication GDS as a layered 3D stack (vertical spacing is exaggerated so the metal layers are easier to inspect).' },
    { type: 'image', src: '/projects/jrb8-still.jpg', alt: 'JRB8 running on a Tiny Tapeout board', caption: 'JRB8 running on the Tiny Tapeout demo board.' },
    { type: 'youtube', src: 'https://www.youtube-nocookie.com/embed/FRaOzFBtV3o', title: 'Original Logisim 8-bit Fibonacci demonstration', caption: 'The original Logisim version running an 8-digit Fibonacci program before moving to Verilog and silicon.' }
  ],
  wallet: [
    { type: 'video', src: '/projects/wallet-product-film.mp4', poster: '/projects/wallet-film-poster.png', caption: 'V2 demo rendered from the FreeCAD solids: thumb slider fanning five cards out, plus the rear cash and coin compartment.' },
    { type: 'image', src: '/projects/wallet.jpg', alt: 'Printed mechanical wallet prototype', caption: 'Printed prototype after testing a few card-retention mechanisms.', wide: true },
    { type: 'model', src: '/models/wallet.glb', poster: '/projects/wallet.jpg', alt: 'Interactive mechanical wallet model', caption: '3D view of the wallet body and slider mechanism.' }
  ],
  'onnxstream-sdxl': [],
  'seed-reversal': [
    { type: 'image', src: '/projects/pack.png', alt: 'The original Minecraft pack.png landscape', caption: 'The original Minecraft pack.png world icon we were reversing the seed for.' }
  ],
  'advent-of-code': [],
  'ftl-models': [
    { type: 'model', src: '/models/ftl-kestrel.glb', poster: '/projects/ftl-kestrel-render.png', alt: 'Interactive FTL Kestrel model', caption: '3D-printable Kestrel modeled in Blender.' },
    { type: 'model', src: '/models/ftl-rebel-flagship.glb', poster: '/projects/ftl-rebel-flagship-render.png', alt: 'Interactive FTL Rebel Flagship model', caption: '3D-printable Rebel Flagship modeled in Blender.' },
    { type: 'model', src: '/models/ftl-stealth-cruiser.glb', poster: '/projects/ftl-stealth-cruiser-render.png', alt: 'Interactive FTL Stealth Cruiser model', caption: '3D-printable Stealth Cruiser modeled in Blender.' }
  ],
  'epaper-smart-watch': [
    { type: 'image', src: '/projects/epaper-watch-ai-studio-watermarked.png', alt: 'AI-generated studio illustration of the e-paper watch based on prototype photos', caption: 'AI-generated studio image based on the prototype photos below (button details differ from the real watch).', wide: true },
    { type: 'image', src: '/projects/epaper-watch-original-desk.jpg', alt: 'Original photo of the working e-paper watch and black strap on a desk mat', caption: 'Unedited photo of the working watch in its printed case on the desk.' },
    { type: 'image', src: '/projects/epaper-watch-original-wrist.jpg', alt: 'Original photo of the working e-paper watch worn on a wrist', caption: 'Unedited photo of the prototype on the wrist.' },
    { type: 'board', src: '/boards/epaper-smart-watch.kicad_pcb', title: 'E-paper smart watch', caption: 'Interactive KiCad layout of the latest routed watch PCB.' },
    { type: 'image', src: '/projects/epaper-watch-schematic.svg', alt: 'Complete e-paper smart watch schematic', caption: 'Full schematic: power, display, sensors, charging, USB-C, and STM32WB.', wide: true },
    { type: 'image', src: '/projects/epaper-watch-3d.png', alt: 'Three-quarter 3D render of the latest e-paper smart watch PCB', caption: '3D render of the latest routed PCB with components populated.', wide: true },
    { type: 'image', src: '/projects/epaper-watch-front.jpg', alt: 'Earlier fabricated round e-paper smart watch PCB', caption: 'Component side of the earlier fabricated board revision.' },
    { type: 'image', src: '/projects/epaper-watch-back.jpg', alt: 'Back of an earlier round e-paper smart watch PCB', caption: 'Display and programming headers on the earlier revision.' },
    { type: 'image', src: '/projects/epaper-watch-current-board.jpg', alt: 'The newer purple e-paper smart watch circuit board', caption: 'Newer fabricated purple PCB with the STM32WB, display connector, power, sensors, and buttons.' },
    { type: 'image', src: '/projects/epaper-watch-display-prototype.jpg', alt: 'The e-paper smart watch display running in the bare watch assembly', caption: 'Display and firmware running on the bare assembly.' },
    { type: 'image', src: '/projects/epaper-watch-case-prototype.jpg', alt: 'A working e-paper smart watch in its first printed enclosure', caption: 'Working display fitted into the first 3D-printed case to check size on the wrist.' }
  ]
};
