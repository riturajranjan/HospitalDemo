'use client';

import { useState } from 'react';
import { useReveal } from '@/lib/use-reveal';
import {
  Stethoscope,
  User,
  Calendar,
  ClipboardList,
  Check,
  ChevronRight,
  ChevronLeft,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
} from 'lucide-react';

const DEPARTMENTS = [
  { id: 'cardiology', name: 'Cardiology', icon: 'heart' },
  { id: 'neurology', name: 'Neurology', icon: 'brain' },
  { id: 'orthopedics', name: 'Orthopedics', icon: 'bone' },
  { id: 'oncology', name: 'Oncology', icon: 'shield' },
  { id: 'pediatrics', name: 'Pediatrics', icon: 'baby' },
  { id: 'emergency', name: 'Emergency & Trauma', icon: 'ambulance' },
];

const DOCTORS_BY_DEPT: Record<string, string[]> = {
  cardiology: ['Dr. Aanya Sharma', 'Dr. Elena Volkov'],
  neurology: ['Dr. Marcus Chen', 'Dr. Vikram Mehta'],
  orthopedics: ['Dr. James Okonkwo'],
  oncology: ['Dr. Priya Nair'],
  pediatrics: ['Dr. Sofia Reyes'],
  emergency: ['Dr. Robert Kim'],
};

const TIME_SLOTS = [
  '09:00 AM',
  '10:30 AM',
  '12:00 PM',
  '01:30 PM',
  '03:00 PM',
  '04:30 PM',
  '06:00 PM',
];

const STEPS = [
  { label: 'Department', icon: Stethoscope },
  { label: 'Doctor', icon: User },
  { label: 'Date & Time', icon: Calendar },
  { label: 'Your Details', icon: ClipboardList },
];

interface FormData {
  department: string;
  doctor: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
}

const EMPTY_FORM: FormData = {
  department: '',
  doctor: '',
  date: '',
  time: '',
  name: '',
  phone: '',
  email: '',
  notes: '',
};

export function AppointmentBooking() {
  const sectionRef = useReveal<HTMLDivElement>();
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<FormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validateStep = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 0 && !formData.department) {
      newErrors.department = 'Please select a department';
    }
    if (step === 1 && !formData.doctor) {
      newErrors.doctor = 'Please select a doctor';
    }
    if (step === 2) {
      if (!formData.date) newErrors.date = 'Please select a date';
      if (!formData.time) newErrors.time = 'Please select a time slot';
    }
    if (step === 3) {
      if (!formData.name.trim()) newErrors.name = 'Name is required';
      if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
      else if (!/^[+\d\s()-]{8,}$/.test(formData.phone))
        newErrors.phone = 'Please enter a valid phone number';
      if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
        newErrors.email = 'Please enter a valid email';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      if (step < 3) {
        setStep(step + 1);
      } else {
        setSubmitted(true);
      }
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const handleReset = () => {
    setStep(0);
    setFormData(EMPTY_FORM);
    setErrors({});
    setSubmitted(false);
  };

  const today = new Date().toISOString().split('T')[0];
  const availableDoctors = formData.department
    ? DOCTORS_BY_DEPT[formData.department] || []
    : [];

  return (
    <section
      id="booking"
      className="relative py-24 md:py-32 px-4 md:px-8 mesh-bg-2 grain overflow-hidden"
      aria-label="Book an Appointment"
    >
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-teal-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative">
        <div
          ref={sectionRef}
          className="reveal glass-strong rounded-3xl p-6 md:p-10 lg:p-12"
        >
          {/* Header */}
          <div className="text-center mb-10">
            <span className="text-eyebrow text-teal-400 inline-flex items-center gap-2">
              <span className="h-px w-8 bg-teal-500" />
              Book Appointment
              <span className="h-px w-8 bg-teal-500" />
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mt-4">
              Schedule your visit
            </h2>
          </div>

          {submitted ? (
            <SuccessView formData={formData} onReset={handleReset} />
          ) : (
            <>
              {/* Progress bar */}
              <div className="mb-10">
                <div className="flex items-center justify-between mb-4">
                  {STEPS.map((s, i) => {
                    const Icon = s.icon;
                    const isComplete = i < step;
                    const isActive = i === step;
                    return (
                      <div
                        key={i}
                        className="flex items-center flex-1 last:flex-none"
                      >
                        <div className="flex flex-col items-center gap-2">
                          <div
                            className={`flex h-11 w-11 items-center justify-center rounded-full transition-all duration-500 ${
                              isComplete
                                ? 'gradient-teal text-navy-900 shadow-lg shadow-teal-500/20'
                                : isActive
                                  ? 'glass-strong border-2 border-teal-500 text-teal-400'
                                  : 'glass border border-white/10 text-slate-500'
                            }`}
                          >
                            {isComplete ? (
                              <Check className="h-5 w-5" strokeWidth={3} />
                            ) : (
                              <Icon className="h-5 w-5" />
                            )}
                          </div>
                          <span
                            className={`text-xs font-medium hidden sm:block ${
                              isActive || isComplete
                                ? 'text-teal-400'
                                : 'text-slate-500'
                            }`}
                          >
                            {s.label}
                          </span>
                        </div>
                        {i < STEPS.length - 1 && (
                          <div
                            className={`h-px flex-1 mx-2 md:mx-4 transition-all duration-500 ${
                              i < step ? 'bg-teal-500' : 'bg-white/10'
                            }`}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Step content */}
              <div className="min-h-[280px]">
                {/* Step 1: Department */}
                {step === 0 && (
                  <div className="animate-[fadeInUp_0.4s_ease-out]">
                    <h3 className="font-display text-xl font-bold text-white mb-2">
                      Which department do you need?
                    </h3>
                    <p className="text-sm text-slate-400 mb-6">
                      Choose the specialty that best matches your concern.
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {DEPARTMENTS.map((dept) => (
                        <button
                          key={dept.id}
                          onClick={() => updateField('department', dept.id)}
                          className={`rounded-2xl p-4 text-left transition-all duration-300 ${
                            formData.department === dept.id
                              ? 'glass-strong border-2 border-teal-500/40 shadow-lg shadow-teal-500/10'
                              : 'glass border border-white/10 hover:border-teal-500/20'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                                formData.department === dept.id
                                  ? 'gradient-teal'
                                  : 'bg-white/5'
                              }`}
                            >
                              <Stethoscope
                                className={`h-5 w-5 ${
                                  formData.department === dept.id
                                    ? 'text-navy-900'
                                    : 'text-teal-400'
                                }`}
                              />
                            </div>
                            <span className="text-sm font-medium text-white">
                              {dept.name}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                    {errors.department && (
                      <p className="text-sm text-red-400 mt-3">
                        {errors.department}
                      </p>
                    )}
                  </div>
                )}

                {/* Step 2: Doctor */}
                {step === 1 && (
                  <div className="animate-[fadeInUp_0.4s_ease-out]">
                    <h3 className="font-display text-xl font-bold text-white mb-2">
                      Choose your doctor
                    </h3>
                    <p className="text-sm text-slate-400 mb-6">
                      Available specialists in {DEPARTMENTS.find((d) => d.id === formData.department)?.name}.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {availableDoctors.map((doc) => (
                        <button
                          key={doc}
                          onClick={() => updateField('doctor', doc)}
                          className={`rounded-2xl p-4 flex items-center gap-3 transition-all duration-300 ${
                            formData.doctor === doc
                              ? 'glass-strong border-2 border-teal-500/40 shadow-lg shadow-teal-500/10'
                              : 'glass border border-white/10 hover:border-teal-500/20'
                          }`}
                        >
                          <div
                            className={`flex h-12 w-12 items-center justify-center rounded-full ${
                              formData.doctor === doc
                                ? 'gradient-teal'
                                : 'bg-white/5'
                            }`}
                          >
                            <User
                              className={`h-6 w-6 ${
                                formData.doctor === doc
                                  ? 'text-navy-900'
                                  : 'text-teal-400'
                              }`}
                            />
                          </div>
                          <div className="text-left">
                            <div className="text-sm font-semibold text-white">
                              {doc}
                            </div>
                            <div className="text-xs text-slate-400">
                              {DEPARTMENTS.find((d) => d.id === formData.department)?.name}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                    {errors.doctor && (
                      <p className="text-sm text-red-400 mt-3">{errors.doctor}</p>
                    )}
                  </div>
                )}

                {/* Step 3: Date & Time */}
                {step === 2 && (
                  <div className="animate-[fadeInUp_0.4s_ease-out]">
                    <h3 className="font-display text-xl font-bold text-white mb-2">
                      Pick a date and time
                    </h3>
                    <p className="text-sm text-slate-400 mb-6">
                      Select your preferred appointment slot.
                    </p>
                    <div className="space-y-5">
                      <div>
                        <label className="text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-teal-400" />
                          Appointment Date
                        </label>
                        <input
                          type="date"
                          min={today}
                          value={formData.date}
                          onChange={(e) => updateField('date', e.target.value)}
                          className="w-full md:w-auto rounded-xl glass border border-white/10 px-4 py-3 text-white [color-scheme:dark] focus:border-teal-500/40 focus:outline-none"
                        />
                        {errors.date && (
                          <p className="text-sm text-red-400 mt-2">
                            {errors.date}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
                          <Clock className="h-4 w-4 text-teal-400" />
                          Available Time Slots
                        </label>
                        <div className="flex flex-wrap gap-2.5">
                          {TIME_SLOTS.map((slot) => (
                            <button
                              key={slot}
                              onClick={() => updateField('time', slot)}
                              className={`rounded-full px-4 py-2.5 text-sm font-medium transition-all duration-300 ${
                                formData.time === slot
                                  ? 'gradient-teal text-navy-900 shadow-lg shadow-teal-500/20'
                                  : 'glass border border-white/10 text-slate-300 hover:border-teal-500/20'
                              }`}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                        {errors.time && (
                          <p className="text-sm text-red-400 mt-2">
                            {errors.time}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 4: Details */}
                {step === 3 && (
                  <div className="animate-[fadeInUp_0.4s_ease-out]">
                    <h3 className="font-display text-xl font-bold text-white mb-2">
                      Your details
                    </h3>
                    <p className="text-sm text-slate-400 mb-6">
                      We&apos;ll use this to confirm your appointment.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="md:col-span-2">
                        <label className="text-sm font-medium text-slate-300 mb-2 block">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => updateField('name', e.target.value)}
                          placeholder="John Doe"
                          className="w-full rounded-xl glass border border-white/10 px-4 py-3 text-white placeholder:text-slate-500 focus:border-teal-500/40 focus:outline-none"
                        />
                        {errors.name && (
                          <p className="text-sm text-red-400 mt-1.5">
                            {errors.name}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-300 mb-2 block">
                          Phone Number *
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                          <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => updateField('phone', e.target.value)}
                            placeholder="+1 (555) 123-4567"
                            className="w-full rounded-xl glass border border-white/10 pl-11 pr-4 py-3 text-white placeholder:text-slate-500 focus:border-teal-500/40 focus:outline-none"
                          />
                        </div>
                        {errors.phone && (
                          <p className="text-sm text-red-400 mt-1.5">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-300 mb-2 block">
                          Email (optional)
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                          <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => updateField('email', e.target.value)}
                            placeholder="john@example.com"
                            className="w-full rounded-xl glass border border-white/10 pl-11 pr-4 py-3 text-white placeholder:text-slate-500 focus:border-teal-500/40 focus:outline-none"
                          />
                        </div>
                        {errors.email && (
                          <p className="text-sm text-red-400 mt-1.5">
                            {errors.email}
                          </p>
                        )}
                      </div>
                      <div className="md:col-span-2">
                        <label className="text-sm font-medium text-slate-300 mb-2 block">
                          Notes for your doctor (optional)
                        </label>
                        <textarea
                          value={formData.notes}
                          onChange={(e) => updateField('notes', e.target.value)}
                          placeholder="Briefly describe your symptoms or reason for visit..."
                          rows={3}
                          className="w-full rounded-xl glass border border-white/10 px-4 py-3 text-white placeholder:text-slate-500 focus:border-teal-500/40 focus:outline-none resize-none"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/5">
                <button
                  onClick={handleBack}
                  disabled={step === 0}
                  className="flex items-center gap-2 rounded-full glass border border-white/10 px-5 py-2.5 text-sm font-medium text-slate-300 hover:text-white hover:border-teal-500/20 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Back
                </button>
                <button
                  onClick={handleNext}
                  className="flex items-center gap-2 rounded-full gradient-teal px-6 py-2.5 text-sm font-semibold text-navy-900 shadow-lg shadow-teal-500/20 hover:shadow-teal-500/40 transition-all"
                >
                  {step === 3 ? 'Confirm Booking' : 'Continue'}
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function SuccessView({
  formData,
  onReset,
}: {
  formData: FormData;
  onReset: () => void;
}) {
  const deptName = DEPARTMENTS.find((d) => d.id === formData.department)?.name;

  return (
    <div className="text-center py-8 animate-[fadeInUp_0.5s_ease-out]">
      <div className="flex h-20 w-20 mx-auto items-center justify-center rounded-full gradient-teal shadow-lg shadow-teal-500/30 mb-6">
        <CheckCircle2 className="h-10 w-10 text-navy-900" />
      </div>
      <h3 className="font-display text-2xl font-bold text-white mb-3">
        Appointment Confirmed
      </h3>
      <p className="text-slate-400 mb-8 max-w-md mx-auto">
        We&apos;ve received your booking request. Our team will call you within
        2 hours to confirm your appointment.
      </p>

      <div className="glass rounded-2xl p-6 max-w-md mx-auto text-left mb-8">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-slate-500 mb-1">Department</div>
            <div className="text-white font-medium">{deptName}</div>
          </div>
          <div>
            <div className="text-slate-500 mb-1">Doctor</div>
            <div className="text-white font-medium">{formData.doctor}</div>
          </div>
          <div>
            <div className="text-slate-500 mb-1">Date</div>
            <div className="text-white font-medium">{formData.date}</div>
          </div>
          <div>
            <div className="text-slate-500 mb-1">Time</div>
            <div className="text-white font-medium">{formData.time}</div>
          </div>
          <div className="col-span-2">
            <div className="text-slate-500 mb-1">Patient</div>
            <div className="text-white font-medium">{formData.name}</div>
          </div>
        </div>
      </div>

      <button
        onClick={onReset}
        className="rounded-full glass border border-white/10 px-6 py-3 text-sm font-medium text-white hover:border-teal-500/20 transition-all"
      >
        Book Another Appointment
      </button>
    </div>
  );
}
