import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { S as SiteHeader, P as PageHero, a as SiteFooter } from "./SiteFooter-9z19nZsM.js";
import { r as robotKiosk } from "./robot-kiosk-Gyuxj4uv.js";
import { l as loc1 } from "./location-1-Ceh2OHB9.js";
import { l as loc2 } from "./location-2-CQKdnxy9.js";
import { l as loc3 } from "./location-3-B0xx0nte.js";
import { l as loc4 } from "./location-4-nj2cd9XS.js";
import { Calendar, ArrowRight } from "lucide-react";
import "react";
const featured = {
  img: robotKiosk,
  title: "BaristaBot Launches Across the UK With Next-Gen Robotic Coffee",
  date: "01 March 2026",
  excerpt: "We've officially opened the doors on a new chapter for speciality coffee — AI-powered baristas serving freshly ground cups in under 90 seconds at venues across the country."
};
const posts = [{
  img: loc2,
  title: "BaristaBot Takes the Stage at Edinburgh Airport",
  date: "12 February 2026",
  excerpt: "Travellers can now grab a robot-brewed flat white at the Departures Hall around the clock."
}, {
  img: loc3,
  title: "Monklands Hospital Welcomes a 24/7 BaristaBot Kiosk",
  date: "24 January 2026",
  excerpt: "Night-shift staff and visitors finally have a reliable coffee option, any hour of the day."
}, {
  img: loc4,
  title: "Inside the Tech: How Our Robot Pulls a Perfect Shot",
  date: "08 January 2026",
  excerpt: "A look behind the transparent window at the precision machinery delivering speciality coffee at scale."
}, {
  img: loc1,
  title: "BaristaBot Signs UK Licensing Framework",
  date: "15 December 2025",
  excerpt: "A new programme makes it simpler for operators to bring a robotic kiosk to their venue."
}];
function NewsPage() {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background overflow-x-hidden", children: [
    /* @__PURE__ */ jsx(SiteHeader, {}),
    /* @__PURE__ */ jsx(PageHero, { eyebrow: "Newsroom", title: "Company News" }),
    /* @__PURE__ */ jsx("section", { className: "py-20 px-6", children: /* @__PURE__ */ jsx("div", { className: "mx-auto max-w-7xl", children: /* @__PURE__ */ jsxs("article", { className: "grid lg:grid-cols-2 gap-10 items-center bg-card rounded-3xl overflow-hidden shadow-card", children: [
      /* @__PURE__ */ jsx("img", { src: featured.img, alt: featured.title, className: "w-full h-full object-cover aspect-[4/3]" }),
      /* @__PURE__ */ jsxs("div", { className: "p-10", children: [
        /* @__PURE__ */ jsx("span", { className: "inline-block px-3 py-1 rounded-full bg-teal/15 text-[color:var(--teal-700)] text-xs font-semibold uppercase tracking-wider", children: "Latest News" }),
        /* @__PURE__ */ jsx("h2", { className: "mt-4 text-3xl md:text-4xl", children: featured.title }),
        /* @__PURE__ */ jsxs("div", { className: "mt-4 flex items-center gap-2 text-muted-foreground text-sm", children: [
          /* @__PURE__ */ jsx(Calendar, { className: "w-4 h-4" }),
          /* @__PURE__ */ jsx("span", { children: featured.date })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-4 text-muted-foreground text-lg leading-relaxed", children: featured.excerpt }),
        /* @__PURE__ */ jsxs("button", { className: "mt-6 inline-flex items-center gap-2 text-[color:var(--teal-600)] font-semibold hover:gap-3 transition-all", children: [
          "Read more ",
          /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })
        ] })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsx("section", { className: "bg-secondary py-20 px-6", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl", children: [
      /* @__PURE__ */ jsx("h2", { className: "text-3xl md:text-4xl", children: "More Stories" }),
      /* @__PURE__ */ jsx("div", { className: "mt-10 grid md:grid-cols-2 gap-8", children: posts.map((p) => /* @__PURE__ */ jsxs("article", { className: "bg-background rounded-2xl overflow-hidden shadow-card group cursor-pointer", children: [
        /* @__PURE__ */ jsx("div", { className: "aspect-[16/9] overflow-hidden", children: /* @__PURE__ */ jsx("img", { src: p.img, alt: p.title, loading: "lazy", className: "w-full h-full object-cover group-hover:scale-105 transition duration-500" }) }),
        /* @__PURE__ */ jsxs("div", { className: "p-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-muted-foreground text-xs", children: [
            /* @__PURE__ */ jsx(Calendar, { className: "w-3.5 h-3.5" }),
            /* @__PURE__ */ jsx("span", { children: p.date })
          ] }),
          /* @__PURE__ */ jsx("h3", { className: "mt-2 text-xl font-display font-bold group-hover:text-[color:var(--teal-600)] transition", children: p.title }),
          /* @__PURE__ */ jsx("p", { className: "mt-2 text-muted-foreground text-sm", children: p.excerpt })
        ] })
      ] }, p.title)) }),
      /* @__PURE__ */ jsx("div", { className: "mt-14 text-center", children: /* @__PURE__ */ jsx(Link, { to: "/contact", className: "inline-block bg-teal text-[color:var(--teal-900)] font-semibold px-8 py-3 rounded-full hover:scale-105 transition", children: "Press & Media Enquiries" }) })
    ] }) }),
    /* @__PURE__ */ jsx(SiteFooter, {})
  ] });
}
export {
  NewsPage as component
};
