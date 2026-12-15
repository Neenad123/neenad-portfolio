import SectionHead from "@/components/SectionHead";
import SocialDirectory from "@/components/SocialDirectory";
import { socialBrands, socialGroups, socialTotals } from "@/data/social";

export default function Social() {
  return (
    <section className="sec paper" id="social" aria-label="Social media portfolio">
      <div className="wrap">
        <SectionHead
          num="05"
          label="Social media portfolio"
          title={
            <>
              Eleven brands. One <em>content-to-demand</em> habit.
            </>
          }
          lede="Instagram profiles I have managed, consulted on or run paid social for. Every link opens the real profile in a new tab; follower counts are a snapshot captured in December 2026."
        />

        <SocialDirectory
          brands={socialBrands}
          groups={socialGroups}
          totals={{
            brands: socialTotals.brands,
            followersLabel: socialTotals.followersLabel,
            captured: socialTotals.captured,
          }}
        />

        <p className="social-foot">
          Scope describes the services offered to each brand; account ownership stays with the
          brand. Follower and post counts were read from the public profiles in{" "}
          {socialTotals.captured} and will move — the profile links are the source of truth. Meta
          Ads results for Marshalls Wallcoverings, Bharat Furnitures, Knilot and Mount Litera Zee
          School (Besa) appear in the case files, alongside Bajaj PEB and RCP Infratech × VIP.
        </p>
      </div>
    </section>
  );
}
