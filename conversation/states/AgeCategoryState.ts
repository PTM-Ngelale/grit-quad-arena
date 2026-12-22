import { waiverUrl } from "@/lib/waiver";
import {
  STATES,
  type ConversationResult,
  type ConversationState,
} from "@/conversation/types";

export class AgeCategoryState implements ConversationState {
  readonly name = STATES.SELECT_AGE_CATEGORY;

  async handleMessage(input: {
    message: string;
    session: Record<string, unknown>;
  }): Promise<ConversationResult> {
    const text = input.message.toLowerCase().trim();
    const ageCategory = ["1", "adult"].includes(text)
      ? "adult"
      : ["2", "minor"].includes(text)
        ? "minor"
        : null;

    if (ageCategory) {
      const minorLine =
        ageCategory === "minor"
          ? " A parent or guardian signs for anyone under 18."
          : "";
      return {
        nextState: STATES.SHUTTLE,
        sessionData: { ...input.session, ageCategory },
        reply:
          `Noted. Every rider must sign the GRIT waiver before riding, one form per person.${minorLine} Sign here before you arrive or at the arena:\n${waiverUrl()}\n\n` +
          "Do you need shuttle pickup?\n\n1️⃣ Yes\n2️⃣ No",
        buttons: [
          { label: "Yes", value: "1" },
          { label: "No", value: "2" },
        ],
      };
    }

    return {
      nextState: STATES.SELECT_AGE_CATEGORY,
      sessionData: input.session,
      reply: "Please choose Adult or Minor.\n\n1️⃣ Adult\n2️⃣ Minor",
      buttons: [
        { label: "Adult", value: "1" },
        { label: "Minor", value: "2" },
      ],
    };
  }
}
