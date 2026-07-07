import { describe, expect, it } from "vitest";
import {
  getPlannerHandoffNotice,
  getPlannerHandoffStatusLabel,
  hasPlannerHandoffPrompt,
} from "@/lib/planner-handoff";

describe("planner handoff", () => {
  it("detects route or destination prompts passed into the planner", () => {
    expect(hasPlannerHandoffPrompt("  Voglio Cracovia  ")).toBe(true);
    expect(hasPlannerHandoffPrompt("   ")).toBe(false);
  });

  it("keeps the handoff notice short and editable", () => {
    const notice = getPlannerHandoffNotice("Voli Milano - Krakow");

    expect(notice).toContain("rotta o destinazione scelta");
    expect(notice).toContain("puoi modificarlo");
    expect(notice).toContain("prima di generare");
  });

  it("does not show a handoff notice without imported context", () => {
    expect(getPlannerHandoffNotice("")).toBe("");
  });

  it("labels the handoff status for assistive tech", () => {
    expect(getPlannerHandoffStatusLabel()).toBe(
      "Contesto del viaggio importato nel pianificatore"
    );
  });
});
