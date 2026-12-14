// Business categories -> sub-categories -> review keywords (services). Each sub-category is "Name|kind|kw1;kw2;..."
// "kind" picks the wording family in review-parts.js. Keywords are what customers can tap on the review page,
// and the review draft is built around the ones they select. Edit freely: owners can still add their own keywords.
const RAW = [
  ['Healthcare & Medical', [
    'Dental Clinic|health|Root canal;Teeth whitening;Teeth cleaning;Braces & aligners;Dental implants;Routine checkup;Painless treatment;Clinic hygiene',
    'Dermatology / Skin Clinic|health|Laser skin treatment;Acne treatment;Hair fall treatment;Pigmentation care;Skin consultation;Doctor guidance;Clinic hygiene',
    'Eye Hospital|health|Eye checkup;Cataract surgery;Spectacles & lenses;Doctor explanation;Appointment process;Staff behaviour;Cleanliness',
    'Physiotherapy Center|health|Post-surgery rehab;Back & neck pain therapy;Exercise guidance;Sports injury care;Therapist attention;Clean facilities',
    'Diagnostic Lab|health|Blood tests;Ultrasound;X-ray & scans;Home sample collection;Report delivery time;Waiting time;Staff behaviour',
    'Ayurvedic / Homeopathic Clinic|health|Consultation;Herbal medicines;Panchakarma;Personalised guidance;Doctor patience;Clinic hygiene',
    'Pharmacy|health|Medicine availability;Home medicine delivery;Staff guidance;Fair billing;Quick service;Late hours',
    'General Hospital / Clinic|health|OPD consultation;Emergency care;Nursing staff;Cleanliness;Billing process;Doctor behaviour',
  ]],
  ['Digital, IT & Marketing', [
    'Digital Marketing Agency|pro|Social media management;Meta & Google Ads;SEO ranking;Content creation;Lead generation;Branding;Monthly reporting',
    'Web Designer|pro|Website development;Responsive design;E-commerce website;Landing pages;Website maintenance;On-time delivery',
    'Software Company|pro|Custom software;Mobile app development;CRM / ERP;WhatsApp automation;Support after delivery;Project communication',
    'SEO Agency|pro|SEO ranking;Local SEO;Google Business profile;Keyword research;Monthly reporting;Communication',
    'Advertising Agency|pro|Branding;Creative design;Outdoor advertising;Campaign planning;Social media ads;Logo design',
    'Video Production Service|pro|Video editing;Reels & shorts;Corporate videos;Product shoots;Drone shoot;Animation;Quick delivery',
  ]],
  ['Food, Dining & Hospitality', [
    'Multi-Cuisine Restaurant|food|Dine-in experience;Food quality & taste;Service speed;Ambience;Value for money;Home delivery;Family seating;Cleanliness',
    'Cafe / Coffee Shop|food|Coffee;Snacks;Cozy ambience;Desserts;Quick service;Seating comfort;Cleanliness',
    'Bakery|food|Birthday cakes;Custom cakes;Fresh bread;Pastries;Cookies;Eggless options;Packaging',
    'Cloud Kitchen|food|Home delivery;Delivery speed;Food packaging;Taste;Portion size;Hygiene;Value for money',
    'Sweet Shop (Mithai)|food|Fresh sweets;Dry fruit sweets;Festive gift boxes;Namkeen & snacks;Bulk orders;Taste & freshness',
    'Catering Service|food|Wedding catering;Party catering;Menu variety;On-time service;Hygiene;Staff behaviour;Taste',
    'Hotel / Resort|hospitality|Room cleanliness;Hospitality;Check-in process;Hotel food;Location;Value for money;Staff behaviour;Comfortable stay',
    'Street Food / Fast Food|food|Taste;Quick service;Hygiene;Fresh ingredients;Value for money;Takeaway',
    'Ice Cream & Juice Parlour|food|Fresh juices;Ice cream flavours;Shakes;Hygiene;Quick service;Value for money',
  ]],
  ['Retail, Fashion & Jewelry', [
    'Clothing Store|fashion|Latest designs;Fabric quality;Size availability;Trial rooms;Affordable pricing;Kids wear;Menswear;Exchange policy',
    'Jewelry Store|jewellery|Gold jewellery;Diamond jewellery;Silver jewellery;Custom jewelry making;Gold/diamond purity;Hallmarked jewellery;Latest designs;Transparent billing',
    'Saree & Ethnic Wear Shop|fashion|Sarees;Lehenga collection;Bridal wear;Kurtis & suits;Fabric quality;Latest designs;Wedding collection',
    'Footwear Store|fashion|Comfortable footwear;Latest designs;Size availability;Kids footwear;Branded footwear;Pricing',
    'Electronics & Mobile Shop|retail|Latest mobiles;Mobile accessories;Home appliances;After-sales support;Warranty & service;Exchange policy;Pricing',
    'Optical Store|retail|Eye test;Frames;Lenses;Contact lenses;Sunglasses;Fitting & adjustment',
    'Gift Shop|retail|Gift items;Gift wrapping;Custom gifts;Festive collection;Return gifts;Variety',
    'Grocery / Supermarket|retail|Fresh vegetables & fruits;Daily essentials;Home delivery;Fair pricing;Wide variety;Billing speed',
  ]],
  ['Beauty, Salon & Wellness', [
    'Hair Salon|beauty|Haircut & styling;Hair colour;Hair spa;Keratin treatment;Beard grooming;Kids haircut;Hygiene;Staff skill',
    'Beauty Parlour|beauty|Facial & cleanup;Waxing;Threading;Bridal makeover;Manicure & pedicure;Hair spa;Hygiene',
    'Spa & Massage Center|beauty|Deep tissue massage;Relaxation massage;Aromatherapy;Body spa;Ambience;Therapist skill;Hygiene',
    'Nail Art Studio|beauty|Nail art;Gel nails;Nail extensions;Manicure;Design variety;Hygiene',
    'Bridal Makeup Artist|beauty|Bridal makeover;HD makeup;Engagement & party makeup;Hairstyling;Saree draping;On-time arrival',
    'Gym / Fitness Center|fitness|Personal training;Weight loss programs;Cardio & strength;Trainer guidance;Equipment quality;Clean facilities;Diet guidance;Timings',
    'Yoga Studio|fitness|Yoga classes;Meditation;Weight loss yoga;Trainer guidance;Calm environment;Batch timings',
  ]],
  ['Real Estate & Home Improvement', [
    'Real Estate Agency|pro|Property consultation;Site visits;Rental properties;Documentation help;Honest guidance;Timely response',
    'Interior Designer|pro|3D interior design;Turnkey renovation;Space planning;Modular design;Material quality;Timely project handover',
    'Architect|pro|Architectural design;Planning & drawings;Vastu guidance;3D elevation;Approvals support;Communication',
    'Civil Contractor|pro|Construction work;Renovation work;Quality of work;Timely completion;Site supervision;Transparent costing',
    'Furniture Store|retail|Custom furniture;Sofas & beds;Wardrobes;Quality of wood;Delivery & installation;Pricing',
    'Modular Kitchen Studio|pro|Modular kitchen design;Material quality;Installation;Design consultation;Timely delivery;After-sales service',
    'Hardware & Sanitary Store|retail|Plumbing fittings;Electrical fittings;Sanitaryware;Tiles;Paint & hardware;Product availability;Pricing',
  ]],
  ['Professional & Financial Services', [
    'Chartered Accountant (CA)|pro|GST filing;ITR filing;Audit services;Company registration;Accounting & bookkeeping;Tax planning;Timely response',
    'Law Firm / Advocate|pro|Legal consultation;Legal drafting;Property documents;Court matters;Clear guidance;Communication',
    'Insurance Agent|pro|Health insurance;Life insurance;Claim support;Policy guidance;Motor insurance;Renewal reminders',
    'Tax Consultant|pro|Income tax filing;GST returns;Tax planning;TDS compliance;Notice handling;Timely response',
    'Investment Advisor|pro|Mutual fund planning;SIP guidance;Financial planning;Retirement planning;Clear explanation;Honest advice',
    'Immigration / Visa Consultant|pro|Visa processing;Documentation help;Study visa;Tourist visa;Interview guidance;Timely updates',
  ]],
  ['Education & Training', [
    'Coaching Center|education|Exam preparation;NEET / JEE coaching;Faculty quality;Study material;Doubt clearing;Test series;Student results',
    'Preschool / Daycare|education|Child care;Activities & play;Safe environment;Caring teachers;Parent communication;Cleanliness',
    'Computer Training Institute|education|Coding courses;IT courses;Practical training;Placement support;Faculty guidance;Certification',
    'Spoken English Classes|education|Spoken English;IELTS coaching;Grammar & vocabulary;Speaking practice;Batch timings;Faculty guidance',
    'Music & Dance Academy|education|Dance classes;Music lessons;Guitar & keyboard;Performance practice;Instructor guidance;Friendly environment',
    'Overseas Education Consultant|education|Study abroad guidance;University selection;Visa support;IELTS guidance;Documentation help;Scholarship guidance',
    'School / Tuition Classes|education|Teaching quality;Discipline;Individual attention;Study material;Campus facilities;Parent communication',
  ]],
  ['Automotive & Transport', [
    'Car Repair & Service Center|auto|Periodic car servicing;Denting & painting;AC repair;Wheel alignment;Pickup & drop;Transparent billing;Quality of parts',
    'Two-Wheeler Showroom|auto|New bikes & scooters;Test ride;Finance support;Service centre;Documentation;Staff guidance',
    'Car Detailing & Washing|auto|Ceramic coating;Interior cleaning;Car polishing;Exterior wash;Quick service;Fair pricing',
    'Tire & Battery Shop|auto|Tyre replacement;Battery replacement;Wheel alignment;Wheel balancing;Quick service;Fair pricing',
    'Driving School|auto|Driving lessons;Instructor patience;License assistance;Car & bike training;Flexible timings',
    'Travel Agency|hospitality|Tour packages;Flight & hotel booking;Visa assistance;Itinerary planning;Group tours;Customer support',
    'Packers & Movers|auto|Safe household shifting;Packing quality;On-time delivery;Careful handling;Transparent charges;Local & outstation moves',
  ]],
  ['Events, Media & Manufacturing', [
    'Event Management Company|hospitality|Corporate events;Birthday parties;Stage & decoration;Planning & coordination;On-time setup;Team behaviour',
    'Wedding Planner|hospitality|Wedding planning;Wedding decoration;Venue & catering coordination;Mehndi & sangeet;Budget handling;Smooth coordination',
    'Photography Studio|pro|Candid photography;Pre-wedding shoot;Wedding photography;Product shoot;Photo editing;Album design;On-time delivery',
    'Printing Press|pro|Visiting cards & brochures;Flex & banners;Packaging printing;Quick turnaround;Print quality;Bulk orders',
    'Textile Manufacturer|pro|Bulk fabric supply;Fabric quality;Custom fabric;Timely delivery;Fair pricing;Sampling',
    'Diamond / Packaging Manufacturer|pro|Custom packaging boxes;Bulk orders;Quality finish;Timely delivery;Sampling;Fair pricing',
  ]],
  ['Home Services & Repairs', [
    'AC & Appliance Repair|auto|AC service;Refrigerator repair;Washing machine repair;Quick visit;Transparent charges;Skilled technician',
    'Plumber / Electrician|auto|Plumbing work;Electrical work;Quick visit;Clean work;Fair charges;Skilled technician',
    'Cleaning & Pest Control|auto|Home deep cleaning;Pest control;Sofa & carpet cleaning;Office cleaning;Trained staff;Timely service',
    'Laundry & Dry Cleaning|auto|Dry cleaning;Ironing;Pickup & delivery;Quick turnaround;Garment care;Fair pricing',
    'CCTV & Security|auto|CCTV installation;Security systems;Smart door locks;After-sales support;Clean installation;Timely service',
    'Mobile & Laptop Repair|auto|Screen replacement;Battery replacement;Laptop repair;Quick repair;Fair pricing;Staff guidance',
  ]],
  ['Pet Care', [
    'Pet Clinic|health|Vet consultation;Vaccination;Pet checkup;Caring staff;Clean clinic;Doctor guidance',
    'Pet Grooming|beauty|Pet grooming;Bathing;Pet haircut;Gentle handling;Hygiene;Staff behaviour',
    'Pet Shop|retail|Pet food;Pet accessories;Pet toys;Helpful guidance;Variety;Fair pricing',
  ]],
];

export const MAINS = RAW.map(([name, subs]) => ({
  name,
  subs: subs.map((s) => { const [n, k, kw] = s.split('|'); return { n, k, kw: kw.split(';') }; }),
}));

const SUBS = MAINS.flatMap((m) => m.subs.map((s) => ({ ...s, main: m.name })));
const find = (name) => SUBS.find((s) => s.n.toLowerCase() === String(name || '').trim().toLowerCase());

export const subKind = (name) => (find(name) || {}).k || '';
export const mainOf = (name) => (find(name) || {}).main || '';
export const allSubs = () => SUBS;

// Keywords for the selected business types (deduplicated, in order). Empty if none of the types is in the list.
export function keywordsFor(types) {
  const out = [], seen = {};
  (types || []).forEach((t) => { const s = find(t); if (s) s.kw.forEach((k) => { if (!seen[k.toLowerCase()]) { seen[k.toLowerCase()] = 1; out.push(k); } }); });
  return out;
}
