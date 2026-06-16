import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { S as SiteHeader, a as SiteFooter } from "./SiteFooter-9z19nZsM.js";
import { useState } from "react";
import { r as robotKiosk } from "./robot-kiosk-Gyuxj4uv.js";
import { d as drinkLatte, a as drinkCapp, b as drinkAmericano, c as drinkMatcha, e as drinkHazelnut, f as drinkChoc } from "./drink-chocolate-BEKQMjNV.js";
import { ShieldCheck, Microscope, Settings2, Wind, Sparkles } from "lucide-react";
const safety = [{
  icon: ShieldCheck,
  t: "Accessories",
  d: "Every accessory meets NSF, FDA or GB4806 subclass certifications."
}, {
  icon: Microscope,
  t: "Materials",
  d: "Food-safe, made from PP or 304 stainless steel throughout."
}, {
  icon: Settings2,
  t: "Equipment",
  d: "All electrical components rigorously tested and certified."
}, {
  icon: Wind,
  t: "Antibacterial",
  d: "Temperature-controlled storage, air filtration and UV light keep the air clean."
}, {
  icon: Sparkles,
  t: "Sterilisation",
  d: "Multiple technologies combined for periodic deep-clean cycles."
}];
const drinks = [{
  img: drinkLatte,
  name: "Latte"
}, {
  img: drinkCapp,
  name: "Cappuccino"
}, {
  img: drinkAmericano,
  name: "Americano"
}, {
  img: drinkMatcha,
  name: "Iced Matcha"
}, {
  img: drinkHazelnut,
  name: "Hazelnut Milk"
}, {
  img: drinkChoc,
  name: "Chocolate Shake"
}];
const tabs = ["Ingredients & Packaging", "Menu Options", "Advantages"];
const tabContent = {
  "Ingredients & Packaging": {
    title: "Premium ingredients, sustainable serve",
    bullets: ["Speciality-grade Arabica beans, freshly ground per cup", "Imported organic dairy and plant-based milk options", "Real fruit purees and syrups — no artificial concentrates", "Recyclable cups, lids and biodegradable straws"]
  },
  "Menu Options": {
    title: "50+ ways to enjoy your cup",
    bullets: ["Espresso classics: latte, cappuccino, flat white, americano", "Iced and frappé range with custom ice levels", "Speciality lattes: matcha, hazelnut, vanilla, caramel", "Hot chocolate, mocha and seasonal limited editions"]
  },
  Advantages: {
    title: "Why operators choose BaristaBot",
    bullets: ["Brewed in 50–90 seconds, every cup", "Open 24/7 with zero staffing required", "Less than 2.5 sqm footprint", "Remote diagnostics and inventory monitoring"]
  }
};
const specs = [{
  k: "Machine Size",
  v: "1800 × 1300 × 2180 mm"
}, {
  k: "Machine Weight",
  v: "800 kg"
}, {
  k: "Rating Voltage",
  v: "110–240 V"
}, {
  k: "Rating Power",
  v: "3500 W"
}, {
  k: "Brew Time",
  v: "50–90 seconds"
}, {
  k: "Cups Per Refill",
  v: "Up to 300"
}];
function ProductsPage() {
  const [tab, setTab] = useState(tabs[0]);
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background overflow-x-hidden", children: [
    /* @__PURE__ */ jsx(SiteHeader, {}),
    /* @__PURE__ */ jsx("section", { className: "bg-hero pt-36 pb-24 px-6 text-white", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl grid lg:grid-cols-2 gap-12 items-center", children: [
      /* @__PURE__ */ jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-white/10 rounded-full blur-3xl" }),
        /* @__PURE__ */ jsx("img", { src: robotKiosk, alt: "BaristaBot AI coffee kiosk", className: "relative drop-shadow-2xl" })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "text-white/80 tracking-[0.3em] uppercase text-xs", children: "Product" }),
        /* @__PURE__ */ jsx("h1", { className: "mt-3 text-5xl md:text-6xl font-display", children: "BaristaBot Kiosk" }),
        /* @__PURE__ */ jsxs("div", { className: "mt-8 space-y-3 text-white/90 text-lg", children: [
          /* @__PURE__ */ jsxs("p", { children: [
            /* @__PURE__ */ jsx("span", { className: "text-white font-semibold", children: "Machine Size:" }),
            " 1800 × 1300 × 2180 mm"
          ] }),
          /* @__PURE__ */ jsxs("p", { children: [
            /* @__PURE__ */ jsx("span", { className: "text-white font-semibold", children: "Machine Weight:" }),
            " 800 kg"
          ] }),
          /* @__PURE__ */ jsxs("p", { children: [
            /* @__PURE__ */ jsx("span", { className: "text-white font-semibold", children: "Rating Voltage:" }),
            " 110–240 V"
          ] }),
          /* @__PURE__ */ jsxs("p", { children: [
            /* @__PURE__ */ jsx("span", { className: "text-white font-semibold", children: "Rating Power:" }),
            " 3500 W"
          ] })
        ] }),
        /* @__PURE__ */ jsx("a", { href: "#specifications", className: "inline-block mt-8 bg-white text-[color:var(--teal-700)] font-semibold px-8 py-4 rounded-full hover:scale-105 transition shadow-glow", children: "More Specifications →" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "py-24 px-6", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl", children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center max-w-3xl mx-auto", children: [
        /* @__PURE__ */ jsx("p", { className: "text-teal font-semibold tracking-wider uppercase text-sm", children: "Safe & Reliable" }),
        /* @__PURE__ */ jsxs("h2", { className: "mt-3 text-4xl md:text-5xl", children: [
          "Engineered to the ",
          /* @__PURE__ */ jsx("span", { className: "text-teal", children: "highest standards" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-4 text-muted-foreground text-lg", children: "BaristaBot has obtained a food business licence and passed the Food Hygiene Assessment Report. Every component is selected and tested for compliance." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-16 grid sm:grid-cols-2 lg:grid-cols-5 gap-6", children: safety.map((s) => /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-2xl p-6 shadow-card text-center hover:-translate-y-2 transition", children: [
        /* @__PURE__ */ jsx("div", { className: "w-14 h-14 rounded-2xl bg-teal/15 mx-auto flex items-center justify-center", children: /* @__PURE__ */ jsx(s.icon, { className: "w-7 h-7 text-[color:var(--teal-700)]" }) }),
        /* @__PURE__ */ jsx("h4", { className: "mt-4 font-display font-bold", children: s.t }),
        /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: s.d })
      ] }, s.t)) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "bg-secondary py-24 px-6", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl", children: [
      /* @__PURE__ */ jsx("div", { className: "text-center", children: /* @__PURE__ */ jsxs("h2", { className: "text-4xl md:text-5xl", children: [
        "Key Features of ",
        /* @__PURE__ */ jsx("span", { className: "text-teal", children: "BaristaBot" })
      ] }) }),
      /* @__PURE__ */ jsx("div", { className: "mt-10 flex justify-center flex-wrap gap-3", children: tabs.map((t) => /* @__PURE__ */ jsx("button", { onClick: () => setTab(t), className: `px-6 py-3 rounded-full font-semibold transition ${tab === t ? "bg-teal text-[color:var(--teal-900)] shadow-card" : "bg-background text-muted-foreground hover:text-foreground"}`, children: t }, t)) }),
      /* @__PURE__ */ jsxs("div", { className: "mt-12 bg-background rounded-3xl p-10 shadow-card max-w-4xl mx-auto", children: [
        /* @__PURE__ */ jsx("h3", { className: "text-2xl md:text-3xl", children: tabContent[tab].title }),
        /* @__PURE__ */ jsx("ul", { className: "mt-6 space-y-3", children: tabContent[tab].bullets.map((b) => /* @__PURE__ */ jsxs("li", { className: "flex items-start gap-3 text-muted-foreground", children: [
          /* @__PURE__ */ jsx("span", { className: "w-2 h-2 rounded-full bg-teal mt-2.5 shrink-0" }),
          /* @__PURE__ */ jsx("span", { children: b })
        ] }, b)) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6", children: drinks.map((d) => /* @__PURE__ */ jsxs("div", { className: "group", children: [
        /* @__PURE__ */ jsx("div", { className: "aspect-square rounded-2xl overflow-hidden", children: /* @__PURE__ */ jsx("img", { src: d.img, alt: d.name, loading: "lazy", className: "w-full h-full object-cover group-hover:scale-110 transition duration-500" }) }),
        /* @__PURE__ */ jsx("p", { className: "mt-3 text-center font-semibold", children: d.name })
      ] }, d.name)) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { id: "specifications", className: "py-24 px-6", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-5xl", children: [
      /* @__PURE__ */ jsx("h2", { className: "text-4xl md:text-5xl text-center", children: "Full Specifications" }),
      /* @__PURE__ */ jsx("div", { className: "mt-10 bg-card rounded-2xl shadow-card overflow-hidden", children: /* @__PURE__ */ jsx("dl", { children: specs.map((s, i) => /* @__PURE__ */ jsxs("div", { className: `grid grid-cols-2 gap-4 px-8 py-5 ${i % 2 === 0 ? "bg-secondary/40" : ""}`, children: [
        /* @__PURE__ */ jsx("dt", { className: "font-semibold", children: s.k }),
        /* @__PURE__ */ jsx("dd", { className: "text-muted-foreground", children: s.v })
      ] }, s.k)) }) }),
      /* @__PURE__ */ jsx("div", { className: "mt-12 text-center", children: /* @__PURE__ */ jsx(Link, { to: "/contact", className: "inline-block bg-teal text-[color:var(--teal-900)] font-semibold px-10 py-4 rounded-full hover:scale-105 transition shadow-glow", children: "Request a Quote" }) })
    ] }) }),
    /* @__PURE__ */ jsx(SiteFooter, {})
  ] });
}
export {
  ProductsPage as component
};
