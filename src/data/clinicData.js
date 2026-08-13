export const clinicInfo = {
  name: 'Zebel Clinic',
  tagline: 'Premium dental care with a calm, modern approach.',
  address: 'Karachi, Pakistan',
  phone: '03000000000',
  whatsapp: '03000000000',
  email: 'zebelclinic@gmail.com',
  hours: 'Monday – Friday: 9:00 AM – 7:00 PM',
  hoursShort: 'Monday – Friday',
  paymentDetails: {
    bankName: '[BANK NAME]',
    accountTitle: '[ACCOUNT TITLE]',
    accountNumber: '[ACCOUNT NUMBER]',
    iban: '[IBAN]',
    instructions: 'Please upload your payment confirmation once the transfer is complete and share the reference with the clinic team.',
  },
}

export const services = [
  {
    id: 'teeth-cleaning',
    slug: 'teeth-cleaning',
    name: 'Dental Cleaning',
    short: 'Professional hygiene care to keep teeth and gums healthy and refreshed.',
    description: 'Gentle cleaning, stain removal and hygiene review to help reduce plaque buildup and support gum health.',
    price: 'From $75',
    image: '/cleaning.png',
    includes: ['Professional scaling and polishing', 'Gum health check', 'Homecare advice'],
    benefits: ['Cleaner, fresher smile', 'Healthier gums'],
    suitableFor: ['Patients needing a hygiene refresh'],
    involves: ['Professional cleaning and polishing', 'Oral health review'],
    faq: [],
  },
  {
    id: 'teeth-whitening',
    slug: 'teeth-whitening',
    name: 'Teeth Whitening',
    short: 'A confident smile refresh using professionally guided whitening care.',
    description: 'Whitening treatments designed to brighten the smile in a careful, controlled and professional way.',
    price: 'From $150',
    image: '/whitening.png',
    includes: ['Smile assessment', 'Whitening consultation'],
    benefits: ['Brighter smile appearance'],
    suitableFor: ['Patients looking for a refreshed smile'],
    involves: ['Assessment and treatment planning', 'Professional whitening procedure'],
    faq: [],
  },
  {
    id: 'braces-orthodontics',
    slug: 'braces-orthodontics',
    name: 'Braces / Orthodontics',
    short: 'Orthodontic care to align teeth and improve bite for long-term function and appearance.',
    description: 'Comprehensive orthodontic assessment and treatment planning for braces and corrective appliances.',
    price: 'From $800',
    image: '/braces.png',
    includes: ['Orthodontic assessment', 'Treatment plan'],
    benefits: ['Improved alignment', 'Better function and aesthetics'],
    suitableFor: ['Patients seeking alignment improvements'],
    involves: ['Assessment, fitting and review appointments'],
    faq: [],
  },
  {
    id: 'root-canal',
    slug: 'root-canal',
    name: 'Root Canal Treatment',
    short: 'Comfort-focused care to preserve a tooth and relieve discomfort.',
    description: 'Root canal treatment is designed to relieve pain, protect the natural tooth and support long-term function when needed.',
    price: 'From $260',
    image: '/root-canal.png',
    includes: ['Diagnostic assessment', 'Canal cleaning and shaping'],
    benefits: ['Pain relief', 'Tooth preservation'],
    suitableFor: ['Patients with deep infection or pain'],
    involves: ['Root canal treatment and follow-up restoration'],
    faq: [],
  },
  {
    id: 'dental-implants',
    slug: 'dental-implants',
    name: 'Dental Implants',
    short: 'Long-term replacement for missing teeth using implant-supported restorations.',
    description: 'Implant consultation, surgical placement and restorative follow-up to replace missing teeth.',
    price: 'From $1200',
    image: '/implants.png',
    includes: ['Consultation', 'Implant placement', 'Restorative fitting'],
    benefits: ['Improved stability', 'Natural-looking results'],
    suitableFor: ['Patients with missing teeth'],
    involves: ['Consultation, surgical placement and restoration'],
    faq: [],
  },
  {
    id: 'dental-crowns',
    slug: 'dental-crowns',
    name: 'Dental Crowns',
    short: 'Custom restorations to strengthen and restore damaged teeth.',
    description: 'Crowns restore function and aesthetics for heavily treated or damaged teeth.',
    price: 'From $320',
    image: '/crowns.png',
    includes: ['Consultation', 'Preparation and fitting'],
    benefits: ['Stronger tooth structure', 'Improved appearance'],
    suitableFor: ['Patients needing restorative coverage'],
    involves: ['Preparation, impression and fitting'],
    faq: [],
  },
]

export const doctors = [
  {
    id: 'doctor-1',
    name: 'Dr. Ali',
    specialty: 'General Dentistry',
    bio: 'Focused on preventive care, reassurance and long-term oral health planning for families and individuals.',
    experience: '8 years of clinical experience',
    image: '/doctor-1.png',
  },
  {
    id: 'doctor-2',
    name: 'Dr. Aisha',
    specialty: 'Cosmetic Dentistry',
    bio: 'Helps patients plan aesthetic smile improvements with clear guidance and modern, patient-first care.',
    experience: '10 years of cosmetic practice',
    image: '/doctor-2.png',
  },
  {
    id: 'doctor-3',
    name: 'Dr. Arif',
    specialty: 'Restorative & Hygiene',
    bio: 'Dedicated to comfortable restorative care, hygiene planning and supportive treatment communication.',
    experience: '9 years in restorative care',
    image: '/doctor-3.png',
  },
]

export const testimonialData = [
  {
    name: 'Ayesha M.',
    quote: 'The team made my check-up feel calm and straightforward, and I felt informed at every step.',
    treatment: 'General Dentistry',
  },
  {
    name: 'Hamza K.',
    quote: 'The whitening plan was explained clearly, and the results felt natural and polished without being overdone.',
    treatment: 'Teeth Whitening',
  },
  {
    name: 'Sara A.',
    quote: 'The clinic felt warm, modern and genuinely patient-focused from the moment I booked my appointment.',
    treatment: 'Smile Consultation',
  },
]

export const results = [
  {
    id: 'result-1',
    category: 'Hygiene Care',
    treatment: 'Teeth Cleaning',
    title: 'Hygiene Refresh',
    description: 'A polished hygiene outcome to show how professional cleaning can support both appearance and gum health.',
    before: '/Hygiene Refresh.png',
    after: '/Hygiene Refresh.png',
  },
  {
    id: 'result-2',
    category: 'Restorative Care',
    treatment: 'Dental Crowns & Bridges',
    title: 'Smile Restoration',
    description: 'A restorative case focused on improved balance, comfort and confidence in daily function.',
    before: '/Smile Restoration.png',
    after: '/Smile Restoration.png',
  },
  {
    id: 'result-3',
    category: 'Cosmetic Dentistry',
    treatment: 'Teeth Whitening',
    title: 'Smile Brightening',
    description: 'A professional whitening plan designed to refresh the smile while keeping the look natural and balanced.',
    before: '/Smile Brightening.png',
    after: '/Smile Brightening.png',
  },
]

export const timeSlots = [
  '09:00 AM',
  '09:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '12:00 PM',
  '12:30 PM',
  '01:00 PM',
  '01:30 PM',
  '02:00 PM',
  '02:30 PM',
  '03:00 PM',
  '03:30 PM',
  '04:00 PM',
  '04:30 PM',
  '05:00 PM',
  '05:30 PM',
  '06:00 PM',
  '06:30 PM',
]

export function toDateInputValue(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function getDateOffset(daysFromToday) {
  const date = new Date()
  date.setDate(date.getDate() + daysFromToday)
  return toDateInputValue(date)
}

export function getNextOpenDate() {
  const candidate = new Date()
  candidate.setDate(candidate.getDate() + 1)

  while (candidate.getDay() === 0 || candidate.getDay() === 6) {
    candidate.setDate(candidate.getDate() + 1)
  }

  return toDateInputValue(candidate)
}

export const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Doctors', to: '/doctors' },
  { label: 'Results', to: '/results' },
  { label: 'Contact', to: '/contact' },
  { label: 'Book Appointment', to: '/book-appointment' },
]

export const initialAppointments = [
  {
    id: 'demo-1',
    service: 'Teeth Whitening',
    serviceId: 'teeth-whitening',
    doctor: 'Dr. Aisha',
    doctorId: 'doctor-2',
    date: getDateOffset(3),
    time: '11:00 AM',
    patientName: 'Demo Patient',
    phone: '03000000000',
    email: 'demo@zebelclinic.com',
    notes: 'Demo booking placeholder.',
    status: 'Reserved',
    paymentMethod: 'Cash on Arrival',
    paymentStatus: 'Pending',
  },
  {
    id: 'demo-2',
    service: 'Dental Cleaning',
    serviceId: 'teeth-cleaning',
    doctor: 'Dr. Ali',
    doctorId: 'doctor-1',
    date: getDateOffset(5),
    time: '02:30 PM',
    patientName: 'Demo Patient',
    phone: '03000000000',
    email: 'demo@zebelclinic.com',
    notes: 'Demo booking placeholder.',
    status: 'Reserved',
    paymentMethod: 'Cash on Arrival',
    paymentStatus: 'Pending',
  },
]
