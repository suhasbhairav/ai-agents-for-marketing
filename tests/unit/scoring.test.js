import { describe, expect, it } from "vitest";
import { scoreOpportunity } from "@/lib/analytics/scoring";
import { calculateFunnel } from "@/lib/analytics/funnel";
import { sanitizeCampaignHtml, isSafeUrl } from "@/lib/security/html";

describe("marketing analytics safeguards", () => {
  it("scores opportunity priority from transparent components", () => {
    expect(scoreOpportunity({ reach: 80, impact: 90, confidence: 85, urgency: 70, effort: 40 })).toBeGreaterThan(75);
  });

  it("calculates lifecycle funnel counts", () => {
    const funnel = calculateFunnel([{ lifecycle: "lead" }, { lifecycle: "mql" }, { lifecycle: "mql" }]);
    expect(funnel.find((item) => item.stage === "mql").value).toBe(2);
  });

  it("sanitises campaign html and blocks javascript urls", () => {
    expect(sanitizeCampaignHtml("<p>Hello</p><script>alert(1)</script>")).not.toContain("script");
    expect(isSafeUrl("javascript:alert(1)")).toBe(false);
  });
});
