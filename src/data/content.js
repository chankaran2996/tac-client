// ---------------------------------------------------------------------------
// TAC Studios — site content
// Edit this file to update text, contact details, schedule, prices, etc.
// NOTE: phone, email, address, instructor names, prices and stats below are
// PLACEHOLDERS — replace them with the studio's real details.
// ---------------------------------------------------------------------------

export const studio = {
  name: 'TAC Studios',
  tagline: 'Move. Express. Own the stage.',
  phone: '+91 98765 43210',
  whatsapp: '919876543210', // digits only, with country code
  email: 'hello@tacstudios.in',
  address: 'TAC Studios, 2nd Floor, Main Road, Chennai, Tamil Nadu',
  hours: [
    { days: 'Mon – Fri', time: '6:00 AM – 9:30 PM' },
    { days: 'Saturday', time: '7:00 AM – 8:00 PM' },
    { days: 'Sunday', time: '8:00 AM – 1:00 PM' },
  ],
  socials: [
    { label: 'Instagram', href: 'https://instagram.com/' },
    { label: 'YouTube', href: 'https://youtube.com/' },
    { label: 'Facebook', href: 'https://facebook.com/' },
  ],
};

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/classes', label: 'Classes' },
  { to: '/choreography', label: 'Choreography' },
  { to: '/schedule', label: 'Schedule' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export const danceStyles = [
  {
    id: 'bollywood',
    name: 'Bollywood',
    short: 'Drama, expression and big-screen energy.',
    description:
      'Bollywood blends classical grace, folk rhythm and modern moves into one high-energy, story-driven style. Learn the hooksteps from chart-topping songs, the facial expressions (abhinaya) that sell a performance, and the stamina to carry a full routine.',
    learn: ['Hookstep routines from trending songs', 'Expressions & storytelling', 'Hand gestures (mudras) with a modern twist', 'Stage formations for groups'],
    level: 'All levels',
    duration: '60 min',
    colors: ['#9a7bec', '#b9a2f6'], colorsDark: ['#ff4d2e', '#ffb800'],
    glyph: '✦',
  },
  {
    id: 'western',
    name: 'Western',
    short: 'Contemporary, jazz and freestyle fusion.',
    description:
      'Our Western programme covers contemporary, jazz-funk and lyrical styles. Build body control, flexibility and musicality while learning to move with clean lines, fluid transitions and real emotion.',
    learn: ['Contemporary floor work', 'Jazz-funk grooves', 'Turns, leaps & balance', 'Musicality and counts'],
    level: 'Beginner – Advanced',
    duration: '75 min',
    colors: ['#7b5ce0', '#b7a3f4'], colorsDark: ['#7b61ff', '#00c2ff'],
    glyph: '◆',
  },
  {
    id: 'hiphop',
    name: 'Hip Hop',
    short: 'Grooves, attitude and street culture.',
    description:
      'From old-school grooves to new-school choreography, our Hip Hop classes teach the foundations — bounce, rock, footwork — and the confidence to freestyle in a cypher. Popping, locking and krump workshops run every month.',
    learn: ['Bounce, rock & groove foundations', 'Popping & locking basics', 'Freestyle and cypher etiquette', 'Battle-ready choreography'],
    level: 'All levels',
    duration: '75 min',
    colors: ['#1a1a1f', '#6a4fd0'], colorsDark: ['#00e0a4', '#00a3ff'],
    glyph: '▲',
  },
  {
    id: 'folk',
    name: 'Folk',
    short: 'Roots, rhythm and celebration.',
    description:
      'Celebrate the traditions of India — Bhangra, Garba, Kuthu, Karagattam, Oyilattam and more. Folk classes are joyful, high-energy and perfect for festivals, school programmes and cultural events.',
    learn: ['Bhangra & Garba basics', 'Tamil folk — Kuthu, Oyilattam, Karagattam', 'Traditional props & formations', 'Festival performance pieces'],
    level: 'All ages',
    duration: '60 min',
    colors: ['#8b6cf0', '#d6c8fb'], colorsDark: ['#ffb800', '#ff5f8f'],
    glyph: '❖',
  },
  {
    id: 'tamilrap',
    name: 'Tamil Rap',
    short: 'Local beats, heavy bass, pure swag.',
    description:
      'Our signature style. Tamil Rap choreography fuses hip hop technique with the punch of Tamil independent music and kuthu energy. Sharp, rhythmic and made for reels, stages and battles.',
    learn: ['Kuthu-meets-hip-hop footwork', 'Sharp hits & accents on Tamil beats', 'Reel-ready short routines', 'Attitude, swag & stage presence'],
    level: 'Beginner – Advanced',
    duration: '60 min',
    colors: ['#1a1a1f', '#c084fc'], colorsDark: ['#ff2d55', '#7b61ff'],
    glyph: '●',
  },
  {
    id: 'custom',
    name: 'Custom Choreography',
    short: 'Your song. Your story. Our moves.',
    description:
      'Wedding sangeet, first dance, corporate show, school annual day or music video — we design choreography around your song, your skill level and your timeline, then train you until you own it.',
    learn: ['Song selection & mixing', 'Choreography built for your group', 'Rehearsal plan up to the big day', 'Formations, props & costume tips'],
    level: 'Any group size',
    duration: 'Flexible',
    colors: ['#4b3a9e', '#c4b2f5'], colorsDark: ['#f5f3ee', '#ff4d2e'],
    glyph: '✷',
  },
];

export const stats = [
  { value: 1200, suffix: '+', label: 'Students trained' },
  { value: 6, suffix: '', label: 'Dance styles' },
  { value: 250, suffix: '+', label: 'Events choreographed' },
  { value: 40, suffix: '+', label: 'Weekly classes' },
];

export const whyUs = [
  { title: 'Certified instructors', text: 'Trained performers and choreographers who teach with structure, patience and a lot of fun.', icon: '01' },
  { title: 'Every age welcome', text: 'Kids from 5 years, teens, adults and seniors — separate batches so everyone learns at their pace.', icon: '02' },
  { title: 'Stage opportunities', text: 'Annual showcase, competitions, reels and live events. You will not just learn — you will perform.', icon: '03' },
  { title: 'Flexible batches', text: 'Morning, evening and weekend batches. Missed a class? Make it up in another batch the same week.', icon: '04' },
  { title: 'Fitness built in', text: 'Every class is a full-body workout. Burn calories, build stamina and improve posture without the gym.', icon: '05' },
  { title: 'Spacious studio', text: 'Sprung floors, full-length mirrors, pro sound and air-conditioning built for serious dance.', icon: '06' },
];

export const testimonials = [
  { name: 'Priya R.', role: 'Bollywood student', quote: 'I joined with zero dance experience. Six months later I performed at my cousin’s sangeet and everyone asked where I learned. TAC changed my confidence completely.' },
  { name: 'Arjun K.', role: 'Hip Hop & Tamil Rap', quote: 'The Tamil Rap batch is unreal. The energy, the choreography, the reels we shoot — this is the best part of my week.' },
  { name: 'Meena & Karthik', role: 'Wedding choreography', quote: 'They choreographed our entire sangeet for 22 family members — kids to grandparents. Patient, creative and so organised. Our guests still talk about it.' },
  { name: 'Lakshmi S.', role: 'Parent', quote: 'My daughter looks forward to her Folk and Western classes every weekend. The teachers are caring and she has grown so much on stage.' },
];

export const team = [
  { name: 'Instructor Name', role: 'Founder & Lead Choreographer', styles: 'Bollywood · Custom', colors: ['#9a7bec', '#b9a2f6'], colorsDark: ['#ff4d2e', '#ffb800'] },
  { name: 'Instructor Name', role: 'Hip Hop Head Coach', styles: 'Hip Hop · Tamil Rap', colors: ['#1a1a1f', '#6a4fd0'], colorsDark: ['#00e0a4', '#00a3ff'] },
  { name: 'Instructor Name', role: 'Western Faculty', styles: 'Contemporary · Jazz', colors: ['#7b5ce0', '#b7a3f4'], colorsDark: ['#7b61ff', '#00c2ff'] },
  { name: 'Instructor Name', role: 'Folk Specialist', styles: 'Folk · Kids batches', colors: ['#8b6cf0', '#d6c8fb'], colorsDark: ['#ffb800', '#ff5f8f'] },
];

export const values = [
  { title: 'Technique', text: 'Strong foundations first. We break every move down so it sticks.' },
  { title: 'Expression', text: 'Dance is storytelling. We teach you to feel the music, not just count it.' },
  { title: 'Community', text: 'A studio family that cheers loud and grows together.' },
  { title: 'Performance', text: 'Practice with a purpose — every term ends on a stage.' },
];

export const timeline = [
  { year: 'Year 1', title: 'The first batch', text: 'TAC Studios started with a single room, a speaker and a handful of students who loved to dance.' },
  { year: 'Year 2', title: 'Styles expand', text: 'Hip Hop and Western joined Bollywood and Folk. Kids batches launched on weekends.' },
  { year: 'Year 3', title: 'Tamil Rap is born', text: 'Our signature Tamil Rap style took off on reels and became our most requested class.' },
  { year: 'Today', title: 'Stages & screens', text: 'Hundreds of events, weddings and shows choreographed — and the community keeps growing.' },
];

export const choreoServices = [
  { title: 'Wedding & Sangeet', text: 'Couple entries, family performances and full sangeet shows designed around your story.', tag: 'Most popular' },
  { title: 'Corporate Events', text: 'Team performances, annual-day shows and energiser sessions for offices of any size.', tag: 'Teams' },
  { title: 'Schools & Colleges', text: 'Annual day, culturals and inter-college competition pieces with full rehearsal support.', tag: 'Students' },
  { title: 'Music Videos & Reels', text: 'Camera-ready choreography for artists, brands and creators — including on-set direction.', tag: 'Creators' },
  { title: 'Solo & Couple', text: 'Personal routines for auditions, competitions, birthdays or simply for you.', tag: 'Personal' },
  { title: 'Flash Mobs', text: 'Surprise proposals, brand launches and public performances that stop people in their tracks.', tag: 'Surprise' },
];

export const choreoProcess = [
  { step: '01', title: 'Consult', text: 'Tell us your event, song ideas, group size, skill levels and date. Free 15-minute call.' },
  { step: '02', title: 'Create', text: 'We edit the music and design choreography that suits every dancer in your group.' },
  { step: '03', title: 'Rehearse', text: 'Structured sessions at the studio or your venue, with video notes to practise at home.' },
  { step: '04', title: 'Perform', text: 'Final run-throughs, formations and stage tips — then you own the moment.' },
];

export const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const schedule = [
  { day: 'Mon', time: '7:00 AM', style: 'bollywood', level: 'Beginner', batch: 'Adults' },
  { day: 'Mon', time: '5:00 PM', style: 'folk', level: 'All', batch: 'Kids 6–12' },
  { day: 'Mon', time: '7:30 PM', style: 'hiphop', level: 'Intermediate', batch: 'Teens & Adults' },
  { day: 'Tue', time: '6:30 AM', style: 'western', level: 'Beginner', batch: 'Adults' },
  { day: 'Tue', time: '6:00 PM', style: 'tamilrap', level: 'All', batch: 'Teens & Adults' },
  { day: 'Tue', time: '8:00 PM', style: 'bollywood', level: 'Intermediate', batch: 'Adults' },
  { day: 'Wed', time: '7:00 AM', style: 'bollywood', level: 'Beginner', batch: 'Adults' },
  { day: 'Wed', time: '5:00 PM', style: 'hiphop', level: 'Beginner', batch: 'Kids 8–14' },
  { day: 'Wed', time: '7:30 PM', style: 'western', level: 'Advanced', batch: 'Adults' },
  { day: 'Thu', time: '6:30 AM', style: 'western', level: 'Beginner', batch: 'Adults' },
  { day: 'Thu', time: '6:00 PM', style: 'tamilrap', level: 'Intermediate', batch: 'Teens & Adults' },
  { day: 'Thu', time: '8:00 PM', style: 'folk', level: 'All', batch: 'Adults' },
  { day: 'Fri', time: '5:00 PM', style: 'bollywood', level: 'All', batch: 'Kids 6–12' },
  { day: 'Fri', time: '7:30 PM', style: 'hiphop', level: 'Advanced', batch: 'Crew' },
  { day: 'Sat', time: '8:00 AM', style: 'folk', level: 'All', batch: 'Kids 5–10' },
  { day: 'Sat', time: '10:00 AM', style: 'western', level: 'All', batch: 'Kids 8–14' },
  { day: 'Sat', time: '4:00 PM', style: 'tamilrap', level: 'All', batch: 'Open class' },
  { day: 'Sat', time: '6:00 PM', style: 'custom', level: 'By booking', batch: 'Wedding / events' },
  { day: 'Sun', time: '9:00 AM', style: 'bollywood', level: 'All', batch: 'Family batch' },
  { day: 'Sun', time: '11:00 AM', style: 'custom', level: 'By booking', batch: 'Wedding / events' },
];

export const plans = [
  {
    name: 'Drop-in',
    price: { monthly: 499, quarterly: 499 },
    unit: '/ class',
    blurb: 'Try any style, any batch. No commitment.',
    features: ['1 class of your choice', 'Valid for 7 days', 'First trial class free'],
    highlight: false,
  },
  {
    name: 'Groove',
    price: { monthly: 2499, quarterly: 6999 },
    unit: '/ month',
    blurb: 'One style, 2 classes a week. Perfect to start.',
    features: ['8 classes per month', '1 dance style', 'Make-up classes', 'Annual showcase entry'],
    highlight: true,
  },
  {
    name: 'All Access',
    price: { monthly: 3999, quarterly: 10999 },
    unit: '/ month',
    blurb: 'Unlimited classes across every style.',
    features: ['Unlimited classes', 'All 6 styles', 'Monthly workshops included', 'Priority for events & reels'],
    highlight: false,
  },
];

export const faqs = [
  { q: 'I have never danced before. Can I join?', a: 'Absolutely. Most of our students started as complete beginners. Beginner batches start from the very basics and your first trial class is free.' },
  { q: 'What age groups do you teach?', a: 'Kids from 5 years, teens, adults and seniors. Kids and adult batches run separately so everyone learns comfortably.' },
  { q: 'What should I wear to class?', a: 'Comfortable clothes you can move in and clean indoor sneakers (for Hip Hop, Western and Tamil Rap). Folk and Bollywood can be done barefoot.' },
  { q: 'How far in advance should we book wedding choreography?', a: 'Ideally 4–8 weeks before the event, depending on the number of songs and dancers. Short on time? Call us — we have done crash courses in a week.' },
  { q: 'Can I switch styles or batches?', a: 'Yes. Groove members can switch style each month, and All Access members can attend any batch at any time.' },
  { q: 'Do you offer private or online classes?', a: 'Yes — one-on-one private sessions are available at the studio, at your home, or online over video call.' },
];

export const galleryItems = [
  { id: 1, title: 'Annual Showcase', category: 'Shows', style: 'bollywood', size: 'tall' },
  { id: 2, title: 'Hip Hop Cypher Night', category: 'Classes', style: 'hiphop', size: 'wide' },
  { id: 3, title: 'Sangeet — Family Medley', category: 'Weddings', style: 'custom', size: 'normal' },
  { id: 4, title: 'Kuthu Workshop', category: 'Workshops', style: 'folk', size: 'normal' },
  { id: 5, title: 'Tamil Rap Reel Shoot', category: 'Reels', style: 'tamilrap', size: 'tall' },
  { id: 6, title: 'Contemporary Duet', category: 'Shows', style: 'western', size: 'normal' },
  { id: 7, title: 'Kids Folk Batch', category: 'Classes', style: 'folk', size: 'wide' },
  { id: 8, title: 'Corporate Annual Day', category: 'Events', style: 'custom', size: 'normal' },
  { id: 9, title: 'Bollywood Flash Mob', category: 'Events', style: 'bollywood', size: 'normal' },
  { id: 10, title: 'Popping Masterclass', category: 'Workshops', style: 'hiphop', size: 'tall' },
  { id: 11, title: 'Couple First Dance', category: 'Weddings', style: 'western', size: 'normal' },
  { id: 12, title: 'Crew Battle Finals', category: 'Shows', style: 'tamilrap', size: 'wide' },
];
// To use real photos: add `image: '/gallery/your-photo.jpg'` to any item
// above and put the file in client/public/gallery/.

export const styleById = Object.fromEntries(danceStyles.map((s) => [s.id, s]));
