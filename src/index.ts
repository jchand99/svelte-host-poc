import { mount } from "svelte";
import App from "./App.svelte";
import "./index.css";
import { init } from "@svelte-router/core";

init({ trace: { routerHierarchy: true } });

const app = mount(App, {
  target: document.body,
});

export default app;
