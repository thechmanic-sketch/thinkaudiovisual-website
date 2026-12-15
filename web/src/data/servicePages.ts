// Content for the AV, Staging and Lighting pages (same layout as the Sound page).
// TODO(owner): confirm every package and FAQ answer below before launch.
import type { ImageMetadata } from 'astro';
import { img, real } from './images';

type Pkg = { name: string; spec: string; items: string[] };
type Faq = { q: string; a: string };
export type ServicePage = {
  title: string; description: string; h1: string; lead: string; serviceType: string;
  includedHeading: string; includedLead: string; footnote: string;
  side: { src: ImageMetadata; alt: string };
  packagesHeading: string; packages: Pkg[];
  steps: string[]; stepsHeading: string;
  band: { src: ImageMetadata; alt: string; line: string };
  faqHeading: string; faqs: Faq[];
};

const areas = 'Yes. We cover Durban and all of KwaZulu-Natal, including Ballito, Pietermaritzburg, Port Shepstone, Ladysmith, Richards Bay and Newcastle, plus the Eastern Cape and Gauteng. Travel is quoted per event.';

export const servicePages: Record<string, ServicePage> = {
  'projector-screen-hire-durban': {
    title: 'Projector & Screen Hire Durban | Think Audio Visual',
    description: 'Data projectors, fastfold and daylight screens, laptops and video recording for conferences and events in Durban & KZN. Professional setup. Get a quote.',
    h1: 'Projector & Screen Hire in Durban',
    lead: 'Crisp, bright presentations for conferences, AGMs, launches and award evenings, set up and tested before your first guest arrives.',
    serviceType: 'Projector and screen hire',
    includedHeading: 'Presentations that just work',
    includedLead: 'Every booking includes delivery, setup, focus and alignment, a full test run with your slides and videos, and strike at the end.',
    footnote: 'Playing videos with sound? Pair it with our sound hire',
    side: { src: img.conferences, alt: 'Conference hall with three large screens and a speaker at a lectern' },
    packagesHeading: 'AV packages',
    packages: [
      { name: 'Boardroom & Training', spec: 'Up to 50 guests', items: ['Data projector', 'Tripod or fastfold screen', 'Presentation laptop + clicker', 'All cabling'] },
      { name: 'Conference & AGM', spec: '50–300 guests', items: ['High-brightness projectors', 'Fastfold screens', 'Laptop & presentation aids', 'Technician on site'] },
      { name: 'Gala & Launch', spec: '300+ guests', items: ['Large daylight / fastfold screens', 'Dual-screen projection', 'Video playback & projection', 'Event video recording'] },
    ],
    stepsHeading: 'From enquiry to final slide',
    steps: ['Enquire', 'Venue check', 'Setup & test run', 'Your event', 'Strike'],
    band: { src: real.gala, alt: 'Gala dinner with two presentation screens set up by Think AV', line: 'Every slide, every seat, clear' },
    faqHeading: 'Projector & screen questions',
    faqs: [
      { q: 'Do you supply a technician?', a: 'Yes. We set up, test and stay on hand to run your slides and videos, so your presenters can focus on presenting.' },
      { q: 'What size screen do I need?', a: 'It depends on the room and guest count. Tell us the venue and number of guests and we will recommend the screen size and projector brightness.' },
      { q: 'Can you play videos with sound?', a: 'Yes. We connect your laptop or video to a sound system so everyone hears it clearly. Most clients combine screens with our sound hire.' },
      { q: 'Can you record our event?', a: 'Yes, we offer video recording so you have a copy of the talks or ceremony after the event.' },
      { q: 'Do you work outside Durban?', a: areas },
    ],
  },
  'stage-hire-durban': {
    title: 'Stage & Podium Hire Durban | Think Audio Visual',
    description: 'Performance, fashion-show and main-table stages plus podiums for events across Durban & KZN. Safe, professional setup. Request a quote.',
    h1: 'Stage & Podium Hire in Durban',
    lead: 'Solid, safe staging that lifts your speakers, performers and main table into the spotlight.',
    serviceType: 'Stage and podium hire',
    includedHeading: 'Staging built for your venue',
    includedLead: 'Every booking includes delivery, a stage built to fit your venue, safe access steps, a level check before your event and strike at the end.',
    footnote: 'Make it shine: pair your stage with our event lighting',
    side: { src: real.outdoorStage, alt: 'Outdoor stage with steps built by Think AV by the Durban harbour' },
    packagesHeading: 'Staging packages',
    packages: [
      { name: 'Speech & Podium', spec: 'Ceremonies & AGMs', items: ['Podium / lectern', 'Podium raising', 'Safe access steps', 'Add a mic from our sound hire'] },
      { name: 'Main Table', spec: 'Weddings & galas', items: ['Main table stage sized to your table', 'Safe access steps', 'Podium for speeches', 'Optional uplighting'] },
      { name: 'Performance & Fashion', spec: 'Shows & concerts', items: ['Performance stage', 'Fashion show runway', 'Safe access steps', 'Stage lighting add-on'] },
    ],
    stepsHeading: 'From enquiry to curtain call',
    steps: ['Enquire', 'Venue check', 'Build & level', 'Your event', 'Strike'],
    band: { src: real.runway, alt: 'Fashion show runway stage built by Think AV', line: 'A stage that puts you in the spotlight' },
    faqHeading: 'Stage hire questions',
    faqs: [
      { q: 'What sizes of stage do you have?', a: 'Our staging is modular, so we build it to fit your venue and event, from a small podium riser to a full performance stage or fashion runway. Send us the room size and what will happen on stage.' },
      { q: 'How early do you set up?', a: 'We arrive well before your guests so the stage is built, checked and ready. We agree the setup time with your venue in advance.' },
      { q: 'Is the staging safe?', a: 'Yes. Every stage is levelled and checked before use, with steps for safe access on and off.' },
      { q: 'Can you supply lighting and sound for the stage too?', a: 'Yes. Most clients combine staging with our sound and lighting, so one team handles the whole setup.' },
      { q: 'Do you work outside Durban?', a: areas },
    ],
  },
  'event-lighting-hire-durban': {
    title: 'Event Lighting & Uplighting Hire Durban | Think Audio Visual',
    description: 'Stage lights, moving heads, uplighting, décor and disco lights to transform your venue in Durban & KZN. See our work and get a quote.',
    h1: 'Event Lighting Hire in Durban',
    lead: 'Moving heads, washes and uplighting that turn any hall into a venue.',
    serviceType: 'Event lighting hire',
    includedHeading: 'Lighting that sets the mood',
    includedLead: 'Every booking includes delivery, rigging, colours set to your theme, a focus check before your guests arrive and strike at the end.',
    footnote: 'Lighting a stage? Pair it with our stage hire',
    side: { src: img.live, alt: 'Concert stage with violet and white lighting over a drum kit' },
    packagesHeading: 'Lighting packages',
    packages: [
      { name: 'Décor & Uplighting', spec: 'Venue styling', items: ['Uplighters in your theme colours', 'Décor lights', 'Soft room wash', 'Set up before guests arrive'] },
      { name: 'Wedding & Party', spec: '100–300 guests', items: ['Uplighting around the room', 'Dance-floor & disco lights', 'Moving heads', 'Main table highlight'] },
      { name: 'Stage & Concert', spec: 'Shows & live music', items: ['Stage wash lights', 'Moving heads', 'Truss-mounted fixtures', 'Lighting operator on request'] },
    ],
    stepsHeading: 'From enquiry to lights down',
    steps: ['Enquire', 'Venue check', 'Rig & focus', 'Your event', 'Strike'],
    band: { src: real.beams, alt: 'Light beams at a gala event lit by Think AV', line: 'Turn any hall into a venue' },
    faqHeading: 'Lighting hire questions',
    faqs: [
      { q: 'Can you match our theme colours?', a: 'Yes. Our uplighters and washes can be set to almost any colour, so the room matches your décor or brand.' },
      { q: 'What does the venue need to provide?', a: 'Usually just access to power near where the lights go. We check this with your venue before the day.' },
      { q: 'Can the lights change during the event?', a: 'Yes. Moving heads and stage lights can change for the entrance, speeches and dance floor. Ask us about an operator for the night.' },
      { q: 'Can you light the stage and the dance floor?', a: 'Yes. We light the stage, main table, room and dance floor as one design, and can supply the sound and staging too.' },
      { q: 'Do you work outside Durban?', a: areas },
    ],
  },
};
