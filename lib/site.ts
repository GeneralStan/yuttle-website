import { withBasePath } from "./base-path";

const asset = withBasePath;

export const routes = {
  home: "/",
  schools: "/schools",
  operators: "/transport-operators",
  parents: "/parents",
  drivers: "/drivers-attendants",
  security: "/security-privacy",
  how: "/how-it-works",
  demo: "/book-a-demo",
  about: "/about",
  contact: "/contact",
  login: "#login",
  blog: "#blog",
  privacy: "#privacy",
  terms: "#terms",
} as const;

export const audiences = [
  { label: "Schools", href: routes.schools },
  { label: "Transport operators", href: routes.operators },
  { label: "Parents", href: routes.parents },
  { label: "Drivers & attendants", href: routes.drivers },
] as const;

export const productLinks = [
  { label: "How it works", href: routes.how },
  { label: "Security", href: routes.security },
] as const;

export const companyLinks = [
  { label: "About", href: routes.about },
  { label: "Contact", href: routes.contact },
] as const;

export const footer = {
  product: [
    { label: "For schools", href: routes.schools },
    { label: "For operators", href: routes.operators },
    { label: "For parents", href: routes.parents },
    { label: "For attendants", href: routes.drivers },
    { label: "How it works", href: routes.how },
  ],
  company: [
    { label: "About", href: routes.about },
    { label: "Security", href: routes.security },
    { label: "Blog", href: routes.blog },
    { label: "Contact", href: routes.contact },
  ],
  start: [
    { label: "Book a demo", href: routes.demo },
    { label: "Start a free trial", href: routes.demo },
    { label: "Log in", href: routes.login },
  ],
};

/**
 * How it works — "Each person gets the app they need".
 * Replace the files in /public/app-screenshots/ (keep the filenames)
 * or point these paths at new images. One slot per app.
 */
export const appScreenshots = {
  schoolPortal: asset("/app-screenshots/school-portal.jpg"),
  driverApp: asset("/app-screenshots/driver-app.svg"),
  caregiverApp: asset("/app-screenshots/caregiver-app.png"),
  fuelModule: asset("/app-screenshots/fuel-module.png"),
} as const;

export const photos = {
  hero: [
    { src: asset("/assets/photos/hero-photo-tile-1.jpg"), alt: "A parent smiling at a phone on the sofa at home" },
    { src: asset("/assets/photos/hero-photo-tile-2.jpg"), alt: "A school bus driver at the wheel, with students seated behind him" },
    { src: asset("/assets/photos/hero-photo-tile-3.jpg"), alt: "A student stepping off a yellow school bus while classmates look out of the windows" },
    { src: asset("/assets/photos/hero-photo-tile-4.jpg"), alt: "A grandmother hugging a student in uniform at a gate, with a school bus down the road" },
  ],
  portraits: {
    girl1: asset("/assets/photos/portrait-girl-with-beaded-braids-1.jpg"),
    girl2: asset("/assets/photos/portrait-girl-with-beaded-braids-2.jpg"),
    girl3: asset("/assets/photos/portrait-girl-with-beaded-braids-3.jpg"),
    boyGreen: asset("/assets/photos/portrait-boy-in-green-sweater.jpg"),
    boyBlue: asset("/assets/photos/portrait-boy-in-blue-school-shirt.jpg"),
  },
  phone: asset("/assets/photos/phone-screen-yuttle-live-trip.png"),
  security: asset("/assets/photos/security-privacy-split-image-2.jpg"),
  aboutShield: asset("/assets/photos/about-split-image-2.jpg"),
} as const;

export const art = {
  bentoRoutes: asset("/assets/illustrations/home-bento-art-353x233.svg"),
  bentoCaretakers: asset("/assets/illustrations/home-bento-art-211x220.svg"),
  timelineDropoff: asset("/assets/illustrations/home-timeline-step-visual-grey-placeholder-640x320.svg"),
  timelineHeadsUp: asset("/assets/illustrations/home-timeline-step-visual-heads-up-640x320.svg"),
  timelineDroppedOff: asset("/assets/illustrations/home-timeline-step-visual-dropped-off-640x320.svg"),
  timelineMorning: asset("/assets/illustrations/home-timeline-step-visual-640x320.svg"),
  timelineBoarding: asset("/assets/illustrations/home-timeline-step-visual-boarding-640x320.svg"),
  timelineStrip: asset("/assets/illustrations/timeline-small-illustration-248x48.svg"),
  ctaLeft: asset("/assets/illustrations/cta-art-left-desktop-165x250.svg"),
  ctaRight: asset("/assets/illustrations/cta-art-right-desktop-358x250.svg"),
  ctaLeftMobile: asset("/assets/illustrations/cta-art-left-mobile-69x105.svg"),
  ctaRightMobile: asset("/assets/illustrations/cta-art-right-mobile-172x120.svg"),
  parentsBoarding: asset("/assets/illustrations/parents-card-image-placeholder-408x248.svg"),
  parentsGuardians: asset("/assets/illustrations/parents-card-image-placeholder-376x130.svg"),
  parentsSplit: asset("/assets/illustrations/parents-split-frame-24-560x440.svg"),
  aboutBus: asset("/assets/illustrations/about-frame-25-560x480.svg"),
  aboutSchool: asset("/assets/illustrations/about-frame-23-560x480.svg"),
  logoMark: asset("/assets/logos-badges/logo-mark-nav.svg"),
  footerLockup: asset("/assets/logos-badges/footer-logo-lockup-white-desktop-308x50.svg"),
  footerLockupMobile: asset("/assets/logos-badges/footer-logo-lockup-white-mobile.svg"),
  badges: asset("/assets/logos-badges/app-store-badges-267x40.svg"),
  phoneStatus: asset("/assets/decor/phone-status-levels-desktop.svg"),
  aboutShieldCutout: asset("/assets/photos/about-shield.png"),
} as const;

export type FaqItem = { q: string; a: string };

export const testimonials = {
  coordinator: {
    quote:
      "Our front office used to spend every morning answering ‘where’s the bus?’. Now parents get the alert before they pick up the phone.",
    role: "Transport coordinator",
    place: "Private primary school, Nairobi",
  },
  owner: {
    quote:
      "If a school asks who was on a bus last Tuesday, I open the trip record. I don’t have to chase a paper register or a driver.",
    role: "Fleet owner",
    place: "A school transport operator",
  },
  parent: {
    quote:
      "I get a note when the bus is close, when my daughter boards and when she reaches school. I stopped calling the office.",
    role: "Parent",
    place: "Nairobi",
  },
  dispatcher: {
    quote:
      "Routes, drivers and student lists used to live in three spreadsheets. Now dispatch sees every bus and every boarding on one screen.",
    role: "Dispatcher",
    place: "A school transport operator",
  },
  bursar: {
    quote:
      "When a parent asks whether their child boarded, we have the answer on record. Those conversations take seconds now, not phone calls.",
    role: "Bursar",
    place: "Private day school, Nairobi",
  },
  head: {
    quote:
      "Pickups run on time more often because families leave for the stop when the bus is close, and delays reach every parent on the route.",
    role: "Head of transport",
    place: "Private secondary school, Nairobi",
  },
} as const;

export const homeTestimonials = [
  { quote: "Before Yuttle, parents kept calling us whenever the buses got stuck in traffic." },
  { quote: "Managing routes, drivers as well as pickup and dropoff routes was never this easy" },
  { quote: "It’s easier to plan my day when I can track when my kids leave and get home." },
];

export const steps = [
  {
    n: "01",
    title: "Book a demo or start a free trial",
    body: "See Yuttle on your own routes, or set up a free trial straight away",
  },
  {
    n: "02",
    title: "We help load your data",
    body: "Routes, buses and students come in by bulk upload from the spreadsheets you already keep",
  },
  {
    n: "03",
    title: "Start a free trial on one route",
    body: "Run it with your drivers, attendants and a parent group, then decide",
  },
  {
    n: "04",
    title: "Roll out school-wide",
    body: "Add every bus, route and parent community when you’re ready",
  },
] as const;

export const operatorSteps = [
  { ...steps[0], body: "See Yuttle on your own routes, or set up a free trial straight away." },
  {
    n: "02",
    title: "We help load your data",
    body: "Upload Routes, buses and students come via your spreadsheets",
  },
  { ...steps[2], body: "Run it with your drivers, attendants and a parent group, then decide." },
  steps[3],
] as const;

export const students = [
  { name: "Amani Onyango", time: "16:05 PM", src: photos.portraits.girl1, alt: "Portrait of a student" },
  { name: "Brenda Kamau", time: "16:10 PM", src: photos.portraits.girl2, alt: "Portrait of a student" },
  { name: "Chidi Norbert", time: "16:15 PM", src: photos.portraits.girl3, alt: "Portrait of a student" },
  { name: "Emeka Achi", time: "16:15 PM", src: photos.portraits.boyGreen, alt: "Portrait of a student in a green sweater" },
  { name: "Darius Moi", time: "16:23 PM", src: photos.portraits.boyBlue, alt: "Portrait of a student in a blue school shirt" },
  { name: "Faith W.", time: "", src: photos.portraits.girl1, alt: "Portrait of a student" },
] as const;
