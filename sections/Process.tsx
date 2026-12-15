import SectionHead from "@/components/SectionHead";
import ProcessSteps from "@/components/ProcessSteps";
import { processSteps } from "@/data/services";

export default function Process() {
  return (
    <section className="sec paper" id="process" aria-label="Work process">
      <div className="wrap">
        <SectionHead
          num="08"
          label="How I work"
          title={
            <>
              From brief to <em>scale</em>, in five moves.
            </>
          }
          lede="The same loop on every account: understand the business, find the constraint, build the structure, read the data, then put more money behind what works."
        />

        <ProcessSteps steps={processSteps} />
      </div>
    </section>
  );
}
