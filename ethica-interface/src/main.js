import { createApp } from "vue";
import axios from "axios";
import App from "./App.vue";
import { router } from "./router.js";
import "./styles.css";

axios.defaults.baseURL = import.meta.env.VITE_SITE_API_URL;

createApp(App).use(router).mount("#app");
