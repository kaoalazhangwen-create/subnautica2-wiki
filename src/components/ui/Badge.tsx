import { CATEGORY_META, DIFFICULTY_META, type Category, type Difficulty } from '@/types/guide'

interface BadgeProps {
  variant: 'category' | 'difficulty'
  value: Category | Difficulty
  className?: string
}

export function Badge({ variant, value, className = '' }: BadgeProps) {
  const meta =
    variant === 'category'
      ? CATEGORY_META[value as Category]
      : DIFFICULTY_META[value as Difficulty]

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${meta.color} ${className}`}
    >
      {'icon' in meta && <span>{meta.icon}</span>}
      {meta.label}
    </span>
  )
}
