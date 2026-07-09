Part 1: The Architectural Blueprint
Typography Strategy

Primary Display (Headlines): Helvetica Now Display or Geist Sans. Weight: Black (900). Tracking: -0.04em (tighter than standard to look aggressive and modern).

Secondary (UI & Body): Inter. Weight: Medium (500) and Regular (400). Tracking: -0.01em.

Hierarchy: Headlines must be massive (e.g., text-6xl or text-7xl on desktop). Body copy should be small, legible, and grayed out (text-neutral-400) to keep the focus on the product and the CTA.

The UI Components

The Switch (Hero Section): We use an iOS-style Segmented Control, but scaled up for web. A pill-shaped container with a frosted glass background (backdrop-blur-xl bg-white/10). The active state is a solid white block with a smooth Framer Motion layout animation sliding between "The Pen" and "The Pill".

The Feature Pointers (Hero): Absolute positioned divs. A 1px solid line (border-neutral-700) extending from the central hovering product to a small text node. Font: Inter, text-[10px], uppercase, tracking-widest.

The Trust Bento Grid (Post-Scroll Section): Below the morphing man, we drop a 3-block Bento Grid to hammer home the logistics pulled from MedExpress. Deep black cards (bg-neutral-900), 1px subtle borders (border-white/5), slight inner shadows.

The Sticky CTA: A persistent, fixed bottom-4 left-4 right-4 z-50 container on mobile. Blured background. A massive, edge-to-edge bright accent button (e.g., Electric Blue #2563EB). It never leaves the screen.

Part 2: The Content Matrix (Ripped & Refined)
We are taking the core claims from Simple Online Pharmacy and MedExpress and making them punchy. No clinical essays.

Hero Section

Pre-header: START YOUR WEIGHT LOSS JOURNEY FROM £59*

Headline: Lose up to 20% of your body weight.

Sub-copy (Under the switch): The Medical Weight Loss Secret. Powered by GLP-1. No clinic visits required.

Pointer 1: Quiet Food Noise

Pointer 2: Curb Cravings

Pointer 3: Target Stubborn Fat

CTA Button: Get Started →

Scroll Section (The Morphing Sequence)

Scroll Trigger 1 (Heavy state): They did it... you can too. Stop fighting your own willpower.

Scroll Trigger 2 (Mid state): Effortless weight loss, unlocked. Our protocol replicates your body's natural satiety hormones.

Scroll Trigger 3 (Lean state): Real results. Zero judgment. Shipped discreetly to your door.

The Logistics Bento Grid (Bottom of page)

Card 1: 🔄 Ongoing personalised support. Access medical advice from UK medical experts 24/7.

Card 2: 📦 Discreet next-day delivery. No pharmacy queues. Delivered straight to your door in unbranded packaging.

Card 3: 📉 No hidden fees. The price you see is the price you pay. Pause or cancel anytime.

Part 3: The Antigravity Build Prompt
Copy and paste this exactly into your builder. It lays down the strict laws for the DOM structure.

System Prompt: High-Conversion Medical Funnel

Build a single-page Next.js App Router landing page using Tailwind CSS v4, Framer Motion, and GSAP.
Visuals: Extreme high-end tech aesthetic. Dark mode default (bg-[#050505], text white).

Structure:

Hero Section (min-h-screen relative flex flex-col items-center pt-24):

Create a custom segmented control toggle switch (Pill vs. Pen) using Framer Motion for the active state slider.

Below it, a massive central div (500x500px) that acts as an image placeholder. Give it an ID hero-asset-container.

Add 3 absolute positioned text nodes with 1px SVG lines pointing to the center of the container (Text: "Quiet Food Noise", "Curb Cravings", "Target Stubborn Fat"). Use uppercase, tiny, highly tracked typography.

GSAP Scroll Section (relative w-full h-[300vh]):

Two columns on desktop, stacked on mobile.

Left column (sticky top-0 h-screen flex items-center justify-center): Contains an image placeholder for a morphing sequence. ID: scroll-morph-asset.

Right column: Three distinct text blocks with h-screen spacing. Use GSAP ScrollTrigger so that as each text block enters the viewport, it triggers a state change callback for the scroll-morph-asset.

Trust Bento Grid (grid grid-cols-1 md:grid-cols-3 gap-4 p-4 max-w-5xl mx-auto):

Create 3 glassmorphic cards (bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6).

Sticky Mobile CTA (fixed bottom-0 w-full p-4 z-50 mix-blend-normal):

A full-width button. Text: "Get Started →". Background: #2563EB.

Rules: No standard navbars. No external routing. Output human-grade code. Isolate the toggle component and the GSAP logic into separate files.

Part 4: The Asset Generation Brief
You need 3 specific assets to make this work. Here is exactly what you need to generate using tools like Midjourney (for the base image) and Runway Gen-3 / Luma Dream Machine (for the motion), or a 3D artist.

Asset 1: The Hovering Vial (The Pen/Injection)

Visual: A frosted glass medical vial with a clean, minimalist white label (Blue accent text). It must sit on a pure black or transparent background (#050505).

Motion (Looping GIF/MP4): A subtle, continuous vertical hover (floating up and down by about 15 pixels). The lighting must reflect dynamically off the glass as it moves to sell the realism. No background elements—just the product.

Asset 2: The Hovering Pill Jar

Visual: A sleek, matte-finish supplement jar, slightly tilted. High-end, similar to the Monat reference. Small capsules spilling out slightly. Pure black or transparent background.

Motion (Looping GIF/MP4): Same as the vial. A smooth, weightless, continuous sine-wave hover. The lighting must hit the matte edges perfectly.

Asset 3: The Scroll-Morphing Human (The Hardest Asset)

Execution Strategy: Do NOT generate a single video for this. Standard video playback tied to scroll performance is awful on mobile. You need an Image Sequence (a spritesheet or sequence of 30-60 WebP images).

Visual Requirement: Generate a 3D avatar or use a photorealistic studio shot on a solid background.

Frame 1: Heavier physique, neutral lighting.

Frame 30 (Middle): Transitioning, slightly leaner.

Frame 60: Lean, athletic silhouette.

Implementation: The Antigravity code will use GSAP to scrub through these images based on the user's scroll position. If they scroll fast, he slims down fast. If they scroll backwards, he gains the weight back. This ties the physical action of scrolling directly to the psychological result of the product.