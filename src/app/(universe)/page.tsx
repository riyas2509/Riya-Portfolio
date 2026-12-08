import { LittleHero } from "@/components/little-universe";
import { ProjectExplorer } from "@/components/portfolio";
import { ContactInvite } from "@/components/destination";

export default function Home() {
  return (
    <>
      <LittleHero compact />
      <ProjectExplorer preview />
      <ContactInvite />
    </>
  );
}
