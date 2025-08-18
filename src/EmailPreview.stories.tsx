import type { Meta, StoryObj } from "@storybook/react-vite";

import { EmailPreview } from "./EmailPreview";
import { data, data2 } from "./data";
// ← step 1: raw import
import storySource from "./EmailPreview.tsx?raw";

const meta: Meta<typeof EmailPreview> = {
  title: "EmailPreview",
  component: EmailPreview,
  parameters: {
    layout: "centered",
    docs: {
      source: {
        // feed the raw text here
        code: storySource,
        language: "tsx",
        type: "code",
        // open the panel by default if you like:
        state: "open",
      },
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof EmailPreview>;

export const EmailPreview1: Story = {
  args: {
    title1: "Email Preview Panel",
    title2:
      "These are previews only. No email will be sent from this screen.",
    pageHeading:
      "Understanding the ROI of Implementing Commercial Software for POM",
    data: data,
  },
};

export const EmailPreview2: Story = {
  args: {
    title1: "Email Preview Panel",
    title2:
      "These are previews only. No email will be sent from this screen.",
    pageHeading:
      "Understanding the ROI of Implementing Commercial Software for POM",
    data: data2,
  },
};