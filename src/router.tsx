import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    // The homepage is one long scroll timeline: restoring/resetting its scroll during hydration yanked early scrollers back to the flames.
    scrollRestoration: ({ location }) => location.pathname !== "/",
    defaultPreloadStaleTime: 0,
  });

  return router;
};
