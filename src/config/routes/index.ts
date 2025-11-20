import { createBrowserRouter } from "react-router-dom";

export const router = createBrowserRouter([
  {
    path: "/",
    lazy: async () => {
      const { HomePage } = await import("../../pages/Home");
      return { Component: HomePage };
    },
  },
  {
    path: "/error",
    lazy: async () => {
      const { ErrorPage } = await import("../../pages/Error");
      return { Component: ErrorPage };
    },
  },
  {
    path: "*",
    lazy: async () => {
      const { NotFoundPage } = await import("../../pages/NotFound");
      return { Component: NotFoundPage };
    },
  },
]);
