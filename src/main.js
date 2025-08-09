import { createApp, defineAsyncComponent } from "vue";
import router from "./route";
import store from "./store";
import App from "./App.vue";
import BaseButton from "./components/ui/BaseButton.vue";
import BaseSpinner from "./components/BaseSpinner/BaseSpinner.vue";

// Lazy load components that are not immediately needed
const BaseCard = defineAsyncComponent(() =>
  import("./components/ui/BaseCard.vue")
);
const BaseBadge = defineAsyncComponent(() =>
  import("./components/ui/BaseBadge.vue")
);
const BaseDialog = defineAsyncComponent(() =>
  import("./components/BaseDialog/BaseDialog.vue")
);
const app = createApp(App);
app.use(store);
app.use(router);

app.component("base-card", BaseCard);
app.component("base-button", BaseButton);
app.component("base-badge", BaseBadge);
app.component("base-spinner", BaseSpinner);
app.component("base-dialog", BaseDialog);

app.mount("#app");
