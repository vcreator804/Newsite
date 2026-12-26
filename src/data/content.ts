import { ServiceCategory, ServiceFormat, Testimonial, FaqItem } from '../types';

export interface KarachiLocation {
  id: string;
  name: string;
  type: string;
  dispatchTime: string;
  description: string;
  hotspots: string[];
  popularFor: string;
}

export interface WhyExplorePoint {
  number: string;
  title: string;
  description: string;
}

export interface KarachiAreaItem {
  number: number;
  title: string;
  shortName: string;
  description: string;
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'vip-escorts',
    title: 'Explore VIP Escorts in Karachi',
    subtitle: 'Organized Profiles & Companionship Categories',
    description: 'Karachi has a diverse adult entertainment landscape, with different preferences and companionship categories attracting interest from visitors. Explore available adult profiles and their general descriptions in an organized, easy-to-browse format before making your own decisions.',
    linkText: 'Explore VIP Escorts in Karachi →',
    badge: 'VIP Listings',
    image: '/images/WhatsApp%20Image%202026-09-14%20at%2011.01.52%20PM.jpeg'
  },
  {
    id: 'call-girls',
    title: 'Discover Karachi Call Girls & Adult Companionship Listings',
    subtitle: 'Clear Expectations & Consenting Adults',
    description: 'A dedicated place to browse adult profile information covering Karachi call girls, VIP escorts Karachi, female companionship, and adult entertainment listings. We encourage respectful communication, clear expectations, and prioritizing privacy and consent in every interaction.',
    linkText: 'View Call Girls Listings →',
    badge: 'Adult Directory',
    image: '/images/WhatsApp%20Image%202026-09-14%20at%2011.01.53%20PM%20(2).jpeg'
  },
  {
    id: 'karachi-nightlife',
    title: 'Karachi Nightlife – Discover the City After Sunset',
    subtitle: 'Restaurants, Cafés & Coastal Evening Destinations',
    description: 'Karachi has a distinctive evening atmosphere, with restaurants, cafés, shopping centers, hotels, and coastal destinations attracting visitors year-round. From the waterfront of Clifton to the lively streets of DHA, PECHS, and Tariq Road, explore the city’s metropolitan lifestyle after dark.',
    linkText: 'Explore Karachi Areas →',
    badge: 'After Sunset',
    image: '/images/WhatsApp%20Image%202026-09-14%20at%2011.01.53%20PM%20(1).jpeg'
  },
  {
    id: 'luxury-hotels',
    title: 'Karachi Luxury Hotels & Premium Hospitality',
    subtitle: 'Shahrah-e-Faisal, DHA & Clifton Accommodations',
    description: 'Serving business travelers, tourists, and local visitors from premium hotels near Shahrah-e-Faisal to coastal hospitality destinations around Clifton. Before making accommodation arrangements, please check current hotel policies, availability, identification requirements, and guest rules directly with the property.',
    linkText: 'View Hotel Coverage →',
    badge: 'Hospitality Guide',
    image: '/images/WhatsApp%20Image%202026-09-14%20at%2011.01.53%20PM.jpeg'
  }
];

export const serviceFormats: ServiceFormat[] = [
  {
    id: 'in-call',
    title: 'In-Call Listings in Karachi',
    description: 'Explore adult companionship listings covering residential surroundings in DHA Phases 2, 5, 6, and 8 as well as Clifton Blocks 2, 4, 5, and 8.',
    highlights: ['Private & discreet browsing', 'Respectful communication', 'Clear expectations upfront', 'Consenting adults only'],
    recommendedFor: 'Visitors seeking organized neighborhood information',
    icon: 'Building'
  },
  {
    id: 'hotel-hospitality',
    title: 'Karachi Hotels & Hospitality Destinations',
    description: 'Discover popular hotel districts around Shahrah-e-Faisal, Clifton, and DHA. Always confirm hotel guest policies and identification requirements directly with the property.',
    highlights: ['Shahrah-e-Faisal business hotels', 'Clifton coastal destinations', 'DHA hospitality facilities', 'Direct property policy check'],
    recommendedFor: 'Business travelers and visiting guests',
    icon: 'Hotel'
  }
];

export const whyExplorePoints: WhyExplorePoint[] = [
  {
    number: '01',
    title: 'Organized VIP Adult Profiles',
    description: 'Explore available adult profile descriptions through an organized browsing experience. Learn about different profile categories, general preferences, and relevant information before making further inquiries.'
  },
  {
    number: '02',
    title: 'Popular Karachi Locations',
    description: 'Discover information about recognized neighborhoods including DHA, Clifton, Gulshan-e-Iqbal, Gulistan-e-Johar, PECHS, and Bahadurabad—covering commercial streets, hotels, and nearby destinations.'
  },
  {
    number: '03',
    title: 'Easy Website Navigation',
    description: 'Designed to make browsing straightforward and convenient. Explore adult companionship categories, profile information, location guides, and nightlife content without unnecessary complications.'
  },
  {
    number: '04',
    title: 'Privacy Awareness',
    description: 'Personal privacy is essential when exploring adult companionship information. We encourage visitors to protect personal details, avoid sharing unnecessary sensitive information, and communicate through appropriate channels.'
  },
  {
    number: '05',
    title: 'Karachi Hotels & Hospitality Information',
    description: 'Discover Karachi’s hospitality environment, including popular hotel districts, restaurants, commercial destinations, and accommodation facilities around DHA, Clifton, and Shahrah-e-Faisal.'
  },
  {
    number: '06',
    title: 'Responsible Communication',
    description: 'Clear communication helps establish mutual understanding and appropriate expectations. We encourage respectful conversations, personal boundaries, informed agreement, and interactions between consenting adults.'
  },
  {
    number: '07',
    title: 'Different Companionship Categories',
    description: 'Explore diverse adult profile categories and general companionship preferences through available listings. Organized descriptions help visitors understand every section clearly.'
  },
  {
    number: '08',
    title: 'Local Area Guides',
    description: 'Learn more about Karachi’s residential and commercial neighborhoods through dedicated location information covering popular markets, shopping streets, restaurants, hotels, and landmarks.'
  },
  {
    number: '09',
    title: 'Convenient Information Access',
    description: 'Find relevant details about VIP Karachi escorts, adult profile listings, Karachi nightlife, and popular destinations in one organized place tailored to your interests.'
  },
  {
    number: '10',
    title: 'Clear Profile Information',
    description: 'Profile descriptions communicate relevant details clearly and responsibly. Review available information carefully, ask appropriate questions, and establish expectations beforehand.'
  },
  {
    number: '11',
    title: 'Explore Karachi Nightlife',
    description: 'Discover the city’s evening atmosphere through information about restaurants, cafés, shopping destinations, coastal attractions, and hospitality facilities across popular neighborhoods.'
  },
  {
    number: '12',
    title: 'Respectful Adult Environment',
    description: 'We emphasize personal dignity, privacy, and mutual consent. Every interaction should involve consenting adults, respect individual boundaries, and follow applicable laws.'
  }
];

export const karachiLocations: KarachiLocation[] = [
  {
    id: 'dha',
    name: 'Escorts in DHA Karachi',
    type: 'Premium Residential & Commercial',
    dispatchTime: 'Phases 2, 5, 6 & 8',
    description: 'Defence Housing Authority is one of Karachi’s most recognized residential and commercial areas, known for modern infrastructure, shopping centers, restaurants, cafés, and premium hospitality facilities.',
    hotspots: ['DHA Phase 2', 'DHA Phase 5', 'DHA Phase 6', 'DHA Phase 8'],
    popularFor: 'Modern urban atmosphere & dining'
  },
  {
    id: 'clifton',
    name: 'Escorts in Clifton Karachi',
    type: 'Coastal Attractions & Hospitality',
    dispatchTime: 'Blocks 2, 4, 5 & 8',
    description: 'Associated with Karachi’s modern lifestyle, restaurants, shopping malls, and coastal attractions including Sea View and Dolmen Mall Clifton, with convenient links to DHA and Bath Island.',
    hotspots: ['Sea View', 'Dolmen Mall Clifton', 'Bath Island', 'Clifton Blocks 2, 4, 5, 8'],
    popularFor: 'Coastal dining & hospitality'
  },
  {
    id: 'gulshan-e-iqbal',
    name: 'Escorts in Gulshan-e-Iqbal',
    type: 'Major Eastern Locality',
    dispatchTime: 'Central East Hub',
    description: 'A familiar eastern neighborhood featuring shopping markets, restaurants, educational institutions, and hospitals, with convenient road connections to important commercial destinations.',
    hotspots: ['University Road', 'NIPA', 'Hassan Square', 'Civic Centre'],
    popularFor: 'Markets & easy road links'
  },
  {
    id: 'gulistan-e-johar',
    name: 'Escorts in Gulistan-e-Johar',
    type: 'Residential Blocks & Markets',
    dispatchTime: 'East Karachi',
    description: 'A well-known residential neighborhood with apartment buildings, housing communities, shopping markets, and restaurants, linked via Rashid Minhas Road and University Road.',
    hotspots: ['Rashid Minhas Road', 'Safoora Chowrangi', 'University Road', 'Residential Blocks'],
    popularFor: 'Apartments & local commercial streets'
  },
  {
    id: 'pechs',
    name: 'Escorts in PECHS Karachi',
    type: 'Central Commercial & Residential',
    dispatchTime: 'Central Karachi',
    description: 'Recognized central destination featuring residential communities, shopping streets, restaurants, and business establishments with convenient access to Tariq Road and Shahrah-e-Faisal.',
    hotspots: ['Tariq Road', 'Shahrah-e-Faisal', 'Local Markets', 'Central Blocks'],
    popularFor: 'Shopping & central connectivity'
  },
  {
    id: 'bahadurabad',
    name: 'Escorts in Bahadurabad',
    type: 'Food Streets & Shopping Hub',
    dispatchTime: 'Central Karachi',
    description: 'A popular location known for lively restaurants, food streets, shopping facilities, and busy commercial surroundings centered around Bahadurabad Chowrangi.',
    hotspots: ['Bahadurabad Chowrangi', 'Food Streets', 'Shopping Centers', 'Nearby PECHS'],
    popularFor: 'Dining & bustling evenings'
  }
];

export const karachi25Areas: KarachiAreaItem[] = [
  { number: 1, title: 'Escorts in DHA Karachi', shortName: 'DHA Karachi', description: 'Famous for premium residential communities, modern shopping centers, restaurants, cafés, and luxury hospitality destinations across Phase 2, Phase 5, Phase 6, and Phase 8.' },
  { number: 2, title: 'Escorts in Clifton Karachi', shortName: 'Clifton Karachi', description: 'Featuring Sea View, Dolmen Mall, restaurants, cafés, popular residential blocks, coastal surroundings, and nearby hospitality facilities.' },
  { number: 3, title: 'Escorts in Gulshan-e-Iqbal Karachi', shortName: 'Gulshan-e-Iqbal', description: 'A combination of residential communities, shopping markets, educational institutions, and restaurants around University Road, NIPA, Hassan Square, and Civic Centre.' },
  { number: 4, title: 'Escorts in Gulistan-e-Johar Karachi', shortName: 'Gulistan-e-Johar', description: 'Known for residential blocks, apartment buildings, commercial markets, and local restaurants near Rashid Minhas Road and Safoora Chowrangi.' },
  { number: 5, title: 'Escorts in Bahadurabad Karachi', shortName: 'Bahadurabad', description: 'A popular commercial destination featuring restaurants, food streets, shopping facilities, and its familiar chowrangi connecting central Karachi.' },
  { number: 6, title: 'Escorts in Saddar Karachi', shortName: 'Saddar Karachi', description: 'One of Karachi’s historic commercial districts known for traditional markets, shopping streets, heritage buildings, Empress Market, and established hotels.' },
  { number: 7, title: 'Escorts in North Nazimabad Karachi', shortName: 'North Nazimabad', description: 'Well-established residential locality with shopping centers, restaurants, hospitals, Hyderi Market, and surrounding residential blocks.' },
  { number: 8, title: 'Escorts in Shahrah-e-Faisal Karachi', shortName: 'Shahrah-e-Faisal', description: 'A major business and transportation corridor surrounded by hotels, corporate offices, and restaurants near Nursery, FTC, and Karsaz.' },
  { number: 9, title: 'Escorts in PECHS Karachi', shortName: 'PECHS Karachi', description: 'Residential and commercial neighborhood with shopping streets, cafés, and convenient links to Tariq Road, Bahadurabad, and Shahrah-e-Faisal.' },
  { number: 10, title: 'Escorts in Gulberg Karachi', shortName: 'Gulberg Karachi', description: 'Recognized northern Karachi district featuring local markets, commercial streets, restaurants, and connections to Federal B Area and North Nazimabad.' },
  { number: 11, title: 'Escorts in Malir Karachi', shortName: 'Malir Karachi', description: 'Established district with residential communities, traditional markets, and restaurants across Malir City, Saudabad, and Malir Cantt.' },
  { number: 12, title: 'Escorts in Korangi Karachi', shortName: 'Korangi Karachi', description: 'Major residential, commercial, and industrial district with local shopping markets, Korangi Crossing, and business establishments.' },
  { number: 13, title: 'Escorts in Landhi Karachi', shortName: 'Landhi Karachi', description: 'Well-known eastern locality featuring residential sectors, neighborhood shopping streets, local restaurants, and links to Korangi and Malir.' },
  { number: 14, title: 'Escorts in Federal B Area Karachi', shortName: 'Federal B Area', description: 'Established residential neighborhood with organized blocks, markets, and restaurants near Gulberg, Azizabad, and North Nazimabad.' },
  { number: 15, title: 'Escorts in Model Colony Karachi', shortName: 'Model Colony', description: 'Residential neighborhood in Malir district offering local markets, restaurants, shopping facilities, and easy links to Shah Faisal Colony.' },
  { number: 16, title: 'Escorts in Tariq Road Karachi', shortName: 'Tariq Road', description: 'One of Karachi’s busiest shopping destinations, famous for fashion outlets, clothing stores, restaurants, and nearby PECHS commercial streets.' },
  { number: 17, title: 'Escorts in Karsaz Karachi', shortName: 'Karsaz Karachi', description: 'Recognized locality near Shahrah-e-Faisal with convenient access to residential communities, restaurants, and business centers.' },
  { number: 18, title: 'Escorts in Scheme 33 Karachi', shortName: 'Scheme 33', description: 'Large residential area featuring housing societies, apartment developments, shopping facilities, and access to Safoora Chowrangi and Gulshan-e-Iqbal.' },
  { number: 19, title: 'Escorts in Gulshan-e-Maymar Karachi', shortName: 'Gulshan-e-Maymar', description: 'Planned residential community with organized housing developments, parks, shopping markets, and a quieter neighborhood environment.' },
  { number: 20, title: 'Escorts in Kemari Karachi', shortName: 'Kemari Karachi', description: 'Historic port-side district with a distinctive maritime atmosphere, traditional markets, local restaurants, and waterfront surroundings.' },
  { number: 21, title: 'Escorts in Manzoor Colony Karachi', shortName: 'Manzoor Colony', description: 'Established residential locality with neighborhood markets, restaurants, small businesses, and convenient southern Karachi connections.' },
  { number: 22, title: 'Escorts in Baloch Colony Karachi', shortName: 'Baloch Colony', description: 'Recognized residential area near important roads with local markets, restaurants, and links to Shahrah-e-Faisal and PECHS.' },
  { number: 23, title: 'Escorts in Shah Faisal Colony Karachi', shortName: 'Shah Faisal Colony', description: 'Popular eastern neighborhood featuring shopping markets, restaurants, residential blocks, and connections to Model Colony and Malir.' },
  { number: 24, title: 'Escorts in Azizabad Karachi', shortName: 'Azizabad Karachi', description: 'Familiar northern locality offering access to local markets, restaurants, and links to Federal B Area and Gulberg.' },
  { number: 25, title: 'Escorts in Liaquatabad Karachi', shortName: 'Liaquatabad', description: 'Established commercial and residential district known for traditional shopping markets, food destinations, and links to Nazimabad and central Karachi.' }
];

export const clientReviews: Testimonial[] = [
  {
    id: '1',
    quote: 'Clean, organized layout with clear location details covering DHA and Clifton. Respectful and discreet experience from start to finish.',
    client: 'Anonymous Visitor',
    location: 'DHA Phase 6, Karachi',
    rating: 5
  },
  {
    id: '2',
    quote: 'Helpful neighborhood guides and easy browsing. Communication was prompt, polite, and privacy-focused.',
    client: 'Business Traveler',
    location: 'Clifton, Karachi',
    rating: 5
  },
  {
    id: '3',
    quote: 'Well-structured listings and clear information about Shahrah-e-Faisal and central Karachi hospitality areas.',
    client: 'Returning Guest',
    location: 'PECHS, Karachi',
    rating: 5
  }
];

export const faqs: FaqItem[] = [
  {
    question: 'What is VIP Karachi Escorts?',
    answer: 'VIP Karachi Escorts is an organized online platform introducing visitors to adult companionship listings, profile descriptions, popular Karachi neighborhoods, nightlife, and hospitality destinations—emphasizing privacy, respectful communication, and arrangements between consenting adults.',
    category: 'About'
  },
  {
    question: 'Which Karachi areas are covered in your location guides?',
    answer: 'We cover 25 popular areas of Karachi including DHA (Phase 2, 5, 6, 8), Clifton (Blocks 2, 4, 5, 8), Gulshan-e-Iqbal, Gulistan-e-Johar, PECHS, Bahadurabad, Saddar, North Nazimabad, Shahrah-e-Faisal, Tariq Road, Malir, Korangi, Federal B Area, Karsaz, Scheme 33, and more.',
    category: 'Locations'
  },
  {
    question: 'What should I keep in mind regarding privacy and respectful communication?',
    answer: 'Protect your personal details, avoid sharing unnecessary sensitive information, communicate respectfully, establish clear expectations beforehand, and ensure all interactions involve consenting adults and comply with applicable laws.',
    category: 'Privacy'
  },
  {
    question: 'What should visitors check before booking a hotel in Karachi?',
    answer: 'Before making accommodation arrangements around DHA, Clifton, or Shahrah-e-Faisal, visitors should check current hotel policies, availability, identification requirements, and applicable guest rules directly with the property.',
    category: 'Hospitality'
  },
  {
    question: 'Can I explore Karachi nightlife information here as well?',
    answer: 'Yes. We introduce Karachi’s evening atmosphere—including restaurants, cafés, shopping centers, hotels, and coastal destinations across Clifton, DHA, PECHS, Bahadurabad, and Tariq Road.',
    category: 'Nightlife'
  },
  {
    question: 'How can I make an inquiry discreetly?',
    answer: 'You can browse profile descriptions and area guides directly on the site and reach out via WhatsApp or phone call for confidential inquiries and clear communication before making any decisions.',
    category: 'Inquiries'
  }
];

export const siteConfig = {
  name: 'VIP Karachi Escorts',
  tagline: 'VIP Karachi Escorts | No 1 Call Girls Karachi',
  phone: '+92 370 3464100',
  phoneDisplay: '0370 3464100',
  email: 'info@karachiescortvip.site',
  domain: 'karachiescortvip.site',
  canonicalUrl: 'https://karachiescortvip.site/',
  address: 'Karachi, Sindh – 75300, Pakistan',
  whatsappUrl: 'https://wa.me/923703464100?text=Hi%20VIP%20Karachi%20Escorts%2C%20I%20would%20like%20to%20inquire%20about%20companionship%20listings.',
  hours: '24 Hours / 7 Days a Week'
};
