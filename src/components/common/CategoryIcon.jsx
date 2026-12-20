import {
  Palette,
  Code2,
  GraduationCap,
  Sparkles,
  Wrench,
  CalendarHeart,
  Layers,
} from 'lucide-react';

const ICON_MAP = {
  Palette,
  Code2,
  GraduationCap,
  Sparkles,
  Wrench,
  CalendarHeart,
};

export function CategoryIcon({ name, className = 'w-5 h-5', style }) {
  const Component = ICON_MAP[name] || Layers;
  return <Component className={className} style={style} aria-hidden="true" />;
}
