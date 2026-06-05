// src/router/router.js
import loginView from "@/views/loginView";
import homeView from "@/views/homeView";
import { isAuthenticated } from "@/utils";

const routes = {
  "/": loginView,
  "/home": homeView,
};

export const navigateTo = (path) => {
  history.pushState({}, "", path);
  router();
};

export const router = () => {
  const app = document.querySelector("#app");
  if (!app) return;

  let path = window.location.pathname;

  // Manejo estricto de redirección según autenticación
  if (path === "/home" && !isAuthenticated()) {
    path = "/";
    history.replaceState({}, "", "/");
  }
  if (path === "/" && isAuthenticated()) {
    path = "/home";
  }

  // Si la ruta no existe en el mapa, renderiza el login por defecto
  const view = routes[path] || loginView;

  app.innerHTML = view();
};

window.addEventListener("popstate", router);