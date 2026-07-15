import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import RollFeed from "~/components/RollFeed.vue";
import type { FeedEntry } from "~/composables/useDiceRoom";

const IconStub = {
  props: ["name"],
  template: `<i class="icon-stub" :data-icon="name" />`,
};

function render(entries: FeedEntry[], selfId = "self-peer") {
  return mount(RollFeed, {
    props: { entries, selfId },
    global: { components: { Icon: IconStub } },
  });
}

function rollEntry(overrides: Partial<Extract<FeedEntry, { kind: "roll" }>> = {}): FeedEntry {
  return {
    kind: "roll",
    id: "roll-1",
    peerId: "peer-1",
    nick: "Bram",
    die: "d20",
    results: [17],
    total: 17,
    at: Date.now(),
    ...overrides,
  };
}

describe("RollFeed", () => {
  it("shows a roll with the matching die icon and value", () => {
    const wrapper = render([rollEntry()]);

    const icon = wrapper.get(".roll-icon");
    expect(icon.attributes("data-icon")).toBe("game-icons:dice-twenty-faces-twenty");
    expect(wrapper.get(".roll-name").text()).toContain("Bram");
    expect(wrapper.get(".roll-total").text()).toBe("17");
    expect(wrapper.get(".roll-detail").text()).toContain("d20");
  });

  it("spells out multi-die casts with their breakdown", () => {
    const wrapper = render([rollEntry({ die: "d6", results: [4, 2, 6], total: 12 })]);

    expect(wrapper.get(".roll-icon").attributes("data-icon")).toBe("game-icons:dice-six-faces-six");
    expect(wrapper.get(".roll-detail").text()).toContain("3d6");
    expect(wrapper.get(".roll-detail").text()).toContain("4 + 2 + 6");
    expect(wrapper.get(".roll-total").text()).toBe("12");
  });

  it("marks rolls made by the local player", () => {
    const own = render([rollEntry({ peerId: "self-peer" })]);
    const foreign = render([rollEntry({ peerId: "peer-1" })]);

    expect(own.get(".roll-name").text()).toContain("(you)");
    expect(foreign.get(".roll-name").text()).not.toContain("(you)");
  });

  it("renders presence entries as quiet notices", () => {
    const wrapper = render([
      { kind: "join", id: "p-1", nick: "Bram", at: Date.now() },
      { kind: "leave", id: "p-2", nick: "Vex", at: Date.now() },
    ]);

    const text = wrapper.text();
    expect(text).toContain("Bram joined the table");
    expect(text).toContain("Vex left the table");
  });

  it("shows the empty chronicle before any roll", () => {
    const wrapper = render([]);

    expect(wrapper.get(".empty-icon").attributes("data-icon")).toBe("game-icons:rolling-dices");
    expect(wrapper.text()).toContain("No fates have been cast");
  });
});
