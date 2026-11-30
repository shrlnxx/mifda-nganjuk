import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";

// Prevent FontAwesome from dynamically injecting CSS into the DOM,
// since we import the stylesheet directly in globals.css for instant critical rendering.
config.autoAddCss = false;

export default config;

