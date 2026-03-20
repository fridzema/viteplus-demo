import "./assets/main.css";

import { createApp } from "vue";
import { createPinia } from "pinia";
import { MotionPlugin } from "@vueuse/motion";
import App from "./App.vue";
import router from "./router";
import { vHighlight } from "./directives/highlight";
import { vTooltip } from "./directives/tooltip";
import { vIntersect } from "./directives/intersect";

const app = createApp(App);

app.use(createPinia());
app.use(router);
app.use(MotionPlugin);

app.directive("highlight", vHighlight);
app.directive("tooltip", vTooltip);
app.directive("intersect", vIntersect);

app.mount("#app");
