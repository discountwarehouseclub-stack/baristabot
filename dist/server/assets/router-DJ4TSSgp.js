import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext, useRouter, Link, Outlet, HeadContent, Scripts, createFileRoute, lazyRouteComponent, createRouter } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect } from "react";
const appCss = "/assets/styles-Dq78pgxQ.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
const logo = "/assets/logo-ltYk4MKs.png";
function NotFoundComponent() {
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist or has been moved." }),
    /* @__PURE__ */ jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Go home"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong on our end. You can try refreshing or head back home." }),
    /* @__PURE__ */ jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => {
            router.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const Route$7 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "BaristaBot — AI Robotic Coffee Kiosk" },
      { name: "description", content: "BaristaBot is a web application that replicates the functionality and design of the Kopy Robot Cafe website." },
      { name: "author", content: "BaristaBot" },
      { property: "og:title", content: "BaristaBot — AI Robotic Coffee Kiosk" },
      { property: "og:description", content: "BaristaBot is a web application that replicates the functionality and design of the Kopy Robot Cafe website." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@BaristaBot" },
      { name: "twitter:title", content: "BaristaBot — AI Robotic Coffee Kiosk" },
      { name: "twitter:description", content: "BaristaBot is a web application that replicates the functionality and design of the Kopy Robot Cafe website." }
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss
      },
      {
        rel: "icon",
        type: "image/jpeg",
        href: logo
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$7.useRouteContext();
  return /* @__PURE__ */ jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsx(Outlet, {}) });
}
const $$splitComponentImporter$6 = () => import("./products-4UhpvaNF.js");
const Route$6 = createFileRoute("/products")({
  head: () => ({
    meta: [{
      title: "Products — BaristaBot AI Robotic Coffee Kiosk"
    }, {
      name: "description",
      content: "Explore the BaristaBot AI robotic coffee kiosk — specifications, safety, ingredients and a menu of 50+ hot and iced drinks."
    }, {
      property: "og:title",
      content: "BaristaBot Products"
    }, {
      property: "og:description",
      content: "The smart robotic coffee kiosk — fully automatic, fully transparent, fully customisable."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./locations-BLXFck88.js");
const Route$5 = createFileRoute("/locations")({
  head: () => ({
    meta: [{
      title: "Our Locations — BaristaBot"
    }, {
      name: "description",
      content: "Find a BaristaBot AI coffee kiosk near you across the UK — airports, malls, hospitals, offices and more."
    }, {
      property: "og:title",
      content: "BaristaBot Locations"
    }, {
      property: "og:description",
      content: "Smart coffee, brewed by a robot, available 24/7 at venues across the UK."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./contact-Bhtl_jeA.js");
const Route$4 = createFileRoute("/contact")({
  head: () => ({
    meta: [{
      title: "Contact Us — BaristaBot"
    }, {
      name: "description",
      content: "Get in touch with BaristaBot — the AI robotic coffee kiosk. Send us a message and we'll reply as soon as possible."
    }, {
      property: "og:title",
      content: "Contact Us — BaristaBot"
    }, {
      property: "og:description",
      content: "Reach the BaristaBot team for partnerships and enquiries."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./company-news-BwxwmgTt.js");
const Route$3 = createFileRoute("/company-news")({
  head: () => ({
    meta: [{
      title: "Company News — BaristaBot"
    }, {
      name: "description",
      content: "The latest stories, launches and partnerships from BaristaBot — the UK's AI robotic coffee kiosk."
    }, {
      property: "og:title",
      content: "BaristaBot Company News"
    }, {
      property: "og:description",
      content: "Catch up on the latest from BaristaBot."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./collaboration-CkrWfJqv.js");
const Route$2 = createFileRoute("/collaboration")({
  head: () => ({
    meta: [{
      title: "Collaboration — Partner With BaristaBot"
    }, {
      name: "description",
      content: "Bring BaristaBot to your venue. Licensing and partnership opportunities for operators across the UK."
    }, {
      property: "og:title",
      content: "Partner With BaristaBot"
    }, {
      property: "og:description",
      content: "Maximise profits with your own robotic coffee kiosk."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./about-us-BqaLXF7j.js");
const Route$1 = createFileRoute("/about-us")({
  head: () => ({
    meta: [{
      title: "About Us — BaristaBot"
    }, {
      name: "description",
      content: "Get to know BaristaBot — the UK's AI-powered robotic coffee kiosk delivering barista-quality coffee around the clock."
    }, {
      property: "og:title",
      content: "About BaristaBot"
    }, {
      property: "og:description",
      content: "Coffee meets cutting-edge robotics. Discover the story behind BaristaBot."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./index-DIfpeVBe.js");
const Route = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "BaristaBot — AI Robotic Coffee Kiosk"
    }, {
      name: "description",
      content: "UK pioneering AI robotic coffee kiosk. Freshly brewed, perfectly crafted by a smart robot barista. 50+ flavours, 24/7."
    }, {
      property: "og:title",
      content: "BaristaBot — AI Robotic Coffee Kiosk"
    }, {
      property: "og:description",
      content: "AI barista, 50+ flavours, brewed in 50 seconds. Open 24/7."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const ProductsRoute = Route$6.update({
  id: "/products",
  path: "/products",
  getParentRoute: () => Route$7
});
const LocationsRoute = Route$5.update({
  id: "/locations",
  path: "/locations",
  getParentRoute: () => Route$7
});
const ContactRoute = Route$4.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => Route$7
});
const CompanyNewsRoute = Route$3.update({
  id: "/company-news",
  path: "/company-news",
  getParentRoute: () => Route$7
});
const CollaborationRoute = Route$2.update({
  id: "/collaboration",
  path: "/collaboration",
  getParentRoute: () => Route$7
});
const AboutUsRoute = Route$1.update({
  id: "/about-us",
  path: "/about-us",
  getParentRoute: () => Route$7
});
const IndexRoute = Route.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$7
});
const rootRouteChildren = {
  IndexRoute,
  AboutUsRoute,
  CollaborationRoute,
  CompanyNewsRoute,
  ContactRoute,
  LocationsRoute,
  ProductsRoute
};
const routeTree = Route$7._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router;
};
export {
  getRouter
};
