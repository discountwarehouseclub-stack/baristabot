import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { S as SiteHeader, P as PageHero, a as SiteFooter } from "./SiteFooter-9z19nZsM.js";
import { r as robotKiosk } from "./robot-kiosk-Gyuxj4uv.js";
import { l as loc1 } from "./location-1-Ceh2OHB9.js";
import { CheckCircle2 } from "lucide-react";
import "react";
const certifications = ["Food Hygiene Compliant", "NSF Certified Components", "FDA-Grade Materials", "Food-Safe 304 Stainless Steel"];
function AboutPage() {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background overflow-x-hidden", children: [
    /* @__PURE__ */ jsx(SiteHeader, {}),
    /* @__PURE__ */ jsx(PageHero, { eyebrow: "About Us", title: "Get to Know BaristaBot" }),
    /* @__PURE__ */ jsx("section", { className: "py-24 px-6", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 items-center", children: [
      /* @__PURE__ */ jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsx("div", { className: "absolute -inset-6 bg-teal/20 rounded-3xl blur-3xl" }),
        /* @__PURE__ */ jsx("img", { src: robotKiosk, alt: "BaristaBot AI coffee robot kiosk", width: 1024, height: 1024, className: "relative rounded-3xl shadow-card" })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "text-teal font-semibold tracking-wider uppercase text-sm", children: "Our Story" }),
        /* @__PURE__ */ jsxs("h2", { className: "mt-3 text-4xl md:text-5xl", children: [
          "Coffee Meets ",
          /* @__PURE__ */ jsx("span", { className: "text-teal", children: "Cutting-Edge Tech" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-6 space-y-4 text-muted-foreground text-lg leading-relaxed", children: [
          /* @__PURE__ */ jsx("p", { children: "BaristaBot is where craft coffee meets next-generation robotics. We started with a simple idea: every cup should taste exactly as it was intended — no off days, no shortcuts, no compromises." }),
          /* @__PURE__ */ jsx("p", { children: "Our AI-powered robotic barista handles the entire brew cycle behind a fully transparent window, so guests can watch every step from grind to pour. With more than 50 hot and iced drinks on the menu and a footprint smaller than a parking space, BaristaBot brings premium coffee anywhere people need it — 24 hours a day." }),
          /* @__PURE__ */ jsx("p", { children: "From shopping centres and transport hubs to hospitals and offices, we partner with operators across the UK to deliver consistent, hygienic, and affordable speciality coffee at scale." })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "bg-secondary py-20 px-6", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl", children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsx("h2", { className: "text-3xl md:text-4xl", children: "Built to a Higher Standard" }),
        /* @__PURE__ */ jsx("p", { className: "mt-3 text-muted-foreground", children: "Certified, tested, and trusted by partners worldwide." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6", children: certifications.map((c) => /* @__PURE__ */ jsxs("div", { className: "bg-background rounded-2xl p-6 shadow-card text-center", children: [
        /* @__PURE__ */ jsx(CheckCircle2, { className: "w-10 h-10 text-[color:var(--teal-500)] mx-auto" }),
        /* @__PURE__ */ jsx("p", { className: "mt-4 font-semibold", children: c })
      ] }, c)) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "bg-hero py-24 px-6 text-white", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl grid lg:grid-cols-2 gap-12 items-center", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h2", { className: "text-4xl md:text-5xl", children: "Our Mission" }),
        /* @__PURE__ */ jsx("p", { className: "mt-6 text-white/90 text-lg leading-relaxed", children: "To make excellent coffee accessible everywhere — from late-night shifts to early commutes — without ever compromising on quality, hygiene, or experience." }),
        /* @__PURE__ */ jsx("p", { className: "mt-4 text-white/85 text-lg leading-relaxed", children: "We're growing the BaristaBot network through carefully selected licensing partners who share our standards. Together, we're building the future of automated speciality coffee in the UK and beyond." }),
        /* @__PURE__ */ jsx(Link, { to: "/collaboration", className: "inline-block mt-8 bg-white text-[color:var(--teal-700)] font-semibold px-8 py-4 rounded-full hover:scale-105 transition shadow-glow", children: "Become a Partner →" })
      ] }),
      /* @__PURE__ */ jsx("img", { src: loc1, alt: "BaristaBot kiosk in operation", width: 1024, height: 768, className: "rounded-3xl shadow-glow" })
    ] }) }),
    /* @__PURE__ */ jsx(SiteFooter, {})
  ] });
}
export {
  AboutPage as component
};
