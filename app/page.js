'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import {
  Phone, MessageCircle, MapPin, Mail, Clock, Menu, X, ChevronRight,
  Heart, Stethoscope, Ambulance, Activity, Pill, Scissors, Baby, Bone,
  Brain, Eye, Users, Star, Sparkles, ArrowRight, Send, CheckCircle2, Globe,
  ShieldCheck, BadgeCheck, IndianRupee, HeartPulse, Siren, Calendar, FileText,
  Facebook, Navigation
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'

const PHONE = '09608831842'
const PHONE_DISP = '099999 99999'
const WHATSAPP = '099999 99999'
const PLUS_CODE = ' Muzaffarpur, Bihar'
const MAP_LINK = 'https://www.google.com/maps/search'

const IMAGES = {
  hero: 'https://images.pexels.com/photos/32115957/pexels-photo-32115957.jpeg',
  ambulance: 'https://images.pexels.com/photos/5364345/pexels-photo-5364345.jpeg',
  icu: 'https://images.pexels.com/photos/8410647/pexels-photo-8410647.jpeg',
  patient: 'https://images.pexels.com/photos/6129678/pexels-photo-6129678.jpeg',
  surgery: 'https://images.pexels.com/photos/28727571/pexels-photo-28727571.jpeg',
  equipment: 'https://images.pexels.com/photos/6129679/pexels-photo-6129679.jpeg',
  interior: 'https://images.pexels.com/photos/5619462/pexels-photo-5619462.jpeg',
  doctor: 'https://images.pexels.com/photos/19963167/pexels-photo-19963167.jpeg',
}

/* -------------------- i18n dictionary -------------------- */
const DICT = {
  en: {
    nav: { home: 'Home', about: 'About', departments: 'Departments', doctors: 'Doctors', ayushman: 'Ayushman Bharat', facilities: 'Facilities', gallery: 'Gallery', contact: 'Contact' },
    cta: { book: 'Book Appointment', call: 'Call Now', whatsapp: 'WhatsApp', emergency: 'Emergency', directions: 'Get Directions', open: 'Open 24 Hours' },
    top: 'Ayushman Bharat empanelled \u00b7 Free treatment & surgery available \u00b7 Call now for eligibility',
    hero: {
      badge: '24/7 Emergency \u00b7 Open Now',
      title1: 'Trusted Care,',
      title2: 'Any Hour of the Day',
      subtitle: 'Muzaffarpur Hospital \u2014 24-hour emergency care, modern facilities and free treatment & surgery under Ayushman Bharat, right on NH 28.',
      cta1: 'Book an Appointment',
      cta2: 'Emergency Call',
      trust: 'Rated 4.8\u2605 by 171+ patients on Google'
    },
    stats: [
      { n: '24/7', l: 'Emergency Care' },
      { n: '171+', l: 'Verified Reviews' },
      { n: '4.8\u2605', l: 'Google Rating' },
      { n: '15+', l: 'Specialists' },
    ],
    ayushmanBanner: {
      title: 'Ayushman Bharat \u2014 FREE Treatment & Surgery',
      lead: 'We are empanelled under PM-JAY. Show your Ayushman card and get quality treatment absolutely free. Not sure if you\u2019re eligible? Call us \u2014 we\u2019ll help you check.',
      bullets: ['Free consultation', 'Free medicines during admission', 'Cashless surgery', 'On-site card verification'],
      cta: 'Check My Eligibility'
    },
    deptTitle: 'Our Departments',
    deptLead: 'Comprehensive care across specialities \u2014 all under one roof.',
    departments: [
      { icon: 'Stethoscope', name: 'General Medicine', desc: 'Diagnosis and treatment of fever, infections, diabetes, BP and everyday illnesses.' },
      { icon: 'Scissors', name: 'General Surgery', desc: 'Safe surgical procedures including hernia, gallbladder, appendix and more.' },
      { icon: 'HeartPulse', name: 'Cardiology', desc: 'ECG, cardiac evaluation and referral care for heart conditions.' },
      { icon: 'Baby', name: 'Gynaecology & Obstetrics', desc: 'Antenatal care, safe deliveries and women\u2019s health specialists.' },
      { icon: 'Bone', name: 'Orthopaedics', desc: 'Fracture management, joint pain, sports injuries and surgeries.' },
      { icon: 'Activity', name: 'Emergency & Trauma', desc: '24-hour emergency response with trained staff on duty every hour.' },
      { icon: 'Brain', name: 'Neurology', desc: 'Consultation for stroke, seizures, headaches and neurological conditions.' },
      { icon: 'Eye', name: 'ENT & Eye', desc: 'Ear, nose, throat and vision related consultations and procedures.' },
    ],
    facTitle: 'Modern Facilities',
    facLead: 'Everything a patient needs \u2014 available 24 hours a day.',
    facilities: [
      { icon: 'Ambulance', title: '24-Hour Ambulance', desc: 'Rapid ambulance response with trained paramedics for emergency transfers.' },
      { icon: 'Activity', title: 'ICU & Critical Care', desc: 'Well-equipped ICU with monitored beds and life-support systems.' },
      { icon: 'Pill', title: 'On-Site Pharmacy', desc: 'Round-the-clock pharmacy inside the hospital for uninterrupted care.' },
      { icon: 'FileText', title: 'Diagnostics & Lab', desc: 'X-ray, ECG, ultrasound and pathology tests on-site.' },
      { icon: 'ShieldCheck', title: 'Ayushman Cashless', desc: 'Cashless treatment for eligible patients under Ayushman Bharat.' },
      { icon: 'IndianRupee', title: 'Affordable Rates', desc: 'Transparent, low-budget rates for patients not covered under schemes.' },
    ],
    doctorsTitle: 'Meet Our Doctors',
    doctorsLead: 'Experienced, empathetic specialists committed to your recovery.',
    doctors: [
      { name: 'Dr. R. K. Sharma', spec: 'General Physician & MD', exp: '18 yrs exp' },
      { name: 'Dr. Anjali Verma', spec: 'Gynaecologist (MS)', exp: '12 yrs exp' },
      { name: 'Dr. Amit Kumar', spec: 'Orthopaedic Surgeon', exp: '10 yrs exp' },
      { name: 'Dr. Neha Singh', spec: 'Paediatrician (MD)', exp: '9 yrs exp' },
    ],
    aboutTitle: 'About Royal Hospital',
    aboutLead: 'Care you can trust \u2014 24 hours a day, at Muzaffarpur.',
    aboutP1: 'Muzaffarpur  Hospital has grown into a trusted name for round-the-clock medical care on NH 28. From simple fevers to major surgeries, our team is here for you every hour of every day.',
    aboutP2: 'We are especially proud to be empanelled under the Ayushman Bharat scheme, which allows us to provide completely free treatment and surgeries to eligible patients \u2014 a service that has already helped hundreds of families in and around Muzaffarpur.',
    ownerMsg: 'A Message from the Administrator',
    ownerQuote: '\u201cHealthcare should never be denied because of cost or time. Our doors are open 24 hours and Ayushman Bharat patients are always welcome.\u201d',
    ownerName: 'Hospital Administrator',
    apptTitle: 'Book an Appointment',
    apptLead: 'Fill this quick form or call our helpline. We\u2019ll confirm within 24 hours.',
    form: { name: 'Full Name', phone: 'Phone Number', dept: 'Department', date: 'Preferred Date', message: 'Symptoms / Notes (optional)', ayushman: 'I have an Ayushman Bharat card', submit: 'Request Appointment', success: 'Thank you! Our team will call you shortly.' },
    galleryTitle: 'Inside Our Hospital',
    galleryLead: 'A clean, calming environment built for healing.',
    testimonialsTitle: 'What Patients Say',
    contactTitle: 'Reach Us Any Time',
    contactLead: 'Located at Muzaffarpur, NH 28 \u2014 open 24 hours.',
    address: 'Muzaffarpur  Hospital,\nMuzaffarpur, Bihar 842002',
    hours: 'Open 24 hours\n\nEmergency: Anytime',
    faqTitle: 'Ayushman Bharat FAQs',
    faqs: [
      { q: 'What treatments are free under Ayushman Bharat here?', a: 'Consultation, admission, medicines, surgery and post-op care are covered for eligible cardholders \u2014 completely cashless.' },
      { q: 'How do I check if I\u2019m eligible?', a: 'Just walk in or call us at 099999 99999. Our helpdesk will verify your eligibility using your Aadhaar or ration card in a few minutes.' },
      { q: 'Which documents should I bring?', a: 'Ayushman card (or PMJAY letter), Aadhaar card, and any previous prescriptions or test reports if available.' },
      { q: 'Is emergency treatment available at night?', a: 'Yes. Our emergency department, doctors and pharmacy are operational 24 hours a day, all 7 days.' },
      { q: 'Is ambulance service available?', a: 'Yes, we provide 24-hour ambulance service for pickup and inter-hospital transfers.' },
    ]
  },
  hi: {
    nav: { home: '\u0939\u094b\u092e', about: '\u0939\u092e\u093e\u0930\u0947 \u092c\u093e\u0930\u0947 \u092e\u0947\u0902', departments: '\u0935\u093f\u092d\u093e\u0917', doctors: '\u0921\u0949\u0915\u094d\u091f\u0930', ayushman: '\u0906\u092f\u0941\u0937\u094d\u092e\u093e\u0928 \u092d\u093e\u0930\u0924', facilities: '\u0938\u0941\u0935\u093f\u0927\u093e\u090f\u0902', gallery: '\u0917\u0948\u0932\u0930\u0940', contact: '\u0938\u0902\u092a\u0930\u094d\u0915' },
    cta: { book: '\u0905\u092a\u0949\u0907\u0902\u091f\u092e\u0947\u0902\u091f \u092c\u0941\u0915 \u0915\u0930\u0947\u0902', call: '\u0915\u0949\u0932 \u0915\u0930\u0947\u0902', whatsapp: '\u0935\u094d\u0939\u093e\u091f\u094d\u0938\u090f\u092a', emergency: '\u0906\u092a\u093e\u0924\u0915\u093e\u0932', directions: '\u0930\u093e\u0938\u094d\u0924\u093e \u0926\u0947\u0916\u0947\u0902', open: '24 \u0918\u0902\u091f\u0947 \u0916\u0941\u0932\u093e' },
    top: '\u0906\u092f\u0941\u0937\u094d\u092e\u093e\u0928 \u092d\u093e\u0930\u0924 \u0938\u0942\u091a\u0940\u092c\u0926\u094d\u0927 \u00b7 \u092e\u0941\u092b\u094d\u0924 \u0907\u0932\u093e\u091c \u0935 \u0938\u0930\u094d\u091c\u0930\u0940 \u0909\u092a\u0932\u092c\u094d\u0927 \u00b7 \u092a\u093e\u0924\u094d\u0930\u0924\u093e \u091c\u093e\u0928\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u0915\u0949\u0932 \u0915\u0930\u0947\u0902',
    hero: {
      badge: '24/7 \u0906\u092a\u093e\u0924\u0915\u093e\u0932 \u00b7 \u0905\u092d\u0940 \u0916\u0941\u0932\u093e',
      title1: '\u092d\u0930\u094b\u0938\u0947\u092e\u0902\u0926 \u0907\u0932\u093e\u091c,',
      title2: '\u0915\u092d\u0940 \u092d\u0940, \u0915\u094b\u0908 \u092d\u0940 \u0938\u092e\u092f',
      subtitle: '\u092e\u0941\u091c\u092b\u094d\u092b\u0930\u092a\u0941\u0930 \u0930\u0949\u092f\u0932 \u0939\u0949\u0938\u094d\u092a\u093f\u091f\u0932 \u2014 NH 28 \u092a\u0930 \u0938\u094d\u0925\u093f\u0924, 24 \u0918\u0902\u091f\u0947 \u0906\u092a\u093e\u0924\u0915\u093e\u0932\u0940\u0928 \u0938\u0947\u0935\u093e, \u0906\u0927\u0941\u0928\u093f\u0915 \u0938\u0941\u0935\u093f\u0927\u093e\u090f\u0902 \u0914\u0930 \u0906\u092f\u0941\u0937\u094d\u092e\u093e\u0928 \u092d\u093e\u0930\u0924 \u0915\u0947 \u0924\u0939\u0924 \u092e\u0941\u092b\u094d\u0924 \u0907\u0932\u093e\u091c \u0935 \u0938\u0930\u094d\u091c\u0930\u0940\u0964',
      cta1: '\u0905\u092a\u0949\u0907\u0902\u091f\u092e\u0947\u0902\u091f \u092c\u0941\u0915 \u0915\u0930\u0947\u0902',
      cta2: '\u0906\u092a\u093e\u0924\u0915\u093e\u0932 \u0915\u0949\u0932',
      trust: '\u0917\u0942\u0917\u0932 \u092a\u0930 171+ \u092e\u0930\u0940\u091c\u094b\u0902 \u0926\u094d\u0935\u093e\u0930\u093e 4.8\u2605 \u0930\u0947\u091f\u093f\u0902\u0917'
    },
    stats: [
      { n: '24/7', l: '\u0906\u092a\u093e\u0924\u0915\u093e\u0932\u0940\u0928 \u0938\u0947\u0935\u093e' },
      { n: '171+', l: '\u0938\u0924\u094d\u092f\u093e\u092a\u093f\u0924 \u0930\u093f\u0935\u094d\u092f\u0942' },
      { n: '4.8\u2605', l: '\u0917\u0942\u0917\u0932 \u0930\u0947\u091f\u093f\u0902\u0917' },
      { n: '15+', l: '\u0935\u093f\u0936\u0947\u0937\u091c\u094d\u091e' },
    ],
    ayushmanBanner: {
      title: '\u0906\u092f\u0941\u0937\u094d\u092e\u093e\u0928 \u092d\u093e\u0930\u0924 \u2014 \u092e\u0941\u092b\u094d\u0924 \u0907\u0932\u093e\u091c \u0935 \u0938\u0930\u094d\u091c\u0930\u0940',
      lead: '\u0939\u092e PM-JAY \u0915\u0947 \u0924\u0939\u0924 \u0938\u0942\u091a\u0940\u092c\u0926\u094d\u0927 \u0939\u0948\u0902\u0964 \u0905\u092a\u0928\u093e \u0906\u092f\u0941\u0937\u094d\u092e\u093e\u0928 \u0915\u093e\u0930\u094d\u0921 \u0932\u0947\u0915\u0930 \u0906\u0907\u090f \u2014 \u0917\u0941\u0923\u0935\u0924\u094d\u0924\u093e\u092a\u0942\u0930\u094d\u0923 \u0907\u0932\u093e\u091c \u092e\u0941\u092b\u094d\u0924 \u092a\u093e\u090f\u0902\u0964 \u092a\u093e\u0924\u094d\u0930\u0924\u093e \u091c\u093e\u0928\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u0915\u0949\u0932 \u0915\u0930\u0947\u0902\u0964',
      bullets: ['\u092e\u0941\u092b\u094d\u0924 \u092a\u0930\u093e\u092e\u0930\u094d\u0936', '\u092d\u0930\u094d\u0924\u0940 \u0915\u0947 \u0926\u094c\u0930\u093e\u0928 \u092e\u0941\u092b\u094d\u0924 \u0926\u0935\u093e\u0908', '\u0915\u0948\u0936\u0932\u0947\u0938 \u0938\u0930\u094d\u091c\u0930\u0940', '\u0938\u094d\u0925\u0932 \u092a\u0930 \u0915\u093e\u0930\u094d\u0921 \u091c\u093e\u0902\u091a'],
      cta: '\u092e\u0947\u0930\u0940 \u092a\u093e\u0924\u094d\u0930\u0924\u093e \u091c\u093e\u0902\u091a\u0947\u0902'
    },
    deptTitle: '\u0939\u092e\u093e\u0930\u0947 \u0935\u093f\u092d\u093e\u0917',
    deptLead: '\u0938\u092d\u0940 \u0935\u093f\u0936\u0947\u0937\u091c\u094d\u091e\u0924\u093e\u0913\u0902 \u092e\u0947\u0902 \u0938\u092e\u094d\u092a\u0942\u0930\u094d\u0923 \u0926\u0947\u0916\u092d\u093e\u0932 \u2014 \u090f\u0915 \u0939\u0940 \u091b\u0924 \u0915\u0947 \u0928\u0940\u091a\u0947\u0964',
    departments: [
      { icon: 'Stethoscope', name: '\u091c\u0928\u0930\u0932 \u092e\u0947\u0921\u093f\u0938\u093f\u0928', desc: '\u092c\u0941\u0916\u093e\u0930, \u0938\u0902\u0915\u094d\u0930\u092e\u0923, \u092e\u0927\u0941\u092e\u0947\u0939, BP \u0935 \u0928\u093f\u092f\u092e\u093f\u0924 \u092c\u0940\u092e\u093e\u0930\u093f\u092f\u094b\u0902 \u0915\u093e \u0907\u0932\u093e\u091c\u0964' },
      { icon: 'Scissors', name: '\u091c\u0928\u0930\u0932 \u0938\u0930\u094d\u091c\u0930\u0940', desc: '\u0939\u0930\u094d\u0928\u093f\u092f\u093e, \u092a\u093f\u0924\u094d\u0924\u0947 \u0915\u0940 \u092a\u0925\u0930\u0940, \u090f\u092a\u0947\u0902\u0921\u093f\u0915\u094d\u0938 \u0938\u0939\u093f\u0924 \u0938\u0941\u0930\u0915\u094d\u0937\u093f\u0924 \u0938\u0930\u094d\u091c\u0930\u0940\u0964' },
      { icon: 'HeartPulse', name: '\u0939\u0943\u0926\u092f \u0930\u094b\u0917', desc: 'ECG, \u0939\u0943\u0926\u092f \u091c\u093e\u0902\u091a \u0935 \u0939\u0943\u0926\u092f \u0930\u094b\u0917\u094b\u0902 \u0915\u0947 \u0932\u093f\u090f \u0930\u0947\u092b\u0930\u0932\u0964' },
      { icon: 'Baby', name: '\u0938\u094d\u0924\u094d\u0930\u0940 \u0930\u094b\u0917 \u0935 \u092a\u094d\u0930\u0938\u0942\u0924\u093f', desc: '\u0917\u0930\u094d\u092d\u093e\u0935\u0938\u094d\u0925\u093e \u0926\u0947\u0916\u092d\u093e\u0932, \u0938\u0941\u0930\u0915\u094d\u0937\u093f\u0924 \u092a\u094d\u0930\u0938\u0935 \u0935 \u092e\u0939\u093f\u0932\u093e \u0938\u094d\u0935\u093e\u0938\u094d\u0925\u094d\u092f \u0935\u093f\u0936\u0947\u0937\u091c\u094d\u091e\u0964' },
      { icon: 'Bone', name: '\u0939\u0921\u094d\u0921\u0940 \u0930\u094b\u0917', desc: '\u092b\u094d\u0930\u0948\u0915\u094d\u091a\u0930, \u091c\u094b\u0921\u093c \u0926\u0930\u094d\u0926, \u0916\u0947\u0932 \u091a\u094b\u091f \u0935 \u0938\u0930\u094d\u091c\u0930\u0940\u0964' },
      { icon: 'Activity', name: '\u0906\u092a\u093e\u0924\u0915\u093e\u0932 \u0935 \u091f\u094d\u0930\u094c\u092e\u093e', desc: '24 \u0918\u0902\u091f\u0947 \u0906\u092a\u093e\u0924\u0915\u093e\u0932\u0940\u0928 \u0938\u0947\u0935\u093e \u2014 \u0939\u0930 \u0918\u0902\u091f\u0947 \u091f\u094d\u0930\u0947\u0928\u094d\u0921 \u0938\u094d\u091f\u093e\u092b\u0964' },
      { icon: 'Brain', name: '\u0928\u094d\u092f\u0942\u0930\u094b\u0932\u0949\u091c\u0940', desc: '\u0938\u094d\u091f\u094d\u0930\u094b\u0915, \u0926\u094c\u0930\u0947, \u0938\u093f\u0930\u0926\u0930\u094d\u0926 \u0906\u0926\u093f \u092a\u0930\u093e\u092e\u0930\u094d\u0936\u0964' },
      { icon: 'Eye', name: '\u0908\u090f\u0928\u091f\u0940 \u0935 \u0928\u0947\u0924\u094d\u0930', desc: '\u0915\u093e\u0928, \u0928\u093e\u0915, \u0917\u0932\u093e \u0935 \u0906\u0902\u0916\u094b\u0902 \u0938\u0947 \u0938\u0902\u092c\u0902\u0927\u093f\u0924 \u092a\u0930\u093e\u092e\u0930\u094d\u0936\u0964' },
    ],
    facTitle: '\u0906\u0927\u0941\u0928\u093f\u0915 \u0938\u0941\u0935\u093f\u0927\u093e\u090f\u0902',
    facLead: '\u092e\u0930\u0940\u091c\u094b\u0902 \u0915\u0947 \u0932\u093f\u090f \u091c\u093c\u0930\u0942\u0930\u0940 \u0939\u0930 \u091a\u0940\u091c\u093c \u2014 24 \u0918\u0902\u091f\u0947 \u0909\u092a\u0932\u092c\u094d\u0927\u0964',
    facilities: [
      { icon: 'Ambulance', title: '24 \u0918\u0902\u091f\u0947 \u090f\u0902\u092c\u0941\u0932\u0947\u0902\u0938', desc: '\u092a\u094d\u0930\u0936\u093f\u0915\u094d\u0937\u093f\u0924 \u092a\u0948\u0930\u093e\u092e\u0947\u0921\u093f\u0915\u094d\u0938 \u0915\u0947 \u0938\u093e\u0925 \u090f\u0902\u092c\u0941\u0932\u0947\u0902\u0938 \u0938\u0947\u0935\u093e\u0964' },
      { icon: 'Activity', title: 'ICU \u0935 \u0915\u094d\u0930\u093f\u091f\u093f\u0915\u0932 \u0915\u0947\u092f\u0930', desc: '\u092e\u0949\u0928\u093f\u091f\u0930\u0921 \u092c\u0947\u0921 \u0935 \u0932\u093e\u0907\u092b-\u0938\u092a\u094b\u0930\u094d\u091f \u0938\u093f\u0938\u094d\u091f\u092e\u0964' },
      { icon: 'Pill', title: '\u0911\u0928-\u0938\u093e\u0907\u091f \u092b\u093e\u0930\u094d\u092e\u0947\u0938\u0940', desc: '\u0905\u0938\u094d\u092a\u0924\u093e\u0932 \u0915\u0947 \u0905\u0902\u0926\u0930 24 \u0918\u0902\u091f\u0947 \u0926\u0935\u093e\u0908\u0964' },
      { icon: 'FileText', title: '\u091c\u093e\u0902\u091a \u0935 \u0932\u0948\u092c', desc: 'X-\u0930\u0947, ECG, \u0905\u0932\u094d\u091f\u094d\u0930\u093e\u0938\u093e\u0909\u0902\u0921 \u0935 \u092a\u0948\u0925\u094b\u0932\u0949\u091c\u0940 \u091c\u093e\u0902\u091a\u0964' },
      { icon: 'ShieldCheck', title: '\u0906\u092f\u0941\u0937\u094d\u092e\u093e\u0928 \u0915\u0948\u0936\u0932\u0947\u0938', desc: '\u092a\u093e\u0924\u094d\u0930 \u092e\u0930\u0940\u091c\u094b\u0902 \u0915\u0947 \u0932\u093f\u090f \u0915\u0948\u0936\u0932\u0947\u0938 \u0907\u0932\u093e\u091c\u0964' },
      { icon: 'IndianRupee', title: '\u0915\u092e \u0916\u0930\u094d\u091a', desc: '\u092f\u094b\u091c\u0928\u093e \u0938\u0947 \u092c\u093e\u0939\u0930 \u0915\u0947 \u092e\u0930\u0940\u091c\u094b\u0902 \u0915\u0947 \u0932\u093f\u090f \u0915\u092e \u092c\u091c\u091f \u0926\u0930\u0947\u0902\u0964' },
    ],
    doctorsTitle: '\u0939\u092e\u093e\u0930\u0947 \u0921\u0949\u0915\u094d\u091f\u0930',
    doctorsLead: '\u0905\u0928\u0941\u092d\u0935\u0940 \u0935 \u0938\u0939\u093e\u0928\u0941\u092d\u0942\u0924\u093f\u092a\u0942\u0930\u094d\u0923 \u0935\u093f\u0936\u0947\u0937\u091c\u094d\u091e\u0964',
    doctors: [
      { name: '\u0921\u0949. \u0906\u0930. \u0915\u0947. \u0936\u0930\u094d\u092e\u093e', spec: '\u091c\u0928\u0930\u0932 \u092b\u093f\u091c\u093c\u0940\u0936\u093f\u092f\u0928 (MD)', exp: '18 \u0938\u093e\u0932 \u0905\u0928\u0941\u092d\u0935' },
      { name: '\u0921\u0949. \u0905\u0902\u091c\u0932\u093f \u0935\u0930\u094d\u092e\u093e', spec: '\u0938\u094d\u0924\u094d\u0930\u0940 \u0930\u094b\u0917 (MS)', exp: '12 \u0938\u093e\u0932 \u0905\u0928\u0941\u092d\u0935' },
      { name: '\u0921\u0949. \u0905\u092e\u093f\u0924 \u0915\u0941\u092e\u093e\u0930', spec: '\u0939\u0921\u094d\u0921\u0940 \u0930\u094b\u0917 \u0938\u0930\u094d\u091c\u0928', exp: '10 \u0938\u093e\u0932 \u0905\u0928\u0941\u092d\u0935' },
      { name: '\u0921\u0949. \u0928\u0947\u0939\u093e \u0938\u093f\u0902\u0939', spec: '\u092c\u093e\u0932 \u0930\u094b\u0917 (MD)', exp: '9 \u0938\u093e\u0932 \u0905\u0928\u0941\u092d\u0935' },
    ],
    aboutTitle: '\u0930\u0949\u092f\u0932 \u0939\u0949\u0938\u094d\u092a\u093f\u091f\u0932 \u0915\u0947 \u092c\u093e\u0930\u0947 \u092e\u0947\u0902',
    aboutLead: '\u0915\u091a\u094d\u091a\u0940 \u092a\u0915\u094d\u0915\u0940 \u091a\u094c\u0915 \u092a\u0930 24 \u0918\u0902\u091f\u0947 \u092d\u0930\u094b\u0938\u0947\u092e\u0902\u0926 \u0907\u0932\u093e\u091c\u0964',
    aboutP1: '\u092e\u0941\u091c\u092b\u094d\u092b\u0930\u092a\u0941\u0930 \u0930\u0949\u092f\u0932 \u0939\u0949\u0938\u094d\u092a\u093f\u091f\u0932 NH 28 \u092a\u0930 24 \u0918\u0902\u091f\u0947 \u091a\u0932\u0928\u0947 \u0935\u093e\u0932\u093e \u090f\u0915 \u092d\u0930\u094b\u0938\u0947\u092e\u0902\u0926 \u0928\u093e\u092e \u092c\u0928 \u091a\u0941\u0915\u093e \u0939\u0948\u0964 \u0938\u093e\u0927\u093e\u0930\u0923 \u092c\u0941\u0916\u093e\u0930 \u0938\u0947 \u0932\u0947\u0915\u0930 \u092c\u0921\u093c\u0940 \u0938\u0930\u094d\u091c\u0930\u0940 \u0924\u0915 \u2014 \u0939\u092e\u093e\u0930\u0940 \u091f\u0940\u092e \u0939\u0930 \u0918\u0902\u091f\u0947 \u0906\u092a\u0915\u0940 \u0938\u0947\u0935\u093e \u092e\u0947\u0902 \u0939\u0948\u0964',
    aboutP2: '\u0939\u092e\u0947\u0902 \u0917\u0930\u094d\u0935 \u0939\u0948 \u0915\u093f \u0939\u092e \u0906\u092f\u0941\u0937\u094d\u092e\u093e\u0928 \u092d\u093e\u0930\u0924 \u092f\u094b\u091c\u0928\u093e \u0915\u0947 \u0924\u0939\u0924 \u0938\u0942\u091a\u0940\u092c\u0926\u094d\u0927 \u0939\u0948\u0902 \u2014 \u091c\u093f\u0938\u0938\u0947 \u092a\u093e\u0924\u094d\u0930 \u092e\u0930\u0940\u091c\u094b\u0902 \u0915\u094b \u092c\u093f\u0932\u094d\u0915\u0941\u0932 \u092e\u0941\u092b\u094d\u0924 \u0907\u0932\u093e\u091c \u0935 \u0938\u0930\u094d\u091c\u0930\u0940 \u092e\u093f\u0932\u0924\u0940 \u0939\u0948\u0964 \u0907\u0938 \u0938\u0947\u0935\u093e \u0938\u0947 \u092e\u0941\u091c\u092b\u094d\u092b\u0930\u092a\u0941\u0930 \u0915\u0947 \u0938\u0948\u0915\u0921\u093c\u094b\u0902 \u092a\u0930\u093f\u0935\u093e\u0930 \u0932\u093e\u092d\u093e\u0928\u094d\u0935\u093f\u0924 \u0939\u094b \u091a\u0941\u0915\u0947 \u0939\u0948\u0902\u0964',
    ownerMsg: '\u092a\u094d\u0930\u0936\u093e\u0938\u0915 \u0915\u093e \u0938\u0902\u0926\u0947\u0936',
    ownerQuote: '\u201c\u0938\u094d\u0935\u093e\u0938\u094d\u0925\u094d\u092f \u0938\u0947\u0935\u093e \u0915\u092d\u0940 \u092d\u0940 \u092a\u0948\u0938\u0947 \u092f\u093e \u0938\u092e\u092f \u0915\u0947 \u0915\u093e\u0930\u0923 \u0930\u0941\u0915\u0928\u0940 \u0928\u0939\u0940\u0902 \u091a\u093e\u0939\u093f\u090f\u0964 \u0939\u092e\u093e\u0930\u0947 \u0926\u094d\u0935\u093e\u0930 24 \u0918\u0902\u091f\u0947 \u0916\u0941\u0932\u0947 \u0939\u0948\u0902 \u0914\u0930 \u0906\u092f\u0941\u0937\u094d\u092e\u093e\u0928 \u092e\u0930\u0940\u091c\u094b\u0902 \u0915\u093e \u0939\u092e\u0947\u0936\u093e \u0938\u094d\u0935\u093e\u0917\u0924 \u0939\u0948\u0964\u201d',
    ownerName: '\u0905\u0938\u094d\u092a\u0924\u093e\u0932 \u092a\u094d\u0930\u0936\u093e\u0938\u0915',
    apptTitle: '\u0905\u092a\u0949\u0907\u0902\u091f\u092e\u0947\u0902\u091f \u092c\u0941\u0915 \u0915\u0930\u0947\u0902',
    apptLead: '\u092f\u0939 \u091b\u094b\u091f\u093e \u092b\u0949\u0930\u094d\u092e \u092d\u0930\u0947\u0902 \u092f\u093e \u0939\u0947\u0932\u094d\u092a\u0932\u093e\u0907\u0928 \u092a\u0930 \u0915\u0949\u0932 \u0915\u0930\u0947\u0902\u0964',
    form: { name: '\u092a\u0942\u0930\u093e \u0928\u093e\u092e', phone: '\u092b\u093c\u094b\u0928 \u0928\u0902\u092c\u0930', dept: '\u0935\u093f\u092d\u093e\u0917', date: '\u092a\u0938\u0902\u0926\u0940\u0926\u093e \u0924\u093e\u0930\u0940\u0916\u093c', message: '\u0932\u0915\u094d\u0937\u0923 / \u091f\u093f\u092a\u094d\u092a\u0923\u0940 (\u0935\u0948\u0915\u0932\u094d\u092a\u093f\u0915)', ayushman: '\u092e\u0947\u0930\u0947 \u092a\u093e\u0938 \u0906\u092f\u0941\u0937\u094d\u092e\u093e\u0928 \u092d\u093e\u0930\u0924 \u0915\u093e\u0930\u094d\u0921 \u0939\u0948', submit: '\u0905\u092a\u0949\u0907\u0902\u091f\u092e\u0947\u0902\u091f \u092e\u093e\u0902\u0917\u0947\u0902', success: '\u0927\u0928\u094d\u092f\u0935\u093e\u0926! \u0939\u092e\u093e\u0930\u0940 \u091f\u0940\u092e \u091c\u0932\u094d\u0926 \u0906\u092a\u0915\u094b \u0915\u0949\u0932 \u0915\u0930\u0947\u0917\u0940\u0964' },
    galleryTitle: '\u0905\u0938\u094d\u092a\u0924\u093e\u0932 \u0915\u0940 \u091d\u0932\u0915',
    galleryLead: '\u0938\u094d\u0935\u091a\u094d\u091b, \u0936\u093e\u0902\u0924 \u0935\u093e\u0924\u093e\u0935\u0930\u0923 \u2014 \u0938\u094d\u0935\u093e\u0938\u094d\u0925\u094d\u092f\u0932\u093e\u092d \u0915\u0947 \u0932\u093f\u090f\u0964',
    testimonialsTitle: '\u092e\u0930\u0940\u091c \u0915\u094d\u092f\u093e \u0915\u0939\u0924\u0947 \u0939\u0948\u0902',
    contactTitle: '\u0915\u092d\u0940 \u092d\u0940 \u0938\u0902\u092a\u0930\u094d\u0915 \u0915\u0930\u0947\u0902',
    contactLead: '\u0915\u091a\u094d\u091a\u0940 \u092a\u0915\u094d\u0915\u0940 \u091a\u094c\u0915, NH 28 \u2014 24 \u0918\u0902\u091f\u0947 \u0916\u0941\u0932\u093e\u0964',
    address: '\u092e\u0941\u091c\u092b\u094d\u092b\u0930\u092a\u0941\u0930 \u0930\u0949\u092f\u0932 \u0939\u0949\u0938\u094d\u092a\u093f\u091f\u0932,\n\u0915\u091a\u094d\u091a\u0940 \u092a\u0915\u094d\u0915\u0940 \u091a\u094c\u0915, NH 28,\n\u092e\u0941\u091c\u092b\u094d\u092b\u0930\u092a\u0941\u0930, \u092c\u093f\u0939\u093e\u0930 842002',
    hours: '24 \u0918\u0902\u091f\u0947 \u0916\u0941\u0932\u093e\n\n\u0906\u092a\u093e\u0924\u0915\u093e\u0932: \u0915\u092d\u0940 \u092d\u0940',
    faqTitle: '\u0906\u092f\u0941\u0937\u094d\u092e\u093e\u0928 \u092d\u093e\u0930\u0924 \u0938\u0902\u092c\u0902\u0927\u0940 \u092a\u094d\u0930\u0936\u094d\u0928',
    faqs: [
      { q: '\u092f\u0939\u093e\u0902 \u0906\u092f\u0941\u0937\u094d\u092e\u093e\u0928 \u0915\u0947 \u0924\u0939\u0924 \u0915\u094c\u0928 \u0938\u093e \u0907\u0932\u093e\u091c \u092e\u0941\u092b\u094d\u0924 \u0939\u0948?', a: '\u092a\u0930\u093e\u092e\u0930\u094d\u0936, \u092d\u0930\u094d\u0924\u0940, \u0926\u0935\u093e\u0908, \u0938\u0930\u094d\u091c\u0930\u0940 \u0914\u0930 \u092a\u094b\u0938\u094d\u091f-\u0911\u092a \u0926\u0947\u0916\u092d\u093e\u0932 \u2014 \u092a\u093e\u0924\u094d\u0930 \u0915\u093e\u0930\u094d\u0921\u0927\u093e\u0930\u0915\u094b\u0902 \u0915\u0947 \u0932\u093f\u090f \u092c\u093f\u0932\u094d\u0915\u0941\u0932 \u0915\u0948\u0936\u0932\u0947\u0938\u0964' },
      { q: '\u092a\u093e\u0924\u094d\u0930\u0924\u093e \u0915\u0948\u0938\u0947 \u091a\u0947\u0915 \u0915\u0930\u0947\u0902?', a: '\u0938\u0940\u0927\u0947 \u0906\u090f\u0902 \u092f\u093e 099999 99999 \u092a\u0930 \u0915\u0949\u0932 \u0915\u0930\u0947\u0902\u0964 \u0906\u0927\u093e\u0930 \u092f\u093e \u0930\u093e\u0936\u0928 \u0915\u093e\u0930\u094d\u0921 \u0938\u0947 \u091c\u093e\u0902\u091a \u0915\u094d\u0937\u0923\u094b\u0902 \u092e\u0947\u0902 \u0939\u094b \u091c\u093e\u0924\u0940 \u0939\u0948\u0964' },
      { q: '\u0915\u094c\u0928 \u0938\u0947 \u0926\u0938\u094d\u0924\u093e\u0935\u0947\u091c\u093c \u091a\u093e\u0939\u093f\u090f?', a: '\u0906\u092f\u0941\u0937\u094d\u092e\u093e\u0928 \u0915\u093e\u0930\u094d\u0921 (\u092f\u093e PMJAY \u092a\u0924\u094d\u0930), \u0906\u0927\u093e\u0930 \u0915\u093e\u0930\u094d\u0921, \u0914\u0930 \u092a\u0941\u0930\u093e\u0928\u0947 \u092a\u0930\u094d\u091a\u0947/\u091c\u093e\u0902\u091a \u0930\u093f\u092a\u094b\u0930\u094d\u091f\u0964' },
      { q: '\u0915\u094d\u092f\u093e \u0930\u093e\u0924 \u092e\u0947\u0902 \u0906\u092a\u093e\u0924\u0915\u093e\u0932\u0940\u0928 \u0907\u0932\u093e\u091c \u092e\u093f\u0932\u0924\u093e \u0939\u0948?', a: '\u0939\u093e\u0902\u0964 \u0906\u092a\u093e\u0924\u0915\u093e\u0932 \u0935\u093f\u092d\u093e\u0917, \u0921\u0949\u0915\u094d\u091f\u0930 \u0914\u0930 \u092b\u093e\u0930\u094d\u092e\u0947\u0938\u0940 24 \u0918\u0902\u091f\u0947 \u0916\u0941\u0932\u0947 \u0939\u0948\u0902\u0964' },
      { q: '\u0915\u094d\u092f\u093e \u090f\u0902\u092c\u0941\u0932\u0947\u0902\u0938 \u0938\u0947\u0935\u093e \u0909\u092a\u0932\u092c\u094d\u0927 \u0939\u0948?', a: '\u0939\u093e\u0902, 24 \u0918\u0902\u091f\u0947 \u090f\u0902\u092c\u0941\u0932\u0947\u0902\u0938 \u0938\u0947\u0935\u093e \u0909\u092a\u0932\u092c\u094d\u0927 \u0939\u0948\u0964' },
    ]
  }
}

const iconMap = { Stethoscope, Scissors, HeartPulse, Baby, Bone, Activity, Brain, Eye, Ambulance, Pill, FileText, ShieldCheck, IndianRupee, Heart }

/* -------------------- Reveal wrapper -------------------- */
function Reveal({ children, delay = 0, y = 30 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >{children}</motion.div>
  )
}

/* -------------------- Count Up -------------------- */
function CountUp({ value }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [display, setDisplay] = useState(value)
  useEffect(() => {
    if (!inView) return
    const match = value.match(/^([\d.]+)(.*)$/)
    if (!match) { setDisplay(value); return }
    const num = parseFloat(match[1])
    const suffix = match[2] || ''
    const isDecimal = match[1].includes('.')
    if (isNaN(num)) { setDisplay(value); return }
    const start = 0
    const duration = 1400
    const startTime = performance.now()
    const tick = (t) => {
      const p = Math.min(1, (t - startTime) / duration)
      const cur = start + (num - start) * p
      const shown = isDecimal ? cur.toFixed(1) : Math.floor(cur).toString()
      setDisplay(shown + suffix)
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [inView, value])
  return <span ref={ref}>{display}</span>
}

/* -------------------- Top Ticker -------------------- */
function TopTicker({ t }) {
  return (
    <div className="bg-gradient-to-r from-red-600 via-red-500 to-orange-500 text-white text-xs md:text-sm overflow-hidden relative">
      <div className="container mx-auto px-4 py-1.5 flex items-center gap-4">
        <div className="hidden md:flex items-center gap-1.5 font-bold shrink-0">
          <Siren className="w-3.5 h-3.5" />24/7
        </div>
        <div className="flex-1 overflow-hidden">
          <div className="whitespace-nowrap animate-ticker font-medium">
            <BadgeCheck className="w-3.5 h-3.5 inline mr-1" />{t.top}
          </div>
        </div>
        <a href={`tel:${PHONE}`} className="hidden md:flex items-center gap-1 font-bold shrink-0 hover:underline">
          <Phone className="w-3.5 h-3.5" />{PHONE_DISP}
        </a>
      </div>
    </div>
  )
}

/* -------------------- Navbar -------------------- */
function Navbar({ lang, setLang, t }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [])
  const links = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'departments', label: t.nav.departments },
    { id: 'doctors', label: t.nav.doctors },
    { id: 'ayushman', label: t.nav.ayushman },
    { id: 'facilities', label: t.nav.facilities },
    { id: 'gallery', label: t.nav.gallery },
    { id: 'contact', label: t.nav.contact },
  ]
  return (
    <>
      <TopTicker t={t} />
      <header className={`sticky top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur shadow-md py-2' : 'bg-white/90 backdrop-blur-sm py-3'}`}>
        <div className="container mx-auto px-4 flex items-center justify-between gap-2">
          <a href="#home" className="flex items-center gap-2.5 min-w-0">
            <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-sky-600 to-cyan-500 flex items-center justify-center shadow-md shrink-0">
              <HeartPulse className="w-6 h-6 text-white" strokeWidth={2.5} />
              <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white animate-soft-pulse" />
            </div>
            <div className="leading-tight min-w-0">
              <div className="font-extrabold text-slate-900 text-sm md:text-base truncate">Muzaffarpur  Hospital</div>
              <div className="text-[10px] md:text-xs text-slate-500 truncate">Muzaffarpur, NH 28</div>
            </div>
          </a>
          <nav className="hidden xl:flex items-center gap-0.5">
            {links.map(l => (
              <a key={l.id} href={`#${l.id}`} className="px-2.5 py-2 text-sm font-medium text-slate-700 hover:text-sky-600 transition-colors">{l.label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
              className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-full border border-slate-200 text-xs font-semibold text-slate-700 hover:border-sky-400 hover:text-sky-600 transition"
              aria-label="Toggle language"
            >
              <Globe className="w-3.5 h-3.5" />
              {lang === 'en' ? 'हिंदी' : 'English'}
            </button>
            <a href={`tel:${PHONE}`} className="hidden md:inline-flex">
              <Button className="bg-red-600 hover:bg-red-700 text-white shadow-md animate-emergency">
                <Siren className="w-4 h-4 mr-1" />{t.cta.emergency}
              </Button>
            </a>
            <a href="#appointment" className="hidden md:inline-flex">
              <Button className="bg-gradient-to-r from-sky-600 to-cyan-500 hover:from-sky-700 hover:to-cyan-600 text-white shadow-md">
                <Calendar className="w-4 h-4 mr-1" />{t.cta.book}
              </Button>
            </a>
            <button className="xl:hidden p-2 rounded-md hover:bg-slate-100" onClick={() => setOpen(true)} aria-label="Open menu">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 bg-black/50 z-[60] xl:hidden" onClick={() => setOpen(false)} />
            <motion.aside
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="fixed right-0 top-0 bottom-0 w-[85%] max-w-sm bg-white z-[70] xl:hidden shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between p-4 border-b">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-600 to-cyan-500 flex items-center justify-center">
                    <HeartPulse className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-bold text-sm">Royal Hospital</span>
                </div>
                <button onClick={() => setOpen(false)} className="p-2"><X className="w-5 h-5" /></button>
              </div>
              <nav className="flex-1 overflow-y-auto p-4 flex flex-col gap-1">
                {links.map(l => (
                  <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)} className="px-4 py-3 rounded-lg text-base font-medium text-slate-800 hover:bg-sky-50 hover:text-sky-600 min-h-[44px] flex items-center">
                    {l.label}
                    <ChevronRight className="w-4 h-4 ml-auto opacity-40" />
                  </a>
                ))}
              </nav>
              <div className="p-4 border-t space-y-2">
                <button
                  onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-lg border font-semibold min-h-[44px]"
                >
                  <Globe className="w-4 h-4" />{lang === 'en' ? 'हिंदी में देखें' : 'View in English'}
                </button>
                <a href={`tel:${PHONE}`} onClick={() => setOpen(false)} className="block">
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white h-12">
                    <Siren className="w-4 h-4 mr-1" />{t.cta.emergency} · {PHONE_DISP}
                  </Button>
                </a>
                <a href="#appointment" onClick={() => setOpen(false)} className="block">
                  <Button className="w-full bg-gradient-to-r from-sky-600 to-cyan-500 text-white h-12">
                    <Calendar className="w-4 h-4 mr-1" />{t.cta.book}
                  </Button>
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

/* -------------------- Hero -------------------- */
function Hero({ t }) {
  return (
    <section id="home" className="relative pt-10 md:pt-16 pb-16 md:pb-24 overflow-hidden hero-medical text-white">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 800 400" preserveAspectRatio="none">
          <path d="M0 200 L150 200 L180 100 L210 300 L240 150 L270 250 L300 200 L800 200" fill="none" stroke="#22D3EE" strokeWidth="2" className="animate-heartbeat" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.6}}>
              <Badge className="bg-emerald-500/20 hover:bg-emerald-500/25 text-emerald-100 border border-emerald-400/40 backdrop-blur px-4 py-1.5 mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-400 mr-2 animate-soft-pulse inline-block" />{t.hero.badge}
              </Badge>
            </motion.div>
            <motion.h1
              initial={{opacity:0, y:30}} animate={{opacity:1, y:0}} transition={{duration:0.7, delay:0.1}}
              className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] mb-6"
            >
              {t.hero.title1}<br/>
              <span className="text-gradient-med">{t.hero.title2}</span>
            </motion.h1>
            <motion.p
              initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.7, delay:0.25}}
              className="text-base md:text-lg text-sky-100/90 max-w-xl mb-8 leading-relaxed"
            >{t.hero.subtitle}</motion.p>
            <motion.div
              initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.7, delay:0.4}}
              className="flex flex-wrap gap-3"
            >
              <a href="#appointment">
                <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-white shadow-xl hover:shadow-2xl hover:scale-105 transition-all px-6 py-6 text-base h-auto font-bold">
                  <Calendar className="w-4 h-4 mr-2" />{t.hero.cta1}
                </Button>
              </a>
              <a href={`tel:${PHONE}`}>
                <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white shadow-xl px-6 py-6 text-base h-auto font-bold animate-emergency">
                  <Siren className="w-4 h-4 mr-2" />{t.hero.cta2}
                </Button>
              </a>
            </motion.div>
            <motion.div
              initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.8, delay:0.6}}
              className="mt-8 flex items-center gap-3"
            >
              <div className="flex">
                {[...Array(5)].map((_,i)=>(<Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />))}
              </div>
              <span className="text-sm text-sky-100/90">{t.hero.trust}</span>
            </motion.div>
          </div>

          <motion.div
            initial={{opacity:0, scale:0.95}} animate={{opacity:1, scale:1}} transition={{duration:0.8, delay:0.3}}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 aspect-[4/5] max-w-md mx-auto">
              <img src={IMAGES.hero} alt="Doctor at Muzaffarpur Hospital ready to help patients 24/7" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-sky-900/70 via-transparent to-transparent" />
              <div className="absolute top-4 left-4 bg-white rounded-full px-3 py-1.5 flex items-center gap-1.5 shadow-lg">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-soft-pulse" />
                <span className="text-xs font-bold text-emerald-700">OPEN NOW</span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur rounded-2xl p-4 flex items-center gap-3 shadow-xl">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-sm">Ayushman Empanelled</div>
                  <div className="text-xs text-slate-500">Free treatment & surgery</div>
                </div>
              </div>
            </div>
            <motion.div
              initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.6, delay:0.8}}
              className="hidden md:flex absolute -left-6 top-8 bg-white rounded-2xl p-4 shadow-xl items-center gap-3"
            >
              <div className="w-11 h-11 rounded-full bg-red-100 flex items-center justify-center">
                <Ambulance className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <div className="font-bold text-slate-900 text-sm">24-Hr Ambulance</div>
                <div className="text-xs text-slate-500">Emergency ready</div>
              </div>
            </motion.div>
            <motion.div
              initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.6, delay:1}}
              className="hidden md:flex absolute -right-4 bottom-16 bg-white rounded-2xl p-4 shadow-xl items-center gap-3"
            >
              <div className="flex">
                {[...Array(5)].map((_,i)=>(<Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />))}
              </div>
              <div>
                <div className="font-bold text-slate-900 text-sm">4.8 · 171 reviews</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* -------------------- Stats -------------------- */
function Stats({ t }) {
  return (
    <section className="py-10 md:py-14 bg-white border-b">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {t.stats.map((s,i)=>(
            <Reveal key={i} delay={i*0.08}>
              <div className="text-center">
                <div className="text-3xl md:text-5xl font-extrabold text-gradient-med"><CountUp value={s.n} /></div>
                <div className="text-xs md:text-sm text-slate-600 mt-1 font-medium">{s.l}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* -------------------- Ayushman Banner -------------------- */
function AyushmanBanner({ t }) {
  return (
    <section id="ayushman" className="py-14 md:py-20 bg-gradient-to-br from-emerald-50 via-white to-sky-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-emerald-200/30 blur-3xl -translate-y-1/2 translate-x-1/3" />
      <div className="container mx-auto px-4 relative">
        <Reveal>
          <Card className="relative overflow-hidden border-0 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 via-emerald-500 to-cyan-600" />
            <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 50%, white 1px, transparent 1px)', backgroundSize: '40px 40px'}} />
            <div className="relative grid lg:grid-cols-5 gap-8 p-8 md:p-12 text-white">
              <div className="lg:col-span-3">
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur rounded-full px-4 py-1.5 mb-4 border border-white/30">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">PM-JAY Empanelled</span>
                </div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4 leading-tight">{t.ayushmanBanner.title}</h2>
                <p className="text-emerald-50 mb-6 max-w-xl leading-relaxed">{t.ayushmanBanner.lead}</p>
                <div className="grid grid-cols-2 gap-3 mb-6 max-w-lg">
                  {t.ayushmanBanner.bullets.map((b,i)=>(
                    <div key={i} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />{b}
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3">
                  <a href={`tel:${PHONE}`}>
                    <Button size="lg" className="bg-white text-emerald-700 hover:bg-emerald-50 font-bold shadow-lg">
                      <Phone className="w-4 h-4 mr-2" />{t.ayushmanBanner.cta}
                    </Button>
                  </a>
                  <a href={`https://wa.me/${WHATSAPP}?text=Hello,%20I%20want%20to%20check%20Ayushman%20eligibility`} target="_blank" rel="noopener noreferrer">
                    <Button size="lg" variant="outline" className="bg-transparent text-white border-white/60 hover:bg-white/10">
                      <MessageCircle className="w-4 h-4 mr-2" />WhatsApp Us
                    </Button>
                  </a>
                </div>
              </div>
              <div className="lg:col-span-2 relative hidden lg:block">
                <img src={IMAGES.patient} alt="Ayushman Bharat patient care" className="w-full h-full object-cover rounded-2xl shadow-2xl" />
                <div className="absolute -top-4 -left-4 bg-white text-emerald-700 rounded-full w-24 h-24 flex flex-col items-center justify-center shadow-xl font-extrabold">
                  <div className="text-2xl">FREE</div>
                  <div className="text-[10px]">Treatment</div>
                </div>
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  )
}

/* -------------------- Departments -------------------- */
function Departments({ t }) {
  return (
    <section id="departments" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge className="bg-sky-100 text-sky-700 hover:bg-sky-100 mb-3">{t.deptTitle}</Badge>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-3">{t.deptLead}</h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.departments.map((d,i)=>{
            const Icon = iconMap[d.icon] || Stethoscope
            return (
              <Reveal key={i} delay={i*0.05}>
                <Card className="group p-6 h-full border-slate-200 hover:border-sky-300 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 bg-white cursor-pointer">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-100 to-cyan-100 group-hover:from-sky-500 group-hover:to-cyan-500 flex items-center justify-center mb-4 transition-all shadow-sm group-hover:shadow-lg">
                    <Icon className="w-7 h-7 text-sky-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-bold text-lg text-slate-900 mb-2">{d.name}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{d.desc}</p>
                </Card>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* -------------------- Facilities -------------------- */
function Facilities({ t }) {
  return (
    <section id="facilities" className="py-16 md:py-24 bg-gradient-to-b from-sky-50/50 to-white">
      <div className="container mx-auto px-4">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 mb-3">{t.facTitle}</Badge>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-3">{t.facLead}</h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {t.facilities.map((f,i)=>{
            const Icon = iconMap[f.icon] || Activity
            return (
              <Reveal key={i} delay={i*0.06}>
                <Card className="group p-6 h-full border-slate-200 hover:border-emerald-300 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 bg-white">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-md">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-bold text-lg text-slate-900 mb-2">{f.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{f.desc}</p>
                </Card>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* -------------------- Doctors -------------------- */
function Doctors({ t }) {
  const photos = [IMAGES.doctor, IMAGES.doctor, IMAGES.doctor, IMAGES.doctor]
  return (
    <section id="doctors" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge className="bg-sky-100 text-sky-700 hover:bg-sky-100 mb-3">{t.doctorsTitle}</Badge>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-3">{t.doctorsLead}</h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.doctors.map((d,i)=>(
            <Reveal key={i} delay={i*0.08}>
              <Card className="group relative overflow-hidden border-slate-200 hover:shadow-2xl transition-all">
                <div className="aspect-[3/4] relative overflow-hidden bg-gradient-to-br from-sky-100 to-cyan-100">
                  <img src={photos[i % photos.length]} alt={`${d.name} at Muzaffarpur  Hospital`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-sky-900/90 via-sky-900/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <div className="font-bold text-lg mb-0.5">{d.name}</div>
                    <div className="text-xs text-sky-100">{d.spec}</div>
                    <div className="text-xs text-sky-200 mt-1">{d.exp}</div>
                  </div>
                  <div className="absolute inset-0 bg-sky-600/90 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                    <a href="#appointment" className="w-full">
                      <Button className="w-full bg-white text-sky-700 hover:bg-sky-50 font-bold">
                        <Calendar className="w-4 h-4 mr-2" />Book Appointment
                      </Button>
                    </a>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
        <div className="text-center mt-8 text-xs text-slate-400 italic">* Doctor names & photos shown as sample — final list will be confirmed with the hospital.</div>
      </div>
    </section>
  )
}

/* -------------------- About -------------------- */
function About({ t }) {
  return (
    <section id="about" className="py-16 md:py-24 bg-gradient-to-b from-white to-sky-50/40">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img src={IMAGES.interior} alt="Muzaffarpur  Hospital clean interior" className="rounded-3xl object-cover aspect-[3/4] shadow-xl" />
                <div className="space-y-4 pt-8">
                  <img src={IMAGES.icu} alt="ICU at Royal Hospital Muzaffarpur" className="rounded-3xl object-cover aspect-square shadow-xl" />
                  <div className="rounded-3xl bg-gradient-to-br from-emerald-500 to-cyan-500 p-6 text-white shadow-xl">
                    <div className="text-3xl font-extrabold">4.8★</div>
                    <div className="text-xs opacity-90">Rated by 171+ patients on Google</div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Badge className="bg-sky-100 text-sky-700 hover:bg-sky-100 mb-3">{t.aboutTitle}</Badge>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 leading-tight">{t.aboutLead}</h2>
            <p className="text-slate-600 mb-4 leading-relaxed">{t.aboutP1}</p>
            <p className="text-slate-600 mb-8 leading-relaxed">{t.aboutP2}</p>
            <Card className="p-6 bg-gradient-to-br from-sky-50 to-emerald-50 border-emerald-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sky-600 to-cyan-500 flex-shrink-0 flex items-center justify-center">
                  <HeartPulse className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-bold text-slate-900 mb-1">{t.ownerMsg}</div>
                  <p className="text-slate-700 italic">{t.ownerQuote}</p>
                  <div className="text-sm text-slate-500 mt-2">— {t.ownerName}</div>
                </div>
              </div>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* -------------------- Gallery -------------------- */
function Gallery({ t }) {
  const [lightbox, setLightbox] = useState(null)
  const items = [
    { src: IMAGES.interior, alt: 'Clean hospital corridor' },
    { src: IMAGES.icu, alt: 'ICU and critical care' },
    { src: IMAGES.ambulance, alt: '24 hour ambulance service' },
    { src: IMAGES.surgery, alt: 'Operation theatre' },
    { src: IMAGES.equipment, alt: 'Modern medical equipment' },
    { src: IMAGES.patient, alt: 'Patient care at Royal Hospital' },
    { src: IMAGES.doctor, alt: 'Qualified doctors' },
    { src: IMAGES.hero, alt: 'Consultation with doctor' },
  ]
  return (
    <section id="gallery" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge className="bg-cyan-100 text-cyan-700 hover:bg-cyan-100 mb-3">{t.galleryTitle}</Badge>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-3">{t.galleryLead}</h2>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {items.map((it,i)=>(
            <Reveal key={i} delay={i*0.05}>
              <button onClick={()=>setLightbox(it)} className="group relative overflow-hidden rounded-2xl aspect-square block w-full">
                <img src={it.src} alt={it.alt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-sky-900/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                  <span className="text-white text-xs font-medium line-clamp-2 text-left">{it.alt}</span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {lightbox && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setLightbox(null)} className="fixed inset-0 z-[80] bg-black/90 flex items-center justify-center p-4">
            <button onClick={()=>setLightbox(null)} className="absolute top-4 right-4 text-white p-2 hover:bg-white/10 rounded-full"><X className="w-6 h-6" /></button>
            <motion.img initial={{scale:0.9}} animate={{scale:1}} src={lightbox.src} alt={lightbox.alt} className="max-w-full max-h-full rounded-lg" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

/* -------------------- Testimonials -------------------- */
function Testimonials({ lang }) {
  const reviewsEn = [
    { name: 'Rakesh K.', rating: 5, text: 'Got my father admitted at 2 AM. The night staff attended immediately. Very grateful for the quick emergency care.' },
    { name: 'Sunita Devi', rating: 5, text: 'Got my surgery done under Ayushman card completely free. Doctors explained everything patiently. Highly recommended.' },
    { name: 'Manoj Kumar', rating: 5, text: 'Best hospital near Kacchi Pakki Chowk. Clean rooms, honest doctors, and reasonable rates even without insurance.' },
    { name: 'Priya Sharma', rating: 5, text: 'Delivered my baby here. Gynae team was supportive and the nursing staff was very caring throughout.' },
    { name: 'Ashok Singh', rating: 4, text: 'Available 24 hours which is a big relief. Ambulance came quickly when we called for my mother.' },
    { name: 'Rekha Kumari', rating: 5, text: 'Free Ayushman surgery for my father-in-law. Cannot thank the hospital enough for this help.' },
  ]
  const reviewsHi = [
    { name: 'राकेश कु.', rating: 5, text: 'रात 2 बजे पिताजी को भर्ती कराया। नाइट स्टाफ तुरंत आया। तेज़ आपातकालीन सेवा के लिए धन्यवाद।' },
    { name: 'सुनीता देवी', rating: 5, text: 'आयुष्मान कार्ड पर मेरी सर्जरी पूरी तरह मुफ्त हुई। डॉक्टर ने सब कुछ धैर्य से समझाया।' },
    { name: 'मनोज कुमार', rating: 5, text: 'कच्ची पक्की चौक के पास सबसे अच्छा अस्पताल। साफ कमरे, ईमानदार डॉक्टर।' },
    { name: 'प्रिया शर्मा', rating: 5, text: 'यहाँ बेटी का जन्म हुआ। स्त्री रोग टीम बहुत सहायक थी और नर्सिंग स्टाफ बहुत ध्यान रखता था।' },
    { name: 'अशोक सिंह', rating: 4, text: '24 घंटे उपलब्ध होना बड़ी राहत है। कॉल पर एंबुलेंस जल्दी आई।' },
    { name: 'रेखा कुमारी', rating: 5, text: 'ससुर की आयुष्मान से मुफ्त सर्जरी हुई। इस मदद के लिए अस्पताल का बहुत आभार।' },
  ]
  const list = lang === 'hi' ? reviewsHi : reviewsEn
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-sky-50/30 to-white overflow-hidden">
      <div className="container mx-auto px-4 mb-10">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 mb-3">Reviews</Badge>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-3">{lang === 'hi' ? 'मरीज़ क्या कहते हैं' : 'What Patients Say'}</h2>
            <div className="flex items-center justify-center gap-2 mt-4">
              <div className="flex">
                {[...Array(5)].map((_,i)=>(<Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />))}
              </div>
              <span className="text-sm text-slate-600 font-medium">4.8 · 171 Google reviews</span>
            </div>
          </div>
        </Reveal>
      </div>
      <div className="relative">
        <div className="flex gap-5 animate-marquee w-max">
          {[...list, ...list].map((r,i)=>(
            <Card key={i} className="w-[320px] md:w-[380px] p-6 shrink-0 border-sky-100 shadow-md hover:shadow-xl transition-shadow bg-white">
              <div className="flex mb-3">
                {[...Array(r.rating)].map((_,j)=>(<Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />))}
              </div>
              <p className="text-slate-700 mb-4 leading-relaxed">&ldquo;{r.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-500 to-cyan-500 flex items-center justify-center text-white font-bold">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-slate-900 text-sm">{r.name}</div>
                  <div className="text-xs text-slate-500">Verified patient · Google</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

/* -------------------- Appointment Form -------------------- */
function Appointment({ t, lang }) {
  const [form, setForm] = useState({ name: '', phone: '', department: '', preferredDate: '', message: '', ayushman: false })
  const [status, setStatus] = useState('idle')

  const submit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.phone) return
    setStatus('loading')
    try {
      const res = await fetch('/api/appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, lang })
      })
      if (res.ok) {
        setStatus('success')
        setForm({ name:'', phone:'', department:'', preferredDate:'', message:'', ayushman:false })
      } else setStatus('error')
    } catch { setStatus('error') }
  }

  return (
    <section id="appointment" className="py-16 md:py-24 relative overflow-hidden hero-medical text-white">
      <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-emerald-500/20 blur-3xl" />
      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <Reveal>
            <Badge className="bg-white/15 text-white border-white/30 hover:bg-white/20 backdrop-blur mb-3">{t.cta.book}</Badge>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight">{t.apptTitle}</h2>
            <p className="text-sky-100/90 mb-8 max-w-lg">{t.apptLead}</p>

            <div className="space-y-3 mb-8 max-w-lg">
              <a href={`tel:${PHONE}`} className="block">
                <Card className="p-4 bg-white/10 backdrop-blur border-white/20 hover:bg-white/15 transition cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-red-500 flex items-center justify-center">
                      <Siren className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-white">Emergency 24/7</div>
                      <div className="text-sm text-sky-100">{PHONE_DISP}</div>
                    </div>
                  </div>
                </Card>
              </a>
              <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer" className="block">
                <Card className="p-4 bg-white/10 backdrop-blur border-white/20 hover:bg-white/15 transition cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-green-500 flex items-center justify-center">
                      <MessageCircle className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-white">Chat on WhatsApp</div>
                      <div className="text-sm text-sky-100">Quick reply within minutes</div>
                    </div>
                  </div>
                </Card>
              </a>
              <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="block">
                <Card className="p-4 bg-white/10 backdrop-blur border-white/20 hover:bg-white/15 transition cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-sky-500 flex items-center justify-center">
                      <Navigation className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-white">{t.cta.directions}</div>
                      <div className="text-sm text-sky-100">Muzaffarpur, Bihar</div>
                    </div>
                  </div>
                </Card>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Card className="p-6 md:p-8 bg-white text-slate-900 shadow-2xl border-0">
              <h3 className="text-2xl font-extrabold mb-1">{t.apptTitle}</h3>
              <p className="text-sm text-slate-500 mb-6">{t.apptLead}</p>
              {status === 'success' ? (
                <div className="flex flex-col items-center text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                  </div>
                  <div className="font-bold text-lg mb-1">{t.form.success}</div>
                  <Button onClick={()=>setStatus('idle')} variant="outline" className="mt-4">Book another</Button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold text-slate-700">{t.form.name} *</label>
                    <Input required value={form.name} onChange={e=>setForm({...form, name:e.target.value})} className="mt-1 h-12" />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-slate-700">{t.form.phone} *</label>
                    <Input required type="tel" value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} className="mt-1 h-12" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm font-semibold text-slate-700">{t.form.dept}</label>
                      <select value={form.department} onChange={e=>setForm({...form, department:e.target.value})} className="mt-1 w-full h-12 rounded-md border border-slate-200 px-3 text-sm bg-white">
                        <option value="">Select...</option>
                        {t.departments.map((d,i)=><option key={i} value={d.name}>{d.name}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-slate-700">{t.form.date}</label>
                      <Input type="date" value={form.preferredDate} onChange={e=>setForm({...form, preferredDate:e.target.value})} className="mt-1 h-12" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-slate-700">{t.form.message}</label>
                    <Textarea value={form.message} onChange={e=>setForm({...form, message:e.target.value})} rows={3} className="mt-1" />
                  </div>
                  <label className="flex items-start gap-3 p-3 rounded-lg bg-emerald-50 border border-emerald-200 cursor-pointer hover:bg-emerald-100 transition">
                    <input type="checkbox" checked={form.ayushman} onChange={e=>setForm({...form, ayushman:e.target.checked})} className="mt-0.5 w-5 h-5 accent-emerald-600" />
                    <div>
                      <div className="text-sm font-semibold text-emerald-900">{t.form.ayushman}</div>
                      <div className="text-xs text-emerald-700 mt-0.5">Get free treatment under PM-JAY</div>
                    </div>
                  </label>
                  <Button type="submit" disabled={status==='loading'} className="w-full h-12 bg-gradient-to-r from-sky-600 to-cyan-500 hover:from-sky-700 hover:to-cyan-600 text-white font-bold text-base">
                    {status==='loading' ? 'Sending...' : (<><Send className="w-4 h-4 mr-2" />{t.form.submit}</>)}
                  </Button>
                  {status==='error' && <p className="text-sm text-red-600">Something went wrong. Please try again or call us at {PHONE_DISP}.</p>}
                </form>
              )}
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* -------------------- FAQ -------------------- */
function FAQ({ t }) {
  const [open, setOpen] = useState(0)
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <Reveal>
          <div className="text-center mb-10">
            <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 mb-3">Ayushman Bharat</Badge>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">{t.faqTitle}</h2>
          </div>
        </Reveal>
        <div className="space-y-3">
          {t.faqs.map((f,i)=>(
            <Reveal key={i} delay={i*0.05}>
              <Card className={`overflow-hidden transition-all border-slate-200 ${open===i ? 'border-sky-300 shadow-lg' : ''}`}>
                <button onClick={()=>setOpen(open===i?-1:i)} className="w-full flex items-center justify-between p-5 text-left gap-3">
                  <span className="font-semibold text-slate-900">{f.q}</span>
                  <ChevronRight className={`w-5 h-5 text-sky-500 transition-transform shrink-0 ${open===i?'rotate-90':''}`} />
                </button>
                <AnimatePresence>
                  {open===i && (
                    <motion.div initial={{height:0, opacity:0}} animate={{height:'auto', opacity:1}} exit={{height:0, opacity:0}} transition={{duration:0.25}}>
                      <div className="px-5 pb-5 text-slate-600 leading-relaxed">{f.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* -------------------- Contact -------------------- */
function Contact({ t }) {
  return (
    <section id="contact" className="py-16 md:py-24 bg-gradient-to-b from-white to-sky-50/50">
      <div className="container mx-auto px-4">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge className="bg-sky-100 text-sky-700 hover:bg-sky-100 mb-3">{t.contactTitle}</Badge>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-3">{t.contactLead}</h2>
          </div>
        </Reveal>
        <div className="grid lg:grid-cols-2 gap-6">
          <Reveal>
            <Card className="p-6 md:p-8 h-full">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 mb-1">Address</div>
                    <p className="text-slate-600 whitespace-pre-line text-sm">{t.address}</p>
                    <p className="text-xs text-slate-400 mt-1">Plus Code: {PLUS_CODE}</p>
                    <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-sky-600 hover:text-sky-700 mt-2">
                      {t.cta.directions}<ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-red-100 text-red-600 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 mb-1">Emergency Phone (24/7)</div>
                    <a href={`tel:${PHONE}`} className="text-slate-600 hover:text-sky-600 font-medium text-lg">{PHONE_DISP}</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 mb-1">Hours</div>
                    <p className="text-slate-600 whitespace-pre-line text-sm">{t.hours}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0">
                    <Facebook className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 mb-1">Social</div>
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-sky-600 text-sm">Facebook Page →</a>
                  </div>
                </div>
              </div>
            </Card>
          </Reveal>
          <Reveal delay={0.1}>
            <Card className="overflow-hidden h-full min-h-[400px]">
              <iframe
                title="Muzaffarpur  Hospital Location Map"
                src="https://maps.google.com/maps?q=Muzaffarpur%20Royal%20Hospital%20Kacchi%20Pakki%20Chowk%20NH%2028&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full min-h-[400px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* -------------------- Footer -------------------- */
function Footer({ t }) {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-28 md:pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-sky-600 to-cyan-500 flex items-center justify-center">
                <HeartPulse className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="font-bold text-white">Muzaffarpur  Hospital</div>
                <div className="text-xs text-slate-400">मुजफ्फरपुर  हॉस्पिटल</div>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md mb-4">Round-the-clock trusted healthcare on NH 28 — with Ayushman Bharat free treatment for eligible patients. Rated 4.8★ by 171+ patients.</p>
            <div className="flex gap-2">
              <div className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full text-xs font-medium border border-emerald-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-soft-pulse" />24/7 Open
              </div>
              <div className="inline-flex items-center gap-1.5 bg-sky-500/20 text-sky-300 px-3 py-1 rounded-full text-xs font-medium border border-sky-500/30">
                <ShieldCheck className="w-3 h-3" />Ayushman
              </div>
            </div>
          </div>
          <div>
            <div className="font-bold text-white mb-4">Quick Links</div>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="hover:text-sky-400">{t.nav.about}</a></li>
              <li><a href="#departments" className="hover:text-sky-400">{t.nav.departments}</a></li>
              <li><a href="#doctors" className="hover:text-sky-400">{t.nav.doctors}</a></li>
              <li><a href="#ayushman" className="hover:text-sky-400">{t.nav.ayushman}</a></li>
              <li><a href="#gallery" className="hover:text-sky-400">{t.nav.gallery}</a></li>
              <li><a href="#contact" className="hover:text-sky-400">{t.nav.contact}</a></li>
            </ul>
          </div>
          <div>
            <div className="font-bold text-white mb-4">Contact</div>
            <ul className="space-y-2 text-sm">
              <li className="flex gap-2"><Phone className="w-4 h-4 mt-0.5 text-red-400 shrink-0" /><a href={`tel:${PHONE}`}>{PHONE_DISP}</a></li>
              <li className="flex gap-2"><MapPin className="w-4 h-4 mt-0.5 text-sky-400 shrink-0" /><span> Muzaffarpur,<br/>Bihar 842002</span></li>
              <li className="flex gap-2"><Clock className="w-4 h-4 mt-0.5 text-emerald-400 shrink-0" /><span>Open 24 Hours · All Days</span></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-slate-500">
          <div>© {new Date().getFullYear()} Muzaffarpur  Hospital. All rights reserved.</div>
          <div>Serving Muzaffarpur with care since establishment</div>
        </div>
      </div>
    </footer>
  )
}

/* -------------------- Mobile Sticky Bar -------------------- */
function MobileStickyBar({ t }) {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 shadow-2xl grid grid-cols-3">
      <a href={`tel:${PHONE}`} className="flex flex-col items-center justify-center gap-0.5 py-2.5 min-h-[60px] font-semibold text-white bg-red-600 active:bg-red-700">
        <Siren className="w-5 h-5" />
        <span className="text-xs">{t.cta.emergency}</span>
      </a>
      <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center gap-0.5 py-2.5 min-h-[60px] font-semibold text-white bg-green-500 active:bg-green-600">
        <MessageCircle className="w-5 h-5" />
        <span className="text-xs">{t.cta.whatsapp}</span>
      </a>
      <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center gap-0.5 py-2.5 min-h-[60px] font-semibold text-white bg-sky-600 active:bg-sky-700">
        <Navigation className="w-5 h-5" />
        <span className="text-xs">Directions</span>
      </a>
    </div>
  )
}

/* -------------------- Floating WhatsApp (desktop) -------------------- */
function FloatingWA() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP}`}
      target="_blank"
      rel="noopener noreferrer"
      className="hidden lg:flex fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 shadow-2xl items-center justify-center transition-transform hover:scale-110"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-7 h-7 text-white" />
      <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-30" />
    </a>
  )
}

/* -------------------- Main App -------------------- */
function App() {
  const [lang, setLang] = useState('en')
  const t = DICT[lang]
  return (
    <>
      <Navbar lang={lang} setLang={setLang} t={t} />
      <main>
        <Hero t={t} />
        <Stats t={t} />
        <AyushmanBanner t={t} />
        <Departments t={t} />
        <Facilities t={t} />
        <Doctors t={t} />
        <About t={t} />
        <Gallery t={t} />
        <Testimonials lang={lang} />
        <Appointment t={t} lang={lang} />
        <FAQ t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
      <MobileStickyBar t={t} />
      <FloatingWA />
    </>
  )
}

export default App
