import { createRouter, createWebHistory } from "vue-router";
import store from "./store";

const CoachesList = () => import("./pages/coaches/CoachesList.vue");
const ContactCoach = () => import("./pages/requests/ContactCoach.vue");
const CoachRegistration = () => import("./pages/coaches/CoachRegistration.vue");
const RequestsReceived = () => import("./pages/requests/RequestsReceived.vue");
const NotFound = () => import("./pages/NotFound.vue");
const UserAuth = () => import("./pages/auth/UserAuth.vue");
const CoachDetail = () => import("./pages/coaches/CoachDetail.vue");

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", redirect: "/coaches" },
    { path: "/coaches", component: CoachesList },
    {
      path: "/coaches/:id",
      component: CoachDetail,
      children: [{ path: "contact", component: ContactCoach }],
    },
    {
      path: "/register",
      component: CoachRegistration,
      meta: { requiresAuth: true },
    },
    {
      path: "/requests",
      component: RequestsReceived,
      meta: { requiresAuth: true },
    },
    { path: "/auth", component: UserAuth, meta: { requiresUnauth: true } },
    { path: "/:notFound(.*)", component: NotFound },
  ],
});

router.beforeEach(function (to, from, next) {
  if (to.meta.requiresAuth && !store.getters.isAuthenticated) {
    return next("/auth");
  }
  if (to.meta.requiresUnauth && store.getters.isAuthenticated)
    return next("/coaches");
  return next();
});
export default router;
