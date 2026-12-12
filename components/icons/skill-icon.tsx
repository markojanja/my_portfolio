import * as Si from "react-icons/si";
import type { IconType } from "react-icons";

const icons: Record<string, IconType> = Si;

export function SkillIcon({
  icon,
  className,
}: {
  icon: string;
  className?: string;
}) {
  const Icon = icons[icon];
  if (!Icon) return null;
  return <Icon className={className} aria-hidden="true" />;
}
