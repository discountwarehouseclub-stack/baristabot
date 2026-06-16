import { jsxs, jsx } from "react/jsx-runtime";
import { useState } from "react";
import { S as SiteHeader, a as SiteFooter } from "./SiteFooter-9z19nZsM.js";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import "@tanstack/react-router";
function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [sent, setSent] = useState(false);
  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) return;
    const body = encodeURIComponent(`Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}

${form.message}`);
    window.location.href = `mailto:enquiry@baristabot.co.uk?subject=${encodeURIComponent("Enquiry from BaristaBot website")}&body=${body}`;
    setSent(true);
  };
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background overflow-x-hidden", children: [
    /* @__PURE__ */ jsx(SiteHeader, {}),
    /* @__PURE__ */ jsxs("section", { className: "bg-hero pt-36 pb-20 text-white text-center", children: [
      /* @__PURE__ */ jsx("p", { className: "text-white/80 tracking-[0.3em] uppercase text-xs", children: "Get in touch" }),
      /* @__PURE__ */ jsx("h1", { className: "mt-3 text-5xl md:text-6xl font-display", children: "Contact Us" })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "py-24 px-6", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl grid lg:grid-cols-2 gap-16", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "text-teal font-semibold tracking-wider uppercase text-sm", children: "Say Hello" }),
        /* @__PURE__ */ jsxs("h2", { className: "mt-3 text-4xl md:text-5xl", children: [
          "We'd Love to ",
          /* @__PURE__ */ jsx("span", { className: "text-teal", children: "Hear From You" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-4 text-muted-foreground text-lg", children: "Send your request and we will reply to you as soon as possible." }),
        /* @__PURE__ */ jsxs("form", { onSubmit, className: "mt-10 space-y-5", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "block text-sm font-medium mb-2", children: "Your name *" }),
            /* @__PURE__ */ jsx("input", { type: "text", required: true, maxLength: 100, value: form.name, onChange: (e) => setForm({
              ...form,
              name: e.target.value
            }), className: "w-full px-5 py-4 rounded-xl border border-border bg-card focus:outline-none focus:ring-2 focus:ring-[color:var(--teal-400)]" })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "block text-sm font-medium mb-2", children: "Your email *" }),
            /* @__PURE__ */ jsx("input", { type: "email", required: true, maxLength: 255, value: form.email, onChange: (e) => setForm({
              ...form,
              email: e.target.value
            }), className: "w-full px-5 py-4 rounded-xl border border-border bg-card focus:outline-none focus:ring-2 focus:ring-[color:var(--teal-400)]" })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "block text-sm font-medium mb-2", children: "Phone number *" }),
            /* @__PURE__ */ jsx("input", { type: "tel", required: true, maxLength: 30, value: form.phone, onChange: (e) => setForm({
              ...form,
              phone: e.target.value
            }), className: "w-full px-5 py-4 rounded-xl border border-border bg-card focus:outline-none focus:ring-2 focus:ring-[color:var(--teal-400)]" })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "block text-sm font-medium mb-2", children: "Your message (optional)" }),
            /* @__PURE__ */ jsx("textarea", { rows: 5, maxLength: 1e3, value: form.message, onChange: (e) => setForm({
              ...form,
              message: e.target.value
            }), className: "w-full px-5 py-4 rounded-xl border border-border bg-card focus:outline-none focus:ring-2 focus:ring-[color:var(--teal-400)] resize-none" })
          ] }),
          /* @__PURE__ */ jsx("button", { type: "submit", className: "bg-teal text-[color:var(--teal-900)] font-semibold px-10 py-4 rounded-full hover:scale-105 transition shadow-glow", children: "Submit" }),
          sent && /* @__PURE__ */ jsx("p", { className: "text-sm text-teal", children: "Opening your mail app… thanks for reaching out!" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
        /* @__PURE__ */ jsxs("a", { href: "tel:+447733111100", className: "flex items-center gap-5 bg-card rounded-2xl p-6 shadow-card hover:-translate-y-1 transition", children: [
          /* @__PURE__ */ jsx("div", { className: "w-14 h-14 rounded-2xl bg-teal/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsx(Phone, { className: "w-6 h-6 text-[color:var(--teal-700)]" }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("p", { className: "text-xs uppercase tracking-wider text-muted-foreground", children: "Phone" }),
            /* @__PURE__ */ jsx("p", { className: "font-display font-bold text-xl", children: "+44 7733 111100" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("a", { href: "mailto:enquiry@baristabot.co.uk", className: "flex items-center gap-5 bg-card rounded-2xl p-6 shadow-card hover:-translate-y-1 transition", children: [
          /* @__PURE__ */ jsx("div", { className: "w-14 h-14 rounded-2xl bg-teal/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsx(Mail, { className: "w-6 h-6 text-[color:var(--teal-700)]" }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("p", { className: "text-xs uppercase tracking-wider text-muted-foreground", children: "Email" }),
            /* @__PURE__ */ jsx("p", { className: "font-display font-bold text-xl", children: "enquiry@baristabot.co.uk" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("a", { href: "https://maps.google.com/?q=9%2F11+Palacecraig+St,+Coatbridge+ML5+4RY", target: "_blank", rel: "noopener noreferrer", className: "flex items-start gap-5 bg-card rounded-2xl p-6 shadow-card hover:-translate-y-1 transition", children: [
          /* @__PURE__ */ jsx("div", { className: "w-14 h-14 rounded-2xl bg-teal/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsx(MapPin, { className: "w-6 h-6 text-[color:var(--teal-700)]" }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("p", { className: "text-xs uppercase tracking-wider text-muted-foreground", children: "Address" }),
            /* @__PURE__ */ jsx("p", { className: "font-display font-bold text-lg", children: "BaristaBot" }),
            /* @__PURE__ */ jsxs("p", { className: "text-muted-foreground mt-1", children: [
              "9/11 Palacecraig St, Whifflet St,",
              /* @__PURE__ */ jsx("br", {}),
              "Coatbridge ML5 4RY,",
              /* @__PURE__ */ jsx("br", {}),
              "United Kingdom"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-5 bg-card rounded-2xl p-6 shadow-card", children: [
          /* @__PURE__ */ jsx("div", { className: "w-14 h-14 rounded-2xl bg-teal/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsx(Clock, { className: "w-6 h-6 text-[color:var(--teal-700)]" }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("p", { className: "text-xs uppercase tracking-wider text-muted-foreground", children: "Opening Hours" }),
            /* @__PURE__ */ jsx("p", { className: "font-display font-bold text-lg", children: "Monday to Friday: 9.00am – 5.00pm" }),
            /* @__PURE__ */ jsx("p", { className: "text-muted-foreground", children: "Weekend: Closed" })
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "rounded-2xl overflow-hidden shadow-card border border-border", children: /* @__PURE__ */ jsx("iframe", { title: "BaristaBot location", src: "https://www.google.com/maps?q=9%2F11+Palacecraig+St,+Coatbridge+ML5+4RY&output=embed", width: "100%", height: "280", style: {
          border: 0
        }, loading: "lazy" }) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx(SiteFooter, {})
  ] });
}
export {
  ContactPage as component
};
