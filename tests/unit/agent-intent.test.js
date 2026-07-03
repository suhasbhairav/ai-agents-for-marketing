import { describe, expect, it } from "vitest";
import { inferAgentIntent } from "@/services/agent-service";

describe("agent intent routing", () => {
  it("does not route ordinary explanation questions to opportunity analysis", () => {
    expect(inferAgentIntent("Can you explain what have you done?")).toBe("explain");
    expect(inferAgentIntent("hello")).toBe("explain");
  });

  it("routes real marketing tasks to specialist agent intents", () => {
    expect(inferAgentIntent("Find my highest-impact marketing opportunity.")).toBe("opportunity");
    expect(inferAgentIntent("Generate an email campaign from the top opportunity.")).toBe("campaign");
    expect(inferAgentIntent("Create a customer-reactivation audience.")).toBe("audience");
  });
});
