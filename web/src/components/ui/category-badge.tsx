import {
  Waves,
  Palette,
  FlaskConical,
  Music,
  Shield,
  BookOpen,
  Smile,
  Leaf,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  Waves,
  Palette,
  FlaskConical,
  Music,
  Shield,
  BookOpen,
  Smile,
  Leaf,
};

interface CategoryBadgeProps {
  name: string;
  icon: string;
  color: string;
  className?: string;
}

export function CategoryBadge({ name, icon, color, className = "" }: CategoryBadgeProps) {
  const IconComponent = ICON_MAP[icon];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${className}`}
      style={{ backgroundColor: `${color}15`, color }}
    >
      {IconComponent && <IconComponent className="h-3.5 w-3.5" style={{ color }} />}
      {name}
    </span>
  );
}
