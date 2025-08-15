import type { Meta, StoryObj } from "@storybook/react-vite";

import "bootstrap/dist/css/bootstrap.min.css";

import EmailPreview from "./EmailPreview";
import { data } from "./data";

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
	title: "EmailPreview",
	component: EmailPreview,
	parameters: {
		// Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
		layout: "centered",
	},
	// This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
	tags: ["autodocs"],
	args: {
		title1: "Email Preview Panel",
		title2: "These are previews only. No email will be sent from this screen.",
		pageHeading:
			"Understanding the ROI of Implementing Commercial Software for POM",
		data: data,
	},
} satisfies Meta<typeof EmailPreview>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const EmailPreview1: Story = {
	args: {},
};
