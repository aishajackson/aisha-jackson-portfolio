import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import {
  perspectives,
  type PerspectiveId,
} from "../data/perspectives";

export type EngineerTab = "career" | "builds";

const siteUrl = "https://aishaajackson.com";

type Route = {
  perspective: PerspectiveId;
  engineerTab: EngineerTab;
};

// Section anchors from the previous single-page site.
const legacyAnchors: Record<string, string> = {
  "#projects": "/engineer#builds",
  "#timeline": "/engineer",
  "#community": "/community",
};

const readRoute = (): Route => {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const match = Object.values(perspectives).find((item) => item.path === path);
  return {
    perspective: match?.id ?? "home",
    engineerTab: window.location.hash === "#builds" ? "builds" : "career",
  };
};

const redirectLegacyAnchor = () => {
  const target = legacyAnchors[window.location.hash];
  if (target && window.location.pathname === "/") {
    window.history.replaceState(null, "", target);
  }
};

const updateMetadata = (id: PerspectiveId) => {
  const { documentTitle, intro, path } = perspectives[id];
  document.title = documentTitle;
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute("content", intro);

  let canonical = document.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.append(canonical);
  }
  canonical.href = siteUrl + path;
};

export const usePerspective = () => {
  const [route, setRoute] = useState<Route>(() => {
    redirectLegacyAnchor();
    return readRoute();
  });

  useEffect(() => {
    const syncFromUrl = () => {
      redirectLegacyAnchor();
      setRoute(readRoute());
    };
    // Browsers also fire popstate when only the hash changes.
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, []);

  useLayoutEffect(() => {
    document.documentElement.dataset.perspective = route.perspective;
    updateMetadata(route.perspective);
  }, [route.perspective]);

  const navigate = useCallback((id: PerspectiveId) => {
    const { path } = perspectives[id];
    if (window.location.pathname + window.location.hash !== path) {
      window.history.pushState(null, "", path);
    }
    setRoute(readRoute());
    window.scrollTo(0, 0);
  }, []);

  // Tabs replace the entry so Back returns to the previous perspective.
  const selectEngineerTab = useCallback((tab: EngineerTab) => {
    const { path } = perspectives.engineer;
    window.history.replaceState(
      null,
      "",
      tab === "builds" ? `${path}#builds` : path,
    );
    setRoute(readRoute());
  }, []);

  return { ...route, navigate, selectEngineerTab };
};
