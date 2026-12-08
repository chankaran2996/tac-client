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
    id: 'hiphop',
    name: 'Hip-Hop',
    short: 'Grooves, attitude and street culture.',
    description:
      'The foundation of everything we teach. Learn the bounce, rock and footwork of old-school and new-school hip-hop, train your musicality on real records and build the confidence to step into a cypher.',
    learn: ['Bounce, rock & groove foundations', 'Old-school party dances', 'Musicality on real hip-hop records', 'Battle-ready choreography'],
    level: 'All levels',
    duration: '75 min',
    colors: ['#7b5ce0', '#b7a3f4'], colorsDark: ['#00e0a4', '#00a3ff'],
    glyph: '▲',
  },
  {
    id: 'freestyle',
    name: 'Freestyle',
    short: 'No choreography. Just you and the music.',
    description:
      'Freestyle is where every style comes together. We train you to listen, react and create on the spot — building your own vocabulary, mixing techniques and finding a style that is unmistakably yours.',
    learn: ['Improvisation drills & concepts', 'Mixing styles on the fly', 'Building your own vocabulary', 'Cypher and battle practice'],
    level: 'Intermediate & up',
    duration: '60 min',
    colors: ['#9a7bec', '#d6c8fb'], colorsDark: ['#f5f3ee', '#ff4d2e'],
    glyph: '✷',
  },
  {
    id: 'popping',
    name: 'Popping',
    short: 'Hits, waves and robotic illusions.',
    description:
      'Popping is the art of contracting and releasing muscles to create a hit on the beat. From the fresno and dime stops to waving, tutting and animation, learn the control that makes the body look like a machine.',
    learn: ['Hits & the fresno', 'Arm and body waves', 'Dime stops & robot', 'Tutting and animation basics'],
    level: 'All levels',
    duration: '60 min',
    colors: ['#1a1a1f', '#7b5ce0'], colorsDark: ['#00c2ff', '#7b61ff'],
    glyph: '◆',
  },
  {
    id: 'locking',
    name: 'Locking',
    short: 'Points, locks and pure funk energy.',
    description:
      'Born from funk music, Locking is all about fun and showmanship. Freeze in place with locks, hit points and wrist rolls, drop into knee drops and bring the crowd with you.',
    learn: ['Locks, points & wrist rolls', 'Scoobot, stop-and-go, pacing', 'Knee drops & splits (scaled)', 'Funk musicality & character'],
    level: 'All levels',
    duration: '60 min',
    colors: ['#6a4fd0', '#c084fc'], colorsDark: ['#ffb800', '#ff4d2e'],
    glyph: '✦',
  },
  {
    id: 'breaking',
    name: 'Breaking',
    short: 'Toprock, footwork, power and freezes.',
    description:
      'The original b-boy and b-girl dance. Build from toprock and go-downs to footwork, freezes and power moves, with strength and flexibility training built into every class.',
    learn: ['Toprock & go-downs', 'Six-step and footwork patterns', 'Baby freeze, chair & other freezes', 'Conditioning for power moves'],
    level: 'Beginner – Advanced',
    duration: '90 min',
    colors: ['#16151c', '#9a7bec'], colorsDark: ['#ff4d2e', '#ffb800'],
    glyph: '■',
  },
  {
    id: 'house',
    name: 'House Dance',
    short: 'Jacking, footwork and endless flow.',
    description:
      'Rooted in the clubs of Chicago and New York, House Dance is fast, light and soulful. Learn to jack to the groove, glide through shuffles and loafing, and stay smooth through long sets.',
    learn: ['Jacking — the core groove', 'Shuffles, loafing & heel-toe', 'Lofting and floor transitions', 'Stamina for long sets'],
    level: 'All levels',
    duration: '60 min',
    colors: ['#8b6cf0', '#c4b2f5'], colorsDark: ['#7b61ff', '#00e0a4'],
    glyph: '●',
  },
  {
    id: 'krump',
    name: 'Krump',
    short: 'Raw power. Big emotion.',
    description:
      'Krump is expressive, aggressive and deeply personal. Chest pops, stomps, arm swings and jabs become a language for telling your story with full intensity.',
    learn: ['Chest pops, stomps & arm swings', 'Jabs and character building', 'Telling a story with intensity', 'Session & battle etiquette'],
    level: 'Intermediate & up',
    duration: '60 min',
    colors: ['#4b3a9e', '#9a7bec'], colorsDark: ['#ff2d55', '#ff4d2e'],
    glyph: '✚',
  },
  {
    id: 'commercial',
    name: 'Commercial Dance',
    short: 'Music-video energy, stage-ready sharp.',
    description:
      'The style you see in music videos, concerts and reels. Commercial Dance blends hip-hop, jazz and pop choreography with performance, camera awareness and clean formations.',
    learn: ['Pop & music-video choreography', 'Performance & facials', 'Dancing for camera and reels', 'Group formations & transitions'],
    level: 'All levels',
    duration: '75 min',
    colors: ['#a78bfa', '#f0abfc'], colorsDark: ['#ff5f8f', '#ffb800'],
    glyph: '★',
  },
  {
    id: 'jazzfunk',
    name: 'Jazz Funk',
    short: 'Sharp lines with a sassy groove.',
    description:
      'Jazz Funk combines jazz technique — clean lines, turns and control — with the attitude and groove of hip-hop. Expect hip rolls, sharp arms and a lot of personality.',
    learn: ['Jazz lines, turns & isolations', 'Hip rolls and body rolls', 'Attitude, facials & storytelling', 'Heels-friendly choreography'],
    level: 'Beginner – Advanced',
    duration: '75 min',
    colors: ['#7c3aed', '#d8b4fe'], colorsDark: ['#7b61ff', '#ff5f8f'],
    glyph: '◈',
  },
  {
    id: 'waacking',
    name: 'Waacking',
    short: 'Arm whips, poses and disco glamour.',
    description:
      'Waacking was born in the disco clubs of 1970s LA. Fast arm whips over the head, dramatic poses and big character turn every song into a show.',
    learn: ['Arm whips, rolls & spins', 'Posing and the hand line', 'Walks, struts & character', 'Disco & funk musicality'],
    level: 'All levels',
    duration: '60 min',
    colors: ['#c084fc', '#ede9fe'], colorsDark: ['#ff5f8f', '#7b61ff'],
    glyph: '✺',
  },
  {
    id: 'dancehall',
    name: 'Dancehall',
    short: 'Jamaican vibes, bounce and whine.',
    description:
      'Straight from the streets of Jamaica, Dancehall is all bounce, rhythm and joy. Learn the classic steps — from the Gully Creepa to the Willie Bounce — and the hip whine that ties it all together.',
    learn: ['Classic dancehall steps', 'Whine and body control', 'Bounce, footwork & grooves', 'Party-ready routines'],
    level: 'All levels',
    duration: '60 min',
    colors: ['#5b3fc4', '#b9a2f6'], colorsDark: ['#00e0a4', '#ffb800'],
    glyph: '⬢',
  },
];

export const stats = [
  { value: 1200, suffix: '+', label: 'Students trained' },
  { value: 11, suffix: '', label: 'Dance styles' },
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
  { name: 'Priya R.', role: 'Commercial Dance student', quote: 'I joined with zero dance experience. Six months later I was in our showcase’s opening number and everyone asked where I learned. TAC changed my confidence completely.' },
  { name: 'Arjun K.', role: 'Popping & Krump', quote: 'The popping batch is unreal. The hits, the waves, the sessions after class — this is the best part of my week.' },
  { name: 'Meena & Karthik', role: 'Wedding choreography', quote: 'They choreographed our entire sangeet for 22 family members — kids to grandparents. Patient, creative and so organised. Our guests still talk about it.' },
  { name: 'Lakshmi S.', role: 'Parent', quote: 'My daughter looks forward to her Hip-Hop and Breaking classes every weekend. The teachers are caring and she has grown so much on stage.' },
];

export const team = [
  { name: 'Instructor Name', role: 'Founder & Lead Choreographer', styles: 'Hip-Hop · Commercial', colors: ['#7b5ce0', '#b7a3f4'], colorsDark: ['#00e0a4', '#00a3ff'] },
  { name: 'Instructor Name', role: 'Popping & Locking Coach', styles: 'Popping · Locking · Krump', colors: ['#1a1a1f', '#7b5ce0'], colorsDark: ['#00c2ff', '#7b61ff'] },
  { name: 'Instructor Name', role: 'Jazz Funk Faculty', styles: 'Jazz Funk · Waacking', colors: ['#7c3aed', '#d8b4fe'], colorsDark: ['#7b61ff', '#ff5f8f'] },
  { name: 'Instructor Name', role: 'Breaking Coach', styles: 'Breaking · Kids batches', colors: ['#16151c', '#9a7bec'], colorsDark: ['#ff4d2e', '#ffb800'] },
];

export const values = [
  { title: 'Technique', text: 'Strong foundations first. We break every move down so it sticks.' },
  { title: 'Expression', text: 'Dance is storytelling. We teach you to feel the music, not just count it.' },
  { title: 'Community', text: 'A studio family that cheers loud and grows together.' },
  { title: 'Performance', text: 'Practice with a purpose — every term ends on a stage.' },
];

export const timeline = [
  { year: 'Year 1', title: 'The first batch', text: 'TAC Studios started with a single room, a speaker and a handful of students who loved hip-hop.' },
  { year: 'Year 2', title: 'Styles expand', text: 'Popping, Locking and Breaking joined the timetable. Kids batches launched on weekends.' },
  { year: 'Year 3', title: 'Studio styles grow', text: 'House, Krump, Waacking, Jazz Funk, Commercial and Dancehall classes filled out the week.' },
  { year: 'Today', title: 'Stages & screens', text: 'Hundreds of events, battles and shows — and the community keeps growing.' },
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
  { day: 'Mon', time: '7:00 AM', style: 'hiphop', level: 'Beginner', batch: 'Adults' },
  { day: 'Mon', time: '5:00 PM', style: 'breaking', level: 'All', batch: 'Kids 8–14' },
  { day: 'Mon', time: '6:30 PM', style: 'popping', level: 'Beginner', batch: 'Teens & Adults' },
  { day: 'Mon', time: '8:00 PM', style: 'jazzfunk', level: 'Intermediate', batch: 'Adults' },
  { day: 'Tue', time: '6:30 AM', style: 'commercial', level: 'Beginner', batch: 'Adults' },
  { day: 'Tue', time: '6:00 PM', style: 'locking', level: 'All', batch: 'Teens & Adults' },
  { day: 'Tue', time: '8:00 PM', style: 'house', level: 'All', batch: 'Adults' },
  { day: 'Wed', time: '7:00 AM', style: 'hiphop', level: 'Beginner', batch: 'Adults' },
  { day: 'Wed', time: '5:00 PM', style: 'hiphop', level: 'Beginner', batch: 'Kids 6–12' },
  { day: 'Wed', time: '6:30 PM', style: 'krump', level: 'Intermediate', batch: 'Teens & Adults' },
  { day: 'Wed', time: '8:00 PM', style: 'waacking', level: 'All', batch: 'Adults' },
  { day: 'Thu', time: '6:30 AM', style: 'commercial', level: 'Beginner', batch: 'Adults' },
  { day: 'Thu', time: '6:00 PM', style: 'popping', level: 'Intermediate', batch: 'Teens & Adults' },
  { day: 'Thu', time: '8:00 PM', style: 'dancehall', level: 'All', batch: 'Adults' },
  { day: 'Fri', time: '5:00 PM', style: 'breaking', level: 'Intermediate', batch: 'Teens' },
  { day: 'Fri', time: '6:30 PM', style: 'jazzfunk', level: 'All', batch: 'Teens & Adults' },
  { day: 'Fri', time: '8:00 PM', style: 'freestyle', level: 'Advanced', batch: 'Crew' },
  { day: 'Sat', time: '8:00 AM', style: 'hiphop', level: 'All', batch: 'Kids 5–10' },
  { day: 'Sat', time: '10:00 AM', style: 'commercial', level: 'All', batch: 'Kids 8–14' },
  { day: 'Sat', time: '4:00 PM', style: 'house', level: 'All', batch: 'Open class' },
  { day: 'Sat', time: '6:00 PM', style: 'freestyle', level: 'All', batch: 'Open cypher' },
  { day: 'Sun', time: '9:00 AM', style: 'dancehall', level: 'All', batch: 'Open class' },
  { day: 'Sun', time: '11:00 AM', style: 'locking', level: 'Beginner', batch: 'Adults' },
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
    features: ['Unlimited classes', 'All 11 styles', 'Monthly workshops included', 'Priority for events & reels'],
    highlight: false,
  },
];

export const faqs = [
  { q: 'I have never danced before. Can I join?', a: 'Absolutely. Most of our students started as complete beginners. Beginner batches start from the very basics and your first trial class is free.' },
  { q: 'What age groups do you teach?', a: 'Kids from 5 years, teens, adults and seniors. Kids and adult batches run separately so everyone learns comfortably.' },
  { q: 'What should I wear to class?', a: 'Comfortable clothes you can move in and clean indoor sneakers. For Breaking, wear long sleeves and avoid zips or buttons; for Jazz Funk, heels are optional once you are comfortable.' },
  { q: 'How far in advance should we book wedding choreography?', a: 'Ideally 4–8 weeks before the event, depending on the number of songs and dancers. Short on time? Call us — we have done crash courses in a week.' },
  { q: 'Can I switch styles or batches?', a: 'Yes. Groove members can switch to any of our 11 styles each month, and All Access members can attend any batch at any time.' },
  { q: 'Do you offer private or online classes?', a: 'Yes — one-on-one private sessions are available at the studio, at your home, or online over video call.' },
];

export const galleryItems = [
  { id: 1, title: 'Annual Showcase', category: 'Shows', style: 'commercial', size: 'tall' },
  { id: 2, title: 'Hip-Hop Cypher Night', category: 'Classes', style: 'hiphop', size: 'wide' },
  { id: 3, title: 'Sangeet — Family Medley', category: 'Weddings', style: 'commercial', size: 'normal' },
  { id: 4, title: 'Breaking Workshop', category: 'Workshops', style: 'breaking', size: 'normal' },
  { id: 5, title: 'Krump Session Reel', category: 'Reels', style: 'krump', size: 'tall' },
  { id: 6, title: 'Jazz Funk Duet', category: 'Shows', style: 'jazzfunk', size: 'normal' },
  { id: 7, title: 'Kids Hip-Hop Batch', category: 'Classes', style: 'hiphop', size: 'wide' },
  { id: 8, title: 'Corporate Annual Day', category: 'Events', style: 'commercial', size: 'normal' },
  { id: 9, title: 'House Dance Jam', category: 'Events', style: 'house', size: 'normal' },
  { id: 10, title: 'Popping Masterclass', category: 'Workshops', style: 'popping', size: 'tall' },
  { id: 11, title: 'Waacking Showcase', category: 'Shows', style: 'waacking', size: 'normal' },
  { id: 12, title: 'Crew Battle Finals', category: 'Shows', style: 'breaking', size: 'wide' },
  { id: 13, title: 'Locking Workshop', category: 'Workshops', style: 'locking', size: 'normal' },
  { id: 14, title: 'Dancehall Night', category: 'Events', style: 'dancehall', size: 'normal' },
  { id: 15, title: 'Freestyle Cypher', category: 'Classes', style: 'freestyle', size: 'wide' },
];
// To use real photos: add `image: '/gallery/your-photo.jpg'` to any item
// above and put the file in client/public/gallery/.

export const styleById = Object.fromEntries(danceStyles.map((s) => [s.id, s]));
