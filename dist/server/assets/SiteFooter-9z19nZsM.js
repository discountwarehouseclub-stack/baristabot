import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { ChevronDown, X, Menu, Facebook, Instagram } from "lucide-react";
const logo = "/assets/logo-ltYk4MKs.png";
const aboutLinks = [
  { to: "/about-us", label: "About Us" },
  { to: "/locations", label: "Locations" },
  { to: "/company-news", label: "Company News" }
];
const topLinks = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/collaboration", label: "Collaboration" },
  { to: "/contact", label: "Contact" }
];
function SiteHeader({ variant = "overlay" }) {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setAboutOpen(false);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  const wrapClass = variant === "overlay" ? "absolute top-0 left-0 right-0 z-50 text-white" : "relative z-50 bg-[color:var(--teal-900)] text-white";
  const linkClass = "hover:text-white/100 text-white/90 transition font-medium";
  return /* @__PURE__ */ jsxs("header", { className: wrapClass, children: [
    /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl flex items-center justify-between px-6 py-6", children: [
      /* @__PURE__ */ jsxs(Link, { to: "/", className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsx("img", { src: logo, alt: "BaristaBot Logo", className: "w-10 h-10 rounded-full object-cover" }),
        /* @__PURE__ */ jsxs("div", { className: "leading-tight", children: [
          /* @__PURE__ */ jsx("div", { className: "font-display font-bold text-lg", children: "BaristaBot" }),
          /* @__PURE__ */ jsx("div", { className: "text-[10px] tracking-[0.2em] uppercase opacity-80", children: "AI Coffee Kiosk" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("nav", { className: "hidden md:flex items-center gap-8", children: [
        /* @__PURE__ */ jsx(Link, { to: "/", className: linkClass, activeOptions: { exact: true }, activeProps: { className: "text-white font-semibold" }, children: "Home" }),
        /* @__PURE__ */ jsxs("div", { ref, className: "relative", children: [
          /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: (e) => {
                e.stopPropagation();
                setAboutOpen((o) => !o);
              },
              className: `${linkClass} flex items-center gap-1`,
              children: [
                "About Us",
                /* @__PURE__ */ jsx(ChevronDown, { className: `w-4 h-4 transition ${aboutOpen ? "rotate-180" : ""}` })
              ]
            }
          ),
          aboutOpen && /* @__PURE__ */ jsx("div", { className: "absolute left-0 top-full mt-3 w-56 bg-white text-foreground rounded-xl shadow-card overflow-hidden border border-border", children: aboutLinks.map((l) => /* @__PURE__ */ jsx(
            Link,
            {
              to: l.to,
              onClick: () => setAboutOpen(false),
              className: "block px-5 py-3 text-sm hover:bg-secondary transition",
              activeProps: { className: "block px-5 py-3 text-sm bg-secondary text-[color:var(--teal-700)] font-semibold" },
              children: l.label
            },
            l.to
          )) })
        ] }),
        /* @__PURE__ */ jsx(Link, { to: "/products", className: linkClass, activeProps: { className: "text-white font-semibold" }, children: "Products" }),
        /* @__PURE__ */ jsx(Link, { to: "/collaboration", className: linkClass, activeProps: { className: "text-white font-semibold" }, children: "Collaboration" }),
        /* @__PURE__ */ jsx(Link, { to: "/contact", className: linkClass, activeProps: { className: "text-white font-semibold" }, children: "Contact" })
      ] }),
      /* @__PURE__ */ jsx(
        "button",
        {
          className: "md:hidden text-white",
          onClick: () => setMobileOpen((o) => !o),
          "aria-label": "Toggle menu",
          children: mobileOpen ? /* @__PURE__ */ jsx(X, {}) : /* @__PURE__ */ jsx(Menu, {})
        }
      )
    ] }),
    mobileOpen && /* @__PURE__ */ jsxs("div", { className: "md:hidden bg-[color:var(--teal-900)] border-t border-white/10 px-6 py-4 space-y-2", children: [
      topLinks.slice(0, 1).map((l) => /* @__PURE__ */ jsx(Link, { to: l.to, className: "block py-2 text-white/90", onClick: () => setMobileOpen(false), children: l.label }, l.to)),
      /* @__PURE__ */ jsxs("div", { className: "py-2", children: [
        /* @__PURE__ */ jsx("div", { className: "text-white/60 uppercase tracking-wider text-xs mb-1", children: "About Us" }),
        aboutLinks.map((l) => /* @__PURE__ */ jsx(Link, { to: l.to, className: "block py-2 pl-3 text-white/90", onClick: () => setMobileOpen(false), children: l.label }, l.to))
      ] }),
      topLinks.slice(1).map((l) => /* @__PURE__ */ jsx(Link, { to: l.to, className: "block py-2 text-white/90", onClick: () => setMobileOpen(false), children: l.label }, l.to))
    ] })
  ] });
}
const footerImg = "/assets/footer-C4r3Ln1u.png";
function SiteFooter() {
  return /* @__PURE__ */ jsxs("footer", { className: "w-full", children: [
    /* @__PURE__ */ jsx("section", { className: "bg-[color:var(--teal-900)] text-white py-16 px-6", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "max-w-2xl", children: [
        /* @__PURE__ */ jsx("h2", { className: "text-3xl md:text-4xl font-display font-bold", children: "This Business Opportunity is Now Open." }),
        /* @__PURE__ */ jsx("h2", { className: "text-3xl md:text-4xl font-display font-bold text-teal", children: "Seize it Today!" }),
        /* @__PURE__ */ jsx("p", { className: "mt-4 text-white/70", children: "As the exclusive distributor of premium robotic coffee tech, we're seeking partners for national distribution and collaboration. Let's innovate together!" })
      ] }),
      /* @__PURE__ */ jsxs(
        "a",
        {
          href: "mailto:enquiry@baristabot.co.uk",
          className: "inline-flex items-center gap-2 bg-teal text-[color:var(--teal-900)] font-bold px-8 py-4 rounded-full hover:scale-105 transition",
          children: [
            "Contact Us ",
            /* @__PURE__ */ jsx("span", { className: "text-lg", children: "↗" })
          ]
        }
      )
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "bg-teal text-[color:var(--teal-900)] py-20 px-6 overflow-hidden", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl", children: [
      /* @__PURE__ */ jsx("div", { className: "relative mb-24 overflow-hidden py-10", children: /* @__PURE__ */ jsxs("h2", { className: "text-[clamp(2rem,14vw,12rem)] font-display font-bold leading-none tracking-tighter text-white flex items-center justify-center flex-wrap gap-x-8 gap-y-2 whitespace-nowrap", children: [
        /* @__PURE__ */ jsx("span", { children: "BARISTA B" }),
        /* @__PURE__ */ jsx("div", { className: "relative w-[0.8em] h-[0.8em]", children: /* @__PURE__ */ jsx("div", { className: "absolute inset-0 rounded-full bg-white flex items-center justify-center p-3 shadow-2xl overflow-hidden", children: /* @__PURE__ */ jsx("img", { src: footerImg, alt: "", className: "w-full h-full object-contain" }) }) }),
        /* @__PURE__ */ jsx("span", { children: "T" })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-4 gap-12", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsx("img", { src: logo, alt: "BaristaBot Logo", className: "w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm" }),
            /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("div", { className: "font-display font-bold text-xl leading-tight", children: "BaristaBot" }) })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "mt-6 text-[color:var(--teal-900)]/80 text-sm font-medium leading-relaxed", children: "We're the UK's smart robotic coffee experience — ensuring a consistently delicious cup, every single time." }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4 mt-6", children: [
            /* @__PURE__ */ jsx("a", { href: "#", className: "w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/40 transition", children: /* @__PURE__ */ jsx(Facebook, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ jsx("a", { href: "#", className: "w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/40 transition", children: /* @__PURE__ */ jsx(Instagram, { className: "w-4 h-4" }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "md:col-start-3", children: [
          /* @__PURE__ */ jsx("h5", { className: "font-display font-bold uppercase tracking-widest text-sm mb-6", children: "Quick Links" }),
          /* @__PURE__ */ jsxs("ul", { className: "space-y-3 text-sm font-semibold", children: [
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/", className: "hover:translate-x-1 inline-block transition", children: "Home" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/about-us", className: "hover:translate-x-1 inline-block transition", children: "About Us" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/products", className: "hover:translate-x-1 inline-block transition", children: "Products" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/locations", className: "hover:translate-x-1 inline-block transition", children: "Locations" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/collaboration", className: "hover:translate-x-1 inline-block transition", children: "Collaboration" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/company-news", className: "hover:translate-x-1 inline-block transition", children: "Company News" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/contact", className: "hover:translate-x-1 inline-block transition", children: "Contact" }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h5", { className: "font-display font-bold uppercase tracking-widest text-sm mb-6", children: "Contact Us" }),
          /* @__PURE__ */ jsxs("address", { className: "not-italic text-sm font-medium space-y-4", children: [
            /* @__PURE__ */ jsxs("p", { children: [
              "9/11 Palacecraig St, Whifflet St,",
              /* @__PURE__ */ jsx("br", {}),
              "Coatbridge ML5 4RY"
            ] }),
            /* @__PURE__ */ jsx("p", { className: "font-bold", children: "+44 7733 111100" }),
            /* @__PURE__ */ jsx("p", { className: "font-bold underline", children: "enquiry@baristabot.co.uk" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-20 pt-8 border-t border-[color:var(--teal-900)]/20 text-xs font-semibold flex flex-col md:flex-row justify-between items-center gap-4", children: /* @__PURE__ */ jsxs("p", { children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " BaristaBot. All rights reserved."
      ] }) })
    ] }) })
  ] });
}
function PageHero({ eyebrow, title }) {
  return /* @__PURE__ */ jsxs("section", { className: "bg-hero pt-36 pb-20 text-white text-center px-6", children: [
    eyebrow && /* @__PURE__ */ jsx("p", { className: "text-white/80 tracking-[0.3em] uppercase text-xs", children: eyebrow }),
    /* @__PURE__ */ jsx("h1", { className: "mt-3 text-5xl md:text-6xl font-display", children: title })
  ] });
}
export {
  PageHero as P,
  SiteHeader as S,
  SiteFooter as a
};
