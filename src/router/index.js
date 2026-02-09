import { createWebHistory, createRouter } from "vue-router";

import AuthLayout from "../layouts/AuthLayout.vue";
import StoreLayout from "../layouts/StoreLayout.vue";

import Home from "../views/Home.vue";
import Login from "../components/auth/Login.vue";
import Products from "../views/Products.vue";

const routes = [
  {
    path: "/",
    component: StoreLayout,
    children: [
      {
        path: "",
        name: "home",
        component: Home,
      },
      {
        path: "products",
        name: "products",
        component: Products,
      },
    ],
  },
  {
    path: "/auth",
    component: AuthLayout,
    children: [
      {
        path: "login",
        name: "login",
        component: Login,
      },
    ],
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
