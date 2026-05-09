import type { Guide } from '@/types/guide'

export const guides: Guide[] = [
  {
    slug: 'survival-basics',
    title: 'Survival Basics: Oxygen, Food & Water Management',
    description: 'Master the core survival mechanics of Subnautica 2 — keep your vitals in check and avoid dying from resource depletion in the deep.',
    category: 'survival',
    difficulty: 'beginner',
    readTime: 8,
    publishedAt: '2025-03-15',
    coverImage: 'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=800&q=80',
    featured: true,
    tags: ['oxygen', 'food', 'water', 'beginner', 'basics'],
    relatedSlugs: ['crafting-starter-kit', 'biome-shallows'],
    sections: [
      {
        id: 'oxygen',
        title: 'Oxygen Management',
        content: `<p>Oxygen is the most urgent survival resource in Subnautica 2. Your default tank holds <strong>45 seconds</strong> of air. Consumption rate stays constant regardless of depth, but ascending from deeper water takes longer.</p>
<ul>
  <li>Always watch the oxygen bar in the top-right corner — start ascending when it drops below <strong>20%</strong></li>
  <li>Look for <strong>Oxygen Plants</strong> in shallow areas; swimming near them automatically refills your tank</li>
  <li>Craft an <strong>O2 Tank</strong> as a priority — it extends your supply from 45 s to 75 s</li>
  <li>The upgraded <strong>High Capacity O2 Tank</strong> provides 135 seconds of air</li>
</ul>
<p>Pro tip: the interior of any base you build underwater is automatically filled with air, making it a convenient mid-dive refill point.</p>`,
      },
      {
        id: 'food-water',
        title: 'Food & Water',
        content: `<p>Your food and water bars drain slowly over time and faster during high-intensity activity like sprinting or fleeing predators.</p>
<h3>Getting Food</h3>
<ul>
  <li><strong>Fish</strong>: grab them bare-handed. Eat raw for a quick food boost (but it lowers hydration), or cook them at the <strong>Fabricator</strong> for a better yield</li>
  <li><strong>Marblemelon</strong>: a plant fruit found in shallow areas that restores both food and water simultaneously — the best early-game food source</li>
  <li><strong>Nutrient Block</strong>: a crafted food item that's easy to carry in bulk</li>
</ul>
<h3>Getting Water</h3>
<ul>
  <li>Use the <strong>Fabricator</strong> to combine Salt + Bleach into <strong>Disinfected Water</strong></li>
  <li>Cooking fish produces a <strong>Fresh Water</strong> byproduct</li>
  <li>Build a <strong>Water Filtration Machine</strong> for a steady automated water supply — the best mid-game solution</li>
</ul>`,
      },
      {
        id: 'health',
        title: 'Health & Radiation',
        content: `<p>Health does not regenerate naturally. Restore it with <strong>First Aid Kits</strong> or certain foods.</p>
<p>Early in the game, the crashed Aurora emits <strong>radiation</strong> that drains your health whenever you get close. Two ways to deal with it:</p>
<ul>
  <li>Craft a <strong>Radiation Suit</strong> to safely enter the radiation zone</li>
  <li>Repair the Aurora's <strong>nuclear reactor</strong> to permanently stop the radiation</li>
</ul>`,
      },
    ],
  },
  {
    slug: 'crafting-starter-kit',
    title: 'Beginner Crafting Checklist: First 30-Minute Priorities',
    description: 'The most critical 30 minutes after crash-landing — a priority-ordered list of what to craft first to establish your survival foundation.',
    category: 'crafting',
    difficulty: 'beginner',
    readTime: 6,
    publishedAt: '2025-03-20',
    coverImage: 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=800&q=80',
    featured: true,
    tags: ['crafting', 'blueprints', 'beginner', 'priority', 'fabricator'],
    relatedSlugs: ['survival-basics', 'base-building-101'],
    sections: [
      {
        id: 'priority-1',
        title: 'Priority 1 (0–10 minutes)',
        content: `<p>Leave the escape pod and immediately gather nearby resources to craft these items:</p>
<ul>
  <li><strong>Fabricator</strong>: already installed in the escape pod — no crafting needed</li>
  <li><strong>Survival Knife</strong>: Titanium × 1 + Silicone Rubber × 1 — used for harvesting plants and basic defense</li>
  <li><strong>Scanner</strong>: Titanium × 1 + Battery × 1 — scan new objects to unlock blueprints</li>
  <li><strong>O2 Tank</strong>: Titanium × 3 — extends oxygen from 45 s to 75 s</li>
</ul>`,
      },
      {
        id: 'priority-2',
        title: 'Priority 2 (10–20 minutes)',
        content: `<p>Build a stable food and tool chain:</p>
<ul>
  <li><strong>Fins</strong>: Silicone Rubber × 2 — dramatically increases swim speed</li>
  <li><strong>Rebreather</strong>: Titanium × 1 + Silicone Rubber × 1 — reduces oxygen consumption at depth</li>
  <li><strong>Beacon</strong>: Copper × 1 + Titanium × 1 — mark important locations on your HUD</li>
</ul>`,
      },
      {
        id: 'priority-3',
        title: 'Priority 3 (20–30 minutes)',
        content: `<p>Prepare for base construction:</p>
<ul>
  <li><strong>Habitat Builder</strong>: Copper × 3 + Titanium × 3 — the essential tool for building underwater bases</li>
  <li><strong>Seaglide</strong>: Copper × 1 + Battery × 1 + Lubricant × 1 — the fastest underwater movement tool</li>
  <li><strong>Storage Container</strong>: Titanium × 2 — expand your escape pod's storage capacity</li>
</ul>`,
      },
    ],
  },
  {
    slug: 'creatures-leviathan-guide',
    title: 'Leviathan Class Creatures: Encounter & Escape Guide',
    description: 'A full breakdown of the most dangerous leviathan-class creatures in the deep, with proven escape strategies so you don\'t become their next meal.',
    category: 'creatures',
    difficulty: 'advanced',
    readTime: 12,
    publishedAt: '2025-04-01',
    coverImage: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80',
    featured: true,
    tags: ['leviathan', 'dangerous creatures', 'escape', 'advanced', 'deep sea'],
    relatedSlugs: ['biome-deep-zone', 'crafting-prawn-suit'],
    sections: [
      {
        id: 'reaper',
        title: 'Reaper Leviathan',
        content: `<p>The Reaper is the most common leviathan in the mid-depth zone (300–500 m). It measures roughly 55 metres and has a devastating grab attack.</p>
<h3>Behaviour</h3>
<ul>
  <li>Patrols a fixed territory with a detection range of about <strong>50 metres</strong></li>
  <li>Emits a distinctive low-frequency roar when it spots a target</li>
  <li>A grab attack deals <strong>80 damage</strong> and flings the player away</li>
</ul>
<h3>Escape Strategies</h3>
<ul>
  <li><strong>Best option</strong>: flee at full speed with the Seaglide. The Reaper tops out at ~12 m/s; the Seaglide reaches ~11 m/s — use terrain to break line of sight</li>
  <li>Head toward <strong>shallow water</strong>; Reapers won't pursue above 100 m depth</li>
  <li>Throw a <strong>Peeper</strong> as a decoy to distract it</li>
  <li>If you're in a <strong>Seamoth</strong>, the Reaper will attack the vehicle instead of you — use that window to escape</li>
</ul>`,
      },
      {
        id: 'ghost',
        title: 'Ghost Leviathan',
        content: `<p>Ghost Leviathans inhabit depths below 500 m and are among the largest creatures in the game, exceeding 100 metres in length.</p>
<h3>Special Abilities</h3>
<ul>
  <li>Can fire a <strong>bioelectric pulse</strong> with a 20-metre radius, dealing 55 damage and temporarily disabling vehicles</li>
  <li>Juvenile Ghost Leviathans in the Lost River are less aggressive</li>
</ul>
<h3>Recommended Approach</h3>
<p>Before entering Ghost Leviathan territory, equip your <strong>Cyclops</strong> with a Silent Running module to minimise noise. Never run the engine at full power inside their patrol zone.</p>`,
      },
    ],
  },
  {
    slug: 'biome-shallows',
    title: 'Safe Shallows Complete Guide: The Beginner Starting Zone',
    description: 'A full breakdown of the Safe Shallows starting area — resource locations, creature index, and exploration routes to help new players build a strong early foundation.',
    category: 'biomes',
    difficulty: 'beginner',
    readTime: 10,
    publishedAt: '2025-04-10',
    coverImage: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80',
    featured: false,
    tags: ['safe shallows', 'starter zone', 'resources', 'map', 'exploration'],
    relatedSlugs: ['survival-basics', 'crafting-starter-kit'],
    sections: [
      {
        id: 'overview',
        title: 'Zone Overview',
        content: `<p>The Safe Shallows is the game's starting biome, spanning 0–100 m depth. It's well-lit, almost entirely free of dangerous predators, and the best place to stockpile early resources.</p>
<p>Key characteristics:</p>
<ul>
  <li>Comfortable water temperature, no radiation threat</li>
  <li>High visibility with wide open sightlines</li>
  <li>Dense coral reefs packed with harvestable materials</li>
</ul>`,
      },
      {
        id: 'resources',
        title: 'Resource Locations',
        content: `<h3>Minerals</h3>
<ul>
  <li><strong>Titanium</strong>: the most common material, found throughout the entire zone — your primary crafting ingredient</li>
  <li><strong>Copper Ore</strong>: orange-coloured deposits, concentrated at the base of coral formations</li>
  <li><strong>Salt Deposit</strong>: white crystals used to craft Disinfected Water</li>
  <li><strong>Quartz</strong>: transparent crystals, the raw material for glass</li>
</ul>
<h3>Biological Resources</h3>
<ul>
  <li><strong>Peeper</strong>: the most common fish — edible and also used as a decoy material</li>
  <li><strong>Bladderfish</strong>: used to craft Filtered Water</li>
  <li><strong>Marblemelon</strong>: plant fruit that restores both food and water at once</li>
</ul>`,
      },
    ],
  },
  {
    slug: 'base-building-101',
    title: 'Underwater Base Building 101: Location, Layout & Power',
    description: 'Build your first underwater base from scratch — covering the best site selection strategies, module layout planning, and setting up a solar power system.',
    category: 'crafting',
    difficulty: 'intermediate',
    readTime: 15,
    publishedAt: '2025-04-18',
    coverImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    featured: true,
    tags: ['base building', 'power', 'solar', 'layout', 'mid-game'],
    relatedSlugs: ['crafting-starter-kit', 'biome-shallows'],
    sections: [
      {
        id: 'location',
        title: 'Site Selection',
        content: `<p>Where you build your base has a huge impact on your experience. An ideal early-game location should:</p>
<ul>
  <li>Be at <strong>50–100 m depth</strong>: too shallow and solar efficiency drops; too deep and construction costs spike</li>
  <li>Sit close to <strong>resource-rich areas</strong> to cut down on travel time</li>
  <li>Avoid leviathan patrol routes</li>
  <li>Have flat terrain for easy expansion</li>
</ul>
<p>Recommended early-game spot: the <strong>border between the Safe Shallows and the Mushroom Forest</strong>, around 80 m depth — resource-dense and relatively safe.</p>`,
      },
      {
        id: 'modules',
        title: 'Core Module List',
        content: `<p>Listed in build priority order:</p>
<ul>
  <li><strong>I Compartment</strong>: the basic corridor that connects all other modules</li>
  <li><strong>T Compartment</strong>: three-way junction for branching layouts</li>
  <li><strong>Multipurpose Room</strong>: the largest interior space — place your Fabricator and storage here</li>
  <li><strong>Observatory</strong>: 360° glass dome for scouting and aesthetics</li>
  <li><strong>Moonpool</strong>: docks and recharges vehicles — essential once you have a Seamoth</li>
</ul>`,
      },
      {
        id: 'power',
        title: 'Power Systems',
        content: `<p>Your base needs a continuous power supply to keep the Fabricator, lights, and other systems running. When power runs out, everything shuts down.</p>
<h3>Solar Panel</h3>
<p>The simplest early power source — mount it on top of your base. <strong>Efficiency drops with depth:</strong></p>
<ul>
  <li>0–50 m: 100% efficiency</li>
  <li>50–100 m: ~60% efficiency</li>
  <li>Below 100 m: efficiency falls off sharply</li>
</ul>
<h3>Thermal Plant</h3>
<p>Place it near a <strong>lava zone</strong> for a stable, high-output power source. This is the go-to option for deep-sea bases in the mid-to-late game.</p>`,
      },
    ],
  },
]

export function getGuideBySlug(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug)
}

export function getGuidesByCategory(category: string): Guide[] {
  if (category === 'all') return guides
  return guides.filter((g) => g.category === category)
}

export function getFeaturedGuides(): Guide[] {
  return guides.filter((g) => g.featured)
}

export function getRelatedGuides(slugs: string[]): Guide[] {
  return slugs.map((s) => getGuideBySlug(s)).filter(Boolean) as Guide[]
}
