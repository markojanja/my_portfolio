import { SKILLS } from "@/lib/skills";
import { SkillIcon } from "@/components/icons/skill-icon";

export default function Home() {
  return (
    <div className="page-container py-16">
      <h1 className="text-display">I build web apps from the database up.</h1>
      <div className="mt-8 rounded-3xl bg-panel p-6 font-mono text-panel-foreground shadow-panel">
        <span className="text-syntax-key">"name"</span>:{" "}
        <span className="text-syntax-string">"Marko"</span>
        <SkillIcon icon={SKILLS.react.icon} className="size-6 text-primary" />
      </div>
    </div>
  );
}
