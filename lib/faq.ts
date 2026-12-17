import type { FaqItem } from "./site";

/**
 * FAQ answers are not in the Figma file.
 * TODO: Replace every answer below with approved copy. These are short neutral placeholders, not final.
 */
const placeholder = {
  tracking:
    "The driver’s phone shares location while it has a connection. Boarding can still be recorded and sent when the network returns.",
  hardware:
    "Drivers and attendants use their own phone. Yuttle does not ask for a separate tracker or other hardware.",
  location:
    "Linked guardians can see a child’s bus during the trip. The school decides which staff, attendants and parents have access.",
  setup:
    "Setup starts from the routes and lists you already keep. Yuttle helps load that data for the free trial.",
  campus: "A school can run more than one campus from the same workspace, with routes kept apart.",
  operatorSchools: "One operator account can serve more than one school, with each school’s records kept separate.",
  whatsapp: "Guardians can get alerts in the app or on WhatsApp. They do not need to install an app to receive them.",
  schoolYet:
    "If your school is not on Yuttle yet, you can send the transport team a note from the Parents page and ask them to start a free trial.",
  bothParents: "The school can link more than one guardian, so parents and caregivers can both receive the same updates.",
  whoLogin: "Your school or bus company’s transport admin creates the login and shares it with you.",
  newToApps: "The app is a few taps: start the trip, confirm each child, and close the route. Training is part of the free trial.",
  poorNetwork: "The app keeps the boarding record on the phone and sends it when a connection is available.",
  messageParents: "Parents are told automatically when a child boards, gets off, or the bus is close. You do not message them yourself.",
  stored: "Each school’s records stay in that school’s workspace. Ask us for the hosting overview during a security review.",
  shared: "Data is used for school transport. It is not sold, and access outside the school needs the school’s authorisation.",
  retention: "Trip records are kept so the school can look back at a run. The retention and deletion process is part of a security review.",
  questionnaire: "Yes. We can complete a security questionnaire and share a data processing summary.",
} as const;

export const faqs = {
  home: [
    { q: "How live is the tracking, and does it work on poor network?", a: placeholder.tracking },
    { q: "Do drivers need special hardware, or just a phone?", a: placeholder.hardware },
    { q: "How is children’s data protected, and who can see a child’s location?", a: placeholder.location },
    { q: "How long does setup take, and who does the data entry?", a: placeholder.setup },
  ],
  schools: [
    { q: "How accurate and live is the tracking, and does it work on poor network?", a: placeholder.tracking },
    { q: "Do drivers need special hardware, or just a phone?", a: placeholder.hardware },
    { q: "How is children’s data protected, and who can see a child’s location?", a: placeholder.location },
    { q: "How long does setup take, and who does the data entry?", a: placeholder.setup },
    { q: "Can we manage more than one campus?", a: placeholder.campus },
  ],
  operators: [
    { q: "Do drivers need special hardware, or just a phone?", a: placeholder.hardware },
    { q: "How long does setup take, and who does the data entry?", a: placeholder.setup },
    { q: "How is children’s data protected, and who can see a child’s location?", a: placeholder.location },
    { q: "Can one operator account serve several schools?", a: placeholder.operatorSchools },
  ],
  parents: [
    { q: "What if my school doesn’t use Yuttle yet?", a: placeholder.schoolYet },
    { q: "Can both parents and caregivers see updates?", a: placeholder.bothParents },
    { q: "Does it work on WhatsApp?", a: placeholder.whatsapp },
    { q: "Who can see my child’s location?", a: placeholder.location },
  ],
  drivers: [
    { q: "Do I need special hardware, or just a phone?", a: placeholder.hardware },
    { q: "Who gives me my login?", a: placeholder.whoLogin },
    { q: "What if I’ve never used an app like this?", a: placeholder.newToApps },
    { q: "Does the app work on poor network?", a: placeholder.poorNetwork },
    { q: "Do I still need to message parents myself?", a: placeholder.messageParents },
  ],
  security: [
    { q: "How is children’s data protected, and who can see a child’s location?", a: placeholder.location },
    { q: "Where is our data stored?", a: placeholder.stored },
    { q: "Is our data shared with anyone else?", a: placeholder.shared },
    { q: "How long do you keep trip records?", a: placeholder.retention },
    { q: "Can you complete our security questionnaire?", a: placeholder.questionnaire },
  ],
  how: [
    { q: "How accurate and live is the tracking, and does it work on poor network?", a: placeholder.tracking },
    { q: "Do drivers need special hardware, or just a phone?", a: placeholder.hardware },
    { q: "How is children’s data protected, and who can see a child’s location?", a: placeholder.location },
    { q: "How long does setup take, and who does the data entry?", a: placeholder.setup },
  ],
  demo: [
    { q: "How long does setup take, and who does the data entry?", a: placeholder.setup },
    { q: "Do drivers need special hardware, or just a phone?", a: placeholder.hardware },
  ],
} satisfies Record<string, FaqItem[]>;
