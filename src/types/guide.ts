export type Category = 'survival' | 'crafting' | 'creatures' | 'biomes' | 'story' | 'tips'
export type Difficulty = 'beginner' | 'intermediate' | 'advanced'

export interface GuideSection {
  id: string
  title: string
  content: string
}

export interface Guide {
  slug: string
  title: string
  description: string
  category: Category
  difficulty: Difficulty
  readTime: number
  publishedAt: string
  coverImage: string
  featured: boolean
  sections: GuideSection[]
  tags: string[]
  relatedSlugs: string[]
}

export const CATEGORY_META: Record<Category, { label: string; color: string; icon: string; description: string }> = {
  survival:  { label: 'Survival',  color: 'bg-red-500/20 text-red-300 border-red-500/30',    icon: '🫁', description: 'Oxygen, food & water management' },
  crafting:  { label: 'Crafting',  color: 'bg-amber-500/20 text-amber-300 border-amber-500/30', icon: '🔧', description: 'Blueprints & resource synthesis' },
  creatures: { label: 'Creatures', color: 'bg-purple-500/20 text-purple-300 border-purple-500/30', icon: '🦑', description: 'Deep-sea fauna & how to survive them' },
  biomes:    { label: 'Biomes',    color: 'bg-teal-500/20 text-teal-300 border-teal-500/30',   icon: '🌊', description: 'Biome maps & resource locations' },
  story:     { label: 'Story',     color: 'bg-blue-500/20 text-blue-300 border-blue-500/30',   icon: '📖', description: 'Main quests & hidden lore' },
  tips:      { label: 'Tips',      color: 'bg-green-500/20 text-green-300 border-green-500/30', icon: '💡', description: 'Pro tips & efficiency tricks' },
}

export const DIFFICULTY_META: Record<Difficulty, { label: string; color: string }> = {
  beginner:     { label: 'Beginner',     color: 'bg-green-500/20 text-green-300 border-green-500/30' },
  intermediate: { label: 'Intermediate', color: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30' },
  advanced:     { label: 'Advanced',     color: 'bg-red-500/20 text-red-300 border-red-500/30' },
}
