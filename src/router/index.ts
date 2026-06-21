import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router";
import { useIamStore } from "../iam/application/iam.store";

const routes: RouteRecordRaw[] = [
  {
    path: "/dashboard",
    name: "dashboard",
    component: () => import("../devices/presentation/views/DashboardView.vue"),
    meta: { title: "Dashboard", requiresAuth: true }
  },
  {
    path: "/billing",
    name: "billing",
    component: () => import("../billing/presentation/views/BillingView.vue"),
    meta: { title: "Billing & Subscriptions", requiresAuth: true }
  },
  {
    path: "/notifications",
    name: "notifications",
    component: () => import("../notifications/presentation/views/NotificationsView.vue"),
    meta: { title: "Notifications & Alerts", requiresAuth: true }
  },
  {
    path: "/iam/sign-in",
    name: "sign-in",
    component: () => import("../iam/presentation/views/SignInView.vue"),
    meta: { title: "Sign-In", requiresAuth: false }
  },
  {
    path: "/iam/sign-up",
    name: "sign-up",
    component: () => import("../iam/presentation/views/SignUpView.vue"),
    meta: { title: "Sign-Up", requiresAuth: false }
  },
  {
    path: "/",
    redirect: "/dashboard"
  },
  {
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: () => import("../shared/presentation/views/NotFoundView.vue"),
    meta: { title: "Page Not Found" }
  }
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});

router.beforeEach((to, _from, next) => {
  const iamStore = useIamStore();
  
  if (!iamStore.isSignedIn && localStorage.getItem("token")) {
    iamStore.initializeSession();
  }

  const baseTitle = "ElectroCorp";
  document.title = to.meta.title ? `${baseTitle} - ${to.meta.title}` : baseTitle;

  const requiresAuth = to.matched.some(record => record.meta.requiresAuth);

  if (requiresAuth && !iamStore.isSignedIn) {
    next({ name: "sign-in" });
  } else if ((to.name === "sign-in" || to.name === "sign-up") && iamStore.isSignedIn) {
    next({ name: "dashboard" });
  } else {
    next();
  }
});

export default router;
