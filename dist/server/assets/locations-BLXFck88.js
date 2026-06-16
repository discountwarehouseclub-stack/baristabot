import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { S as SiteHeader, P as PageHero, a as SiteFooter } from "./SiteFooter-9z19nZsM.js";
import { l as loc1 } from "./location-1-Ceh2OHB9.js";
import { l as loc2 } from "./location-2-CQKdnxy9.js";
import { l as loc3 } from "./location-3-B0xx0nte.js";
import { l as loc4 } from "./location-4-nj2cd9XS.js";
import { MapPin } from "lucide-react";
import "react";
const sites = [{
  img: loc1,
  name: "Glasgow Central Station",
  area: "Concourse Level",
  status: "Open 24/7"
}, {
  img: loc2,
  name: "Edinburgh Airport",
  area: "Departures Hall",
  status: "Open 24/7"
}, {
  img: loc3,
  name: "Coatbridge HQ",
  area: "9/11 Palacecraig St",
  status: "Mon–Fri 9–5"
}, {
  img: loc4,
  name: "Buchanan Galleries",
  area: "Ground Floor",
  status: "Mall Hours"
}, {
  img: loc1,
  name: "Monklands Hospital",
  area: "Main Lobby",
  status: "Open 24/7"
}, {
  img: loc2,
  name: "Glasgow Fort",
  area: "Food Court",
  status: "Mall Hours"
}];
function LocationsPage() {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background overflow-x-hidden", children: [
    /* @__PURE__ */ jsx(SiteHeader, {}),
    /* @__PURE__ */ jsx(PageHero, { eyebrow: "Find Us", title: "Our Locations" }),
    /* @__PURE__ */ jsx("section", { className: "py-20 px-6", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-5xl text-center", children: [
      /* @__PURE__ */ jsx("p", { className: "text-teal font-semibold tracking-wider uppercase text-sm", children: "Licensed BaristaBot Network" }),
      /* @__PURE__ */ jsxs("h2", { className: "mt-3 text-3xl md:text-4xl", children: [
        "Tailored Branding, ",
        /* @__PURE__ */ jsx("span", { className: "text-teal", children: "Reliable Quality" })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "mt-6 text-muted-foreground text-lg leading-relaxed", children: "BaristaBot kiosks operate across the UK at airports, shopping centres, hospitals, transport hubs and offices. Every site is powered by the same core robotic technology, ensuring the same delicious cup wherever you find us." }),
      /* @__PURE__ */ jsx(Link, { to: "/collaboration", className: "inline-block mt-8 bg-teal text-[color:var(--teal-900)] font-semibold px-8 py-3 rounded-full hover:scale-105 transition", children: "Open a BaristaBot in Your Venue" })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "bg-secondary py-20 px-6", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl", children: [
      /* @__PURE__ */ jsx("h2", { className: "text-3xl md:text-4xl text-center", children: "BaristaBot UK" }),
      /* @__PURE__ */ jsx("p", { className: "mt-3 text-center text-muted-foreground", children: "High-quality drinks crafted by AI baristas. Visit your nearest kiosk anytime." }),
      /* @__PURE__ */ jsx("div", { className: "mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6", children: sites.map((s, i) => /* @__PURE__ */ jsxs("div", { className: "bg-background rounded-2xl overflow-hidden shadow-card group", children: [
        /* @__PURE__ */ jsx("div", { className: "aspect-[4/3] overflow-hidden", children: /* @__PURE__ */ jsx("img", { src: s.img, alt: s.name, width: 1024, height: 768, loading: "lazy", className: "w-full h-full object-cover group-hover:scale-110 transition duration-500" }) }),
        /* @__PURE__ */ jsx("div", { className: "p-6", children: /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsx(MapPin, { className: "w-5 h-5 text-[color:var(--teal-500)] mt-1 shrink-0" }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h3", { className: "font-display font-bold text-lg", children: s.name }),
            /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: s.area }),
            /* @__PURE__ */ jsx("p", { className: "mt-2 text-xs uppercase tracking-wider text-[color:var(--teal-600)] font-semibold", children: s.status })
          ] })
        ] }) })
      ] }, i)) }),
      /* @__PURE__ */ jsxs("p", { className: "mt-12 text-center text-muted-foreground", children: [
        "Where should BaristaBot pop up next? ",
        /* @__PURE__ */ jsx(Link, { to: "/contact", className: "text-[color:var(--teal-600)] font-semibold hover:underline", children: "Suggest a location" }),
        "."
      ] })
    ] }) }),
    /* @__PURE__ */ jsx(SiteFooter, {})
  ] });
}
export {
  LocationsPage as component
};
