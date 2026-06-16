import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { S as SiteHeader, P as PageHero, a as SiteFooter } from "./SiteFooter-9z19nZsM.js";
import { r as robotKiosk } from "./robot-kiosk-Gyuxj4uv.js";
import { l as loc1 } from "./location-1-Ceh2OHB9.js";
import { l as loc2 } from "./location-2-CQKdnxy9.js";
import { l as loc3 } from "./location-3-B0xx0nte.js";
import { Rocket, BadgeCheck, Clock, TrendingUp, Leaf, Users } from "lucide-react";
import "react";
const benefits = [{
  icon: Rocket,
  t: "Increased Efficiency & Speed",
  d: "Automation handles brewing and serving — wait times drop, throughput climbs during peak hours."
}, {
  icon: BadgeCheck,
  t: "Consistent Quality",
  d: "Robotic precision delivers the same delicious cup every single time, no matter who's in the queue."
}, {
  icon: Clock,
  t: "24/7 Operation",
  d: "Open around the clock with no shifts to staff, no breaks, and no closures."
}, {
  icon: TrendingUp,
  t: "Predictable Returns",
  d: "Transparent unit economics make it easy to forecast payback and scale."
}, {
  icon: Leaf,
  t: "Small Footprint",
  d: "Under 2.5 sqm — fits where traditional cafés can't, from lobbies to platforms."
}, {
  icon: Users,
  t: "Ongoing Support",
  d: "Remote diagnostics, ingredient supply and marketing assets — all included."
}];
const venues = [{
  img: loc1,
  t: "Shopping Centres"
}, {
  img: loc2,
  t: "Airports & Stations"
}, {
  img: loc3,
  t: "Offices & Co-Working"
}];
const steps = [{
  n: "01",
  t: "Get in Touch",
  d: "Tell us about your venue and goals via the contact form."
}, {
  n: "02",
  t: "Site & Plan",
  d: "We assess footfall, layout and power, then build a tailored proposal."
}, {
  n: "03",
  t: "Install & Launch",
  d: "Delivery, install and full operator onboarding in a matter of weeks."
}, {
  n: "04",
  t: "Brew & Grow",
  d: "Ongoing support, ingredient supply and remote monitoring keep you running."
}];
function CollabPage() {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background overflow-x-hidden", children: [
    /* @__PURE__ */ jsx(SiteHeader, {}),
    /* @__PURE__ */ jsx(PageHero, { eyebrow: "Collaboration", title: "Collaborate with BaristaBot" }),
    /* @__PURE__ */ jsx("section", { className: "py-24 px-6", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 items-center", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "text-teal font-semibold tracking-wider uppercase text-sm", children: "Partner With Us" }),
        /* @__PURE__ */ jsxs("h2", { className: "mt-3 text-4xl md:text-5xl", children: [
          "Bring Robotic Coffee to ",
          /* @__PURE__ */ jsx("span", { className: "text-teal", children: "Your Market" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-6 text-muted-foreground text-lg leading-relaxed", children: "BaristaBot welcomes collaborations with operators looking to expand their offering with cutting-edge coffee technology. Our licensing programme is designed for ambitious partners ready to bring smart, scalable, automated speciality coffee to new venues across the UK." }),
        /* @__PURE__ */ jsx(Link, { to: "/contact", className: "inline-block mt-8 bg-teal text-[color:var(--teal-900)] font-semibold px-8 py-4 rounded-full hover:scale-105 transition shadow-glow", children: "Reach Us →" })
      ] }),
      /* @__PURE__ */ jsx("img", { src: robotKiosk, alt: "BaristaBot kiosk", className: "rounded-3xl shadow-card" })
    ] }) }),
    /* @__PURE__ */ jsxs("section", { className: "bg-hero py-24 px-6 text-white", children: [
      /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-5xl text-center", children: [
        /* @__PURE__ */ jsxs("h2", { className: "text-4xl md:text-5xl", children: [
          "Maximising Profits With Your ",
          /* @__PURE__ */ jsx("span", { className: "block", children: "Robotic Coffee Kiosk" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-6 text-white/90 text-lg leading-relaxed", children: "Investing in BaristaBot delivers rapid, predictable returns with manageable risk. You know exactly what you're investing in — and exactly what each kiosk can earn. Whether you're launching a standalone robotic café or layering high-tech coffee into an existing business, the possibilities are wide open." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mx-auto max-w-7xl mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6", children: benefits.map((b) => /* @__PURE__ */ jsxs("div", { className: "bg-white/10 backdrop-blur border border-white/15 rounded-2xl p-6 hover:bg-white/15 transition", children: [
        /* @__PURE__ */ jsx("div", { className: "w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center", children: /* @__PURE__ */ jsx(b.icon, { className: "w-6 h-6 text-white" }) }),
        /* @__PURE__ */ jsx("h4", { className: "mt-4 font-display font-bold text-xl", children: b.t }),
        /* @__PURE__ */ jsx("p", { className: "mt-2 text-white/80 text-sm", children: b.d })
      ] }, b.t)) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "py-24 px-6", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl", children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsx("h2", { className: "text-4xl md:text-5xl", children: "Where BaristaBot Fits" }),
        /* @__PURE__ */ jsx("p", { className: "mt-4 text-muted-foreground text-lg", children: "Compact, mobile, and always-on — built for high-footfall venues." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-12 grid md:grid-cols-3 gap-6", children: venues.map((v) => /* @__PURE__ */ jsxs("div", { className: "relative rounded-2xl overflow-hidden shadow-card group", children: [
        /* @__PURE__ */ jsx("img", { src: v.img, alt: v.t, className: "w-full aspect-[4/3] object-cover group-hover:scale-110 transition duration-500" }),
        /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" }),
        /* @__PURE__ */ jsx("div", { className: "absolute bottom-6 left-6 right-6", children: /* @__PURE__ */ jsx("h3", { className: "text-white text-2xl font-display font-bold", children: v.t }) })
      ] }, v.t)) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "bg-secondary py-24 px-6", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl", children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsx("p", { className: "text-teal font-semibold tracking-wider uppercase text-sm", children: "How it works" }),
        /* @__PURE__ */ jsxs("h2", { className: "mt-3 text-4xl md:text-5xl", children: [
          "From Conversation to ",
          /* @__PURE__ */ jsx("span", { className: "text-teal", children: "Your First Cup" })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6", children: steps.map((s) => /* @__PURE__ */ jsxs("div", { className: "bg-background rounded-2xl p-8 shadow-card relative overflow-hidden", children: [
        /* @__PURE__ */ jsx("span", { className: "absolute -top-2 -right-2 text-7xl font-display font-bold text-teal/20", children: s.n }),
        /* @__PURE__ */ jsx("h4", { className: "text-xl font-display font-bold relative", children: s.t }),
        /* @__PURE__ */ jsx("p", { className: "mt-3 text-sm text-muted-foreground relative", children: s.d })
      ] }, s.n)) })
    ] }) }),
    /* @__PURE__ */ jsx(SiteFooter, {})
  ] });
}
export {
  CollabPage as component
};
