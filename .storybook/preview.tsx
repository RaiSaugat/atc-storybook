import React, { useEffect } from "react";
import type { Preview } from "@storybook/react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./preview.css";

export const decorators: Preview["decorators"] = [(Story) => <Story />];
