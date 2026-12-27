// synthetic-journey-edit:a1b2970b-d4ff-462b-bc2b-648e60da03e2
import { Hero } from "@/components/Hero";
import { CapabilityOrbit } from "@/components/CapabilityOrbit";
import { BrewDemo } from "@/components/BrewDemo";
import { TrustLayer } from "@/components/TrustLayer";
import { Plans } from "@/components/Plans";
import { ActionBand } from "@/components/ActionBand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CapabilityOrbit />
      <BrewDemo />
      <TrustLayer />
      <Plans />
      <ActionBand />
    </>
  );
}
