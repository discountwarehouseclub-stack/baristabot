import { jsxs, jsx } from "react/jsx-runtime";
import { S as SiteHeader, a as SiteFooter } from "./SiteFooter-9z19nZsM.js";
import { r as robotKiosk } from "./robot-kiosk-Gyuxj4uv.js";
import { d as drinkLatte, a as drinkCapp, c as drinkMatcha, b as drinkAmericano, e as drinkHazelnut, f as drinkChoc } from "./drink-chocolate-BEKQMjNV.js";
import { l as loc3 } from "./location-3-B0xx0nte.js";
import { l as loc4 } from "./location-4-nj2cd9XS.js";
import "@tanstack/react-router";
import "react";
import "lucide-react";
const cupLeft = "/assets/coffee-cup-left-79BAtxQV.png";
const cupRight = "/assets/coffee-cup-right-9JNjqfUF.png";
const features = [{
  title: "Fully Enclosed",
  desc: "Constant temperature & humidity. Sterile, dust-free brewing."
}, {
  title: "24/7 Service",
  desc: "Always on, always serving. Maximise revenue around the clock."
}, {
  title: "Continuous Purification",
  desc: "Air filtration, UV sterilisation, refrigerated raw materials, high-temp steam cleaning."
}, {
  title: "Fully Automatic",
  desc: "Freshly brewed cup in just 50–90 seconds, every single time."
}, {
  title: "Smart Intelligence",
  desc: "Robotic precision delivers a consistent standard of service."
}, {
  title: "Low Overhead",
  desc: "High mobility, flexible operation, zero closure risk."
}, {
  title: "Effortless Footprint",
  desc: "Under 2.5 sqm. Higher efficiency, lower costs."
}];
const highlights = [{
  n: "100%",
  t: "Visibility",
  d: "Watch every step. Zero risk of contamination."
}, {
  n: "50s",
  t: "Brewing Speed",
  d: "Faster than a human barista, every time."
}, {
  n: "24/7",
  t: "Operation",
  d: "Always open. Maximised sales potential."
}, {
  n: "300",
  t: "Cups Per Refill",
  d: "Handles peak demand without breaking a sweat."
}, {
  n: "2.5",
  t: "SQM Footprint",
  d: "Compact. Fits virtually anywhere."
}];
const drinks = [{
  img: drinkLatte,
  name: "Latte"
}, {
  img: drinkCapp,
  name: "Cappuccino"
}, {
  img: drinkMatcha,
  name: "Iced Matcha"
}, {
  img: drinkAmericano,
  name: "Iced Americano"
}, {
  img: drinkHazelnut,
  name: "Hazelnut Milk"
}, {
  img: drinkChoc,
  name: "Chocolate Shake"
}];
function Index() {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background overflow-x-hidden", children: [
    /* @__PURE__ */ jsx(SiteHeader, {}),
    /* @__PURE__ */ jsxs("section", { className: "bg-hero relative pt-32 pb-24 overflow-hidden", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 opacity-20 pointer-events-none", style: {
        backgroundImage: "linear-gradient(45deg, transparent 49%, white 49%, white 51%, transparent 51%)",
        backgroundSize: "60px 60px"
      } }),
      /* @__PURE__ */ jsxs("div", { className: "relative mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center", children: [
        /* @__PURE__ */ jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsx("img", { src: robotKiosk, alt: "AI robotic coffee kiosk", width: 1024, height: 1024, className: "relative z-10 drop-shadow-2xl" }),
          /* @__PURE__ */ jsx("img", { src: cupLeft, alt: "", width: 768, height: 768, className: "absolute -left-6 bottom-0 w-40 z-20 animate-float" }),
          /* @__PURE__ */ jsx("img", { src: cupRight, alt: "", width: 768, height: 768, className: "absolute -right-4 top-1/3 w-32 z-20 animate-float-delay" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "text-white", children: [
          /* @__PURE__ */ jsxs("h1", { className: "text-5xl md:text-6xl leading-[1.05]", children: [
            "BaristaBot",
            /* @__PURE__ */ jsx("br", {}),
            /* @__PURE__ */ jsx("span", { className: "font-light", children: "UK 1st AI Robotic" }),
            /* @__PURE__ */ jsx("br", {}),
            "Coffee Kiosk"
          ] }),
          /* @__PURE__ */ jsx("p", { className: "mt-6 text-white/90 text-lg max-w-xl", children: "We're reshaping UK F&B scene with the country's first AI barista. As the exclusive partner of a world-leading robotic coffee maker, we bring next-gen brewing tech that elevates every cup." }),
          /* @__PURE__ */ jsx("a", { href: "#contact", className: "inline-block mt-8 bg-white text-[color:var(--teal-700)] font-semibold px-8 py-4 rounded-full hover:scale-105 transition shadow-glow", children: "Let's Connect →" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("section", { id: "about", className: "py-24 px-6", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-4xl text-center", children: [
      /* @__PURE__ */ jsx("p", { className: "text-teal font-semibold tracking-wider uppercase text-sm", children: "#1 AI Robotic Coffee Kiosk in UK" }),
      /* @__PURE__ */ jsx("h2", { className: "mt-3 text-3xl md:text-4xl", children: "Exclusive Distributor of Premium Robotic BaristaBot Tech" }),
      /* @__PURE__ */ jsxs("h3", { className: "mt-12 text-5xl md:text-7xl font-display", children: [
        "Your Co",
        /* @__PURE__ */ jsx("span", { className: "inline-block w-12 h-12 md:w-16 md:h-16 rounded-full bg-[color:var(--teal-700)] align-middle mx-1" }),
        "ffee,"
      ] }),
      /* @__PURE__ */ jsx("h3", { className: "text-5xl md:text-7xl font-display", children: "Made by a Robot!" }),
      /* @__PURE__ */ jsx("p", { className: "mt-10 text-muted-foreground text-lg leading-relaxed", children: "Welcome to BaristaBot — where coffee meets innovation. Our smart robotic barista crafts every cup to perfection, guaranteeing a consistently delicious brew every time. First introduced in UK and now operating across 20+ countries, we proudly bring this groundbreaking technology to UK." }),
      /* @__PURE__ */ jsx("a", { href: "#products", className: "inline-block mt-8 bg-teal text-[color:var(--teal-900)] font-semibold px-8 py-3 rounded-full hover:scale-105 transition", children: "About Us" })
    ] }) }),
    /* @__PURE__ */ jsxs("section", { id: "products", className: "bg-dark py-24 px-6 text-white", children: [
      /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 items-center", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h2", { className: "text-4xl md:text-5xl", children: "BaristaBot Kiosk" }),
          /* @__PURE__ */ jsxs("div", { className: "mt-8 space-y-3 text-white/85 text-lg", children: [
            /* @__PURE__ */ jsxs("p", { children: [
              /* @__PURE__ */ jsx("span", { className: "text-teal font-semibold", children: "Size:" }),
              " 1800 × 1300 × 2180 mm"
            ] }),
            /* @__PURE__ */ jsxs("p", { children: [
              /* @__PURE__ */ jsx("span", { className: "text-teal font-semibold", children: "Weight:" }),
              " 800 kg"
            ] }),
            /* @__PURE__ */ jsxs("p", { children: [
              /* @__PURE__ */ jsx("span", { className: "text-teal font-semibold", children: "Voltage:" }),
              " 110–240 V"
            ] }),
            /* @__PURE__ */ jsxs("p", { children: [
              /* @__PURE__ */ jsx("span", { className: "text-teal font-semibold", children: "Power:" }),
              " 3500 W"
            ] })
          ] }),
          /* @__PURE__ */ jsx("a", { href: "#contact", className: "inline-block mt-8 bg-teal text-[color:var(--teal-900)] font-semibold px-8 py-3 rounded-full hover:scale-105 transition", children: "View Product" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-teal rounded-full blur-3xl opacity-30" }),
          /* @__PURE__ */ jsx("img", { src: robotKiosk, alt: "Robot kiosk", width: 1024, height: 1024, loading: "lazy", className: "relative" })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mx-auto max-w-7xl mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-6", children: features.map((f) => /* @__PURE__ */ jsxs("div", { className: "bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-6 hover:border-[color:var(--teal-400)] transition", children: [
        /* @__PURE__ */ jsx("div", { className: "w-10 h-10 rounded-full bg-teal mb-4" }),
        /* @__PURE__ */ jsx("h4", { className: "text-xl font-display font-bold", children: f.title }),
        /* @__PURE__ */ jsx("p", { className: "mt-2 text-white/70 text-sm", children: f.desc })
      ] }, f.title)) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "py-24 px-6", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl", children: [
      /* @__PURE__ */ jsxs("h2", { className: "text-4xl md:text-5xl text-center", children: [
        "Fresh-brewed Coffee, ",
        /* @__PURE__ */ jsx("span", { className: "text-teal", children: "Robot-perfect" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-16 grid md:grid-cols-2 lg:grid-cols-5 gap-6", children: highlights.map((h) => /* @__PURE__ */ jsxs("div", { className: "bg-card shadow-card rounded-2xl p-8 text-center hover:-translate-y-2 transition", children: [
        /* @__PURE__ */ jsx("div", { className: "text-5xl font-display font-bold text-teal", children: h.n }),
        /* @__PURE__ */ jsx("div", { className: "mt-3 font-semibold text-lg", children: h.t }),
        /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: h.d })
      ] }, h.t)) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "bg-hero py-24 px-6 text-white", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl grid lg:grid-cols-2 gap-12 items-center", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h2", { className: "text-4xl md:text-5xl", children: "Smart Store Brain" }),
        /* @__PURE__ */ jsx("p", { className: "mt-6 text-white/90 text-lg", children: "Our management system pairs intelligent hardware with cloud-based software for full remote control. With seamless IoT integration, you get real-time visibility on cash flow, revenue, and inventory — anytime, anywhere." }),
        /* @__PURE__ */ jsx("div", { className: "mt-8 grid grid-cols-2 gap-4", children: ["Customer Analysis", "Store Management", "Merchant Affiliate", "Transaction Insight", "Precision Marketing", "Data Overview"].map((t) => /* @__PURE__ */ jsx("div", { className: "bg-white/10 backdrop-blur border border-white/20 rounded-xl px-4 py-3 text-sm font-medium", children: t }, t)) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsx("img", { src: loc3, alt: "", width: 1024, height: 768, loading: "lazy", className: "rounded-2xl shadow-card" }),
        /* @__PURE__ */ jsx("img", { src: loc4, alt: "", width: 1024, height: 768, loading: "lazy", className: "rounded-2xl shadow-card mt-12" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "py-24 px-6", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl text-center", children: [
      /* @__PURE__ */ jsx("h2", { className: "text-4xl md:text-5xl", children: "50+ Drink Flavours" }),
      /* @__PURE__ */ jsx("p", { className: "mt-4 text-muted-foreground text-lg", children: "Over 50 hot and cold options. BaristaBot caters to every taste." }),
      /* @__PURE__ */ jsx("div", { className: "mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6", children: drinks.map((d) => /* @__PURE__ */ jsxs("div", { className: "group", children: [
        /* @__PURE__ */ jsx("div", { className: "aspect-square rounded-2xl bg-secondary overflow-hidden", children: /* @__PURE__ */ jsx("img", { src: d.img, alt: d.name, width: 640, height: 640, loading: "lazy", className: "w-full h-full object-cover group-hover:scale-110 transition duration-500" }) }),
        /* @__PURE__ */ jsx("p", { className: "mt-3 font-semibold", children: d.name })
      ] }, d.name)) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "bg-secondary py-24 px-6", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl", children: [
      /* @__PURE__ */ jsx("h2", { className: "text-4xl md:text-5xl text-center", children: "Cups of Extraordinary" }),
      /* @__PURE__ */ jsx("div", { className: "mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-6", children: [{
        t: "R&D Excellence",
        d: "Powered by 30+ doctoral and master's engineers from leading universities worldwide."
      }, {
        t: "Food Safety",
        d: "Licensed, certified machines compliant with strict food safety standards."
      }, {
        t: "Energy Saving",
        d: "Optimised consumption: lower water, electricity, and resource usage."
      }, {
        t: "Premium Ingredients",
        d: "Quality arabica and certified organic beans, sourced carefully."
      }, {
        t: "Full Customization",
        d: "Pick temperature, strength, ice and sugar — tuned to your taste."
      }, {
        t: "Consistency",
        d: "Robotic precision means every cup tastes exactly as intended."
      }, {
        t: "Hygiene First",
        d: "UV sterilisation and sealed brewing keep every drink pristine."
      }, {
        t: "Global Standard",
        d: "Tech proven across 20+ countries and 500+ partners worldwide."
      }].map((c) => /* @__PURE__ */ jsxs("div", { className: "bg-background rounded-2xl p-6 shadow-card", children: [
        /* @__PURE__ */ jsx("div", { className: "w-12 h-12 rounded-xl bg-teal mb-4" }),
        /* @__PURE__ */ jsx("h4", { className: "text-lg font-display font-bold", children: c.t }),
        /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: c.d })
      ] }, c.t)) })
    ] }) }),
    /* @__PURE__ */ jsx(SiteFooter, {})
  ] });
}
export {
  Index as component
};
