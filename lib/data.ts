export const nav = [
  { label: "Hospital", href: "#hospital" },
  { label: "Expertise", href: "#expertise" },
  { label: "Doctors", href: "#doctors" },
  { label: "Patient Care", href: "#care" },
  { label: "Stories", href: "#stories" },
];

export const trustItems = [
  "Concept Care Model",
  "Demo Emergency Flow",
  "Fictional Specialists",
  "Sample Diagnostics",
];

export const specialities = [
  {
    id: "heart",
    name: "Heart",
    title: "Heart & Vascular",
    desc: "Complete cardiac care — from preventive screening to advanced intervention.",
    count: 12,
    region: { x: 50, y: 28 },
    cta: "Explore Heart Care",
    doctor: {
      name: "Dr. Maya Shah",
      role: "Consultant Cardiologist",
      img: "https://images.pexels.com/photos/7904457/pexels-photo-7904457.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
  },
  {
    id: "brain",
    name: "Brain & Spine",
    title: "Brain & Spine",
    desc: "Advanced neurology and neurosurgery for complex conditions of the brain and spine.",
    count: 9,
    region: { x: 50, y: 14 },
    cta: "Explore Brain & Spine",
    doctor: {
      name: "Dr. Aarav Mehta",
      role: "Neurosurgeon",
      img: "https://images.pexels.com/photos/15962798/pexels-photo-15962798.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
  },
  {
    id: "bones",
    name: "Bones & Joints",
    title: "Orthopaedics",
    desc: "Joint preservation, sports medicine and reconstructive surgery.",
    count: 14,
    region: { x: 38, y: 44 },
    cta: "Explore Orthopaedics",
    doctor: {
      name: "Dr. Liam Okafor",
      role: "Orthopaedic Surgeon",
      img: "https://images.pexels.com/photos/8460157/pexels-photo-8460157.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
  },
  {
    id: "women",
    name: "Women",
    title: "Women's Health",
    desc: "Comprehensive care through every stage — from wellness to specialised treatment.",
    count: 11,
    region: { x: 42, y: 38 },
    cta: "Explore Women's Health",
    doctor: {
      name: "Dr. Sofia Reyes",
      role: "Gynaecologist",
      img: "https://images.pexels.com/photos/6749762/pexels-photo-6749762.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
  },
  {
    id: "children",
    name: "Children",
    title: "Paediatrics",
    desc: "Gentle, expert care for newborns, children and adolescents.",
    count: 8,
    region: { x: 56, y: 38 },
    cta: "Explore Paediatrics",
    doctor: {
      name: "Dr. Noor Hassan",
      role: "Paediatrician",
      img: "https://images.pexels.com/photos/5867737/pexels-photo-5867737.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
  },
  {
    id: "digestive",
    name: "Digestive Health",
    title: "Gastroenterology",
    desc: "Diagnosis and treatment of digestive, liver and pancreatic conditions.",
    count: 7,
    region: { x: 48, y: 46 },
    cta: "Explore Digestive Health",
    doctor: {
      name: "Dr. Elena Park",
      role: "Gastroenterologist",
      img: "https://images.pexels.com/photos/7578810/pexels-photo-7578810.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
  },
  {
    id: "respiratory",
    name: "Respiratory",
    title: "Pulmonology",
    desc: "Advanced respiratory care for asthma, COPD and complex lung conditions.",
    count: 6,
    region: { x: 52, y: 32 },
    cta: "Explore Respiratory",
    doctor: {
      name: "Dr. Omar Said",
      role: "Pulmonologist",
      img: "https://images.pexels.com/photos/28755708/pexels-photo-28755708.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
  },
  {
    id: "cancer",
    name: "Cancer Care",
    title: "Oncology",
    desc: "Compassionate, multidisciplinary cancer care from diagnosis to survivorship.",
    count: 15,
    region: { x: 46, y: 40 },
    cta: "Explore Cancer Care",
    doctor: {
      name: "Dr. Priya Nair",
      role: "Medical Oncologist",
      img: "https://images.pexels.com/photos/32115905/pexels-photo-32115905.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
  },
];

export const intentOptions = [
  {
    id: "doctor",
    label: "I need a doctor",
    icon: "Stethoscope",
    reveal: {
      heading: "Find the right specialist",
      chips: ["Cardiology", "Neurology", "Orthopaedics", "Paediatrics", "Dermatology", "General Medicine"],
    },
  },
  {
    id: "symptoms",
    label: "I have symptoms",
    icon: "Thermometer",
    reveal: {
      heading: "Tell us what you're experiencing",
      chips: ["Chest discomfort", "Headache", "Joint pain", "Fever", "Stomach pain", "Other"],
    },
  },
  {
    id: "checkup",
    label: "I need a health check",
    icon: "HeartPulse",
    reveal: {
      heading: "Choose a wellness package",
      chips: ["Essential", "Heart", "Women's Wellness", "Executive", "Senior"],
    },
  },
  {
    id: "reports",
    label: "I need my reports",
    icon: "FileText",
    reveal: {
      heading: "Access your records securely",
      chips: ["Lab reports", "Imaging", "Prescriptions", "Discharge summary"],
    },
  },
  {
    id: "urgent",
    label: "I need urgent care",
    icon: "Siren",
    reveal: {
      heading: "Immediate assistance",
      chips: ["Demo emergency line", "Sample ER route", "Demo ambulance flow", "Safety information"],
    },
  },
];

export const doctors = [
  {
    id: "d1",
    name: "Dr. Aarav Mehta",
    role: "Consultant Cardiologist",
    years: "18 years",
    img: "https://images.pexels.com/photos/15962798/pexels-photo-15962798.jpeg?auto=compress&cs=tinysrgb&w=800",
    philosophy: "Every heartbeat tells a story. I listen before I treat.",
    expertise: ["Interventional Cardiology", "Heart Failure", "Preventive Cardiology"],
    languages: ["English", "Hindi", "Gujarati"],
    availability: "Sample slot, 4:30 PM",
    featured: true,
  },
  {
    id: "d2",
    name: "Dr. Maya Shah",
    role: "Neurologist",
    years: "14 years",
    img: "https://images.pexels.com/photos/7904457/pexels-photo-7904457.jpeg?auto=compress&cs=tinysrgb&w=600",
    philosophy: "The brain is the most human organ. It deserves the most human care.",
    expertise: ["Stroke Care", "Epilepsy", "Movement Disorders"],
    languages: ["English", "Hindi", "Marathi"],
    availability: "Sample slot, 11:00 AM",
    featured: false,
  },
  {
    id: "d3",
    name: "Dr. Sofia Reyes",
    role: "Gynaecologist",
    years: "12 years",
    img: "https://images.pexels.com/photos/6749762/pexels-photo-6749762.jpeg?auto=compress&cs=tinysrgb&w=600",
    philosophy: "Women's health is not a specialty — it's a standard of care.",
    expertise: ["High-risk Pregnancy", "Fertility", "Minimally Invasive Surgery"],
    languages: ["English", "Spanish", "Filipino"],
    availability: "Sample slot, 6:00 PM",
    featured: false,
  },
  {
    id: "d4",
    name: "Dr. Liam Okafor",
    role: "Orthopaedic Surgeon",
    years: "16 years",
    img: "https://images.pexels.com/photos/8460157/pexels-photo-8460157.jpeg?auto=compress&cs=tinysrgb&w=600",
    philosophy: "Restoring movement is restoring independence.",
    expertise: ["Joint Replacement", "Sports Medicine", "Spinal Surgery"],
    languages: ["English", "Yoruba", "French"],
    availability: "Sample slot, 9:00 AM",
    featured: false,
  },
];

export const carePulseSteps = [
  {
    id: "s1",
    step: "01",
    title: "Consultation",
    desc: "Your story comes first. We listen, then we plan.",
  },
  {
    id: "s2",
    step: "02",
    title: "Diagnostics",
    desc: "Intelligent testing, interpreted by specialists.",
  },
  {
    id: "s3",
    step: "03",
    title: "Care Team",
    desc: "A multidisciplinary team built around you.",
  },
  {
    id: "s4",
    step: "04",
    title: "Treatment",
    desc: "Advanced, evidence-based, delivered with compassion.",
  },
  {
    id: "s5",
    step: "05",
    title: "Recovery",
    desc: "Supported healing, every step of the way.",
  },
  {
    id: "s6",
    step: "06",
    title: "Follow-up",
    desc: "Care doesn't end at discharge. It continues.",
  },
];

export const facilities = [
  {
    id: "f1",
    label: "Advanced Diagnostics",
    img: "https://images.pexels.com/photos/7108320/pexels-photo-7108320.jpeg?auto=compress&cs=tinysrgb&w=1200",
    span: "large",
  },
  {
    id: "f2",
    label: "Critical Care",
    img: "https://images.pexels.com/photos/19563295/pexels-photo-19563295.jpeg?auto=compress&cs=tinysrgb&w=800",
    span: "small",
  },
  {
    id: "f3",
    label: "Modular Surgery",
    img: "https://images.pexels.com/photos/7108118/pexels-photo-7108118.jpeg?auto=compress&cs=tinysrgb&w=800",
    span: "small",
  },
  {
    id: "f4",
    label: "Healing Rooms",
    img: "https://images.pexels.com/photos/8459996/pexels-photo-8459996.jpeg?auto=compress&cs=tinysrgb&w=1200",
    span: "wide",
  },
];

export const wellnessPackages = [
  {
    id: "essential",
    name: "Essential",
    age: "18–40 years",
    tests: ["CBC", "Lipid Profile", "Liver Function", "Thyroid"],
    duration: "90 min",
    prep: "Overnight fast",
    price: "₹4,999",
  },
  {
    id: "heart",
    name: "Heart",
    age: "35+ years",
    tests: ["ECG", "Echocardiogram", "Stress Test", "Lipid Profile"],
    duration: "2 hours",
    prep: "No caffeine 24h prior",
    price: "₹7,499",
  },
  {
    id: "women",
    name: "Women's Wellness",
    age: "25+ years",
    tests: ["Hormone Panel", "Bone Density", "Pap Smear", "Iron Studies"],
    duration: "2.5 hours",
    prep: "Day 5 of cycle",
    price: "₹8,999",
  },
  {
    id: "executive",
    name: "Executive",
    age: "30–60 years",
    tests: ["Full Body MRI", "Cardiac Screen", "Lung Function", "Vision & Hearing"],
    duration: "Half day",
    prep: "Overnight fast",
    price: "₹14,999",
  },
  {
    id: "senior",
    name: "Senior",
    age: "60+ years",
    tests: ["Memory Assessment", "Bone Density", "Heart & Kidney", "Mobility"],
    duration: "3 hours",
    prep: "Bring current medication list",
    price: "₹9,999",
  },
];

export const testimonial = {
  quote: "They treated me like a person, not a case number.",
  patient: "Ananya Krishnan",
  treatment: "Cardiac Surgery & Recovery",
  story:
    "From the first consultation to my final follow-up, every person I met treated me with dignity. The care team explained every step. I never felt lost — I felt held.",
  img: "https://images.pexels.com/photos/7345473/pexels-photo-7345473.jpeg?auto=compress&cs=tinysrgb&w=1000",
};

export const insights = [
  {
    id: "i1",
    category: "Heart Health",
    title: "Understanding the silent signs of heart disease in women",
    img: "https://images.pexels.com/photos/8374561/pexels-photo-8374561.jpeg?auto=compress&cs=tinysrgb&w=900",
    size: "feature",
    read: "6 min read",
  },
  {
    id: "i2",
    category: "Women's Health",
    title: "Bone health after 40: what every woman should know",
    img: "https://images.pexels.com/photos/6707043/pexels-photo-6707043.jpeg?auto=compress&cs=tinysrgb&w=700",
    size: "vertical",
    read: "5 min read",
  },
  {
    id: "i3",
    category: "Nutrition",
    title: "The Mediterranean approach to long-term heart health",
    img: "https://images.pexels.com/photos/8459997/pexels-photo-8459997.jpeg?auto=compress&cs=tinysrgb&w=700",
    size: "compact",
    read: "4 min read",
  },
  {
    id: "i4",
    category: "Children",
    title: "Building healthy sleep habits in early childhood",
    img: "https://images.pexels.com/photos/38547573/pexels-photo-38547573.jpeg?auto=compress&cs=tinysrgb&w=700",
    size: "compact",
    read: "5 min read",
  },
  {
    id: "i5",
    category: "Preventive Care",
    title: "Your annual check-up: what actually matters",
    img: "https://images.pexels.com/photos/6740750/pexels-photo-6740750.jpeg?auto=compress&cs=tinysrgb&w=900",
    size: "vertical",
    read: "7 min read",
  },
];

export const conciergeSteps = [
  {
    id: "step-1",
    label: "Who needs care?",
    options: ["Me", "Child", "Parent", "Someone else"],
  },
  {
    id: "step-2",
    label: "What type of care?",
    options: ["Consultation", "Health check", "Second opinion", "Follow-up", "Demo emergency"],
  },
  {
    id: "step-3",
    label: "Choose a specialist",
    options: ["Cardiology", "Neurology", "Orthopaedics", "Paediatrics", "General Medicine"],
  },
  {
    id: "step-4",
    label: "Choose time",
    options: ["Sample slot", "Tomorrow", "This week", "Pick a date"],
  },
];
