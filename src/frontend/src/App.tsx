import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Loader2, MapPin, Menu, Phone, X, Youtube } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useSubmitEnquiry } from "./hooks/useQueries";

const queryClient = new QueryClient();

// ============ DATA ============
const students = [
  {
    name: "Sakir Bhai",
    salary: "₹48,000/month",
    role: "Mobile Technician",
    location: "Patna",
    color: "bg-orange-500",
  },
  {
    name: "Rahul Kumar",
    salary: "₹45,000/month",
    role: "Mobile Engineer",
    location: "Muzaffarpur",
    color: "bg-teal-500",
  },
  {
    name: "Priya Singh",
    salary: "₹42,000/month",
    role: "Mobile Technician",
    location: "Hajipur",
    color: "bg-purple-500",
  },
  {
    name: "Arjun Yadav",
    salary: "₹50,000/month",
    role: "Senior Tech",
    location: "Delhi",
    color: "bg-blue-500",
  },
  {
    name: "Mohammad Ali",
    salary: "₹46,000/month",
    role: "Mobile Engineer",
    location: "Vaishali",
    color: "bg-green-600",
  },
  {
    name: "Neha Kumari",
    salary: "₹43,000/month",
    role: "Mobile Technician",
    location: "Patna",
    color: "bg-pink-500",
  },
  {
    name: "Ravi Shankar",
    salary: "₹48,000/month",
    role: "Mobile Engineer",
    location: "Sonepur",
    color: "bg-yellow-500",
  },
  {
    name: "Faizan Ahmed",
    salary: "₹44,000/month",
    role: "Mobile Technician",
    location: "Chapra",
    color: "bg-indigo-500",
  },
  {
    name: "Anjali Devi",
    salary: "₹41,000/month",
    role: "Mobile Technician",
    location: "Hajipur",
    color: "bg-rose-500",
  },
  {
    name: "Suresh Paswan",
    salary: "₹47,000/month",
    role: "Senior Technician",
    location: "Bihar Sharif",
    color: "bg-cyan-600",
  },
];

const courses = [
  {
    icon: "🔧",
    title: "Mobile Hardware Repairing",
    en: "Diagnosing and fixing physical components of mobile phones including motherboard, connectors, and modules.",
    hi: "मोबाइल फोन के physical parts जैसे motherboard, connector की जांच और मरम्मत।",
    bg: "bg-orange-600",
  },
  {
    icon: "💾",
    title: "Mobile Software Flashing",
    en: "Installing and updating firmware and operating systems on all brands of mobile devices.",
    hi: "मोबाइल में नया software और OS install करना — सभी brands के लिए।",
    bg: "bg-teal-600",
  },
  {
    icon: "⚡",
    title: "IC Level Chip Repairing",
    en: "Advanced soldering and replacement of integrated circuit chips on the motherboard.",
    hi: "मदरबोर्ड पर IC chips की soldering और replacement — advanced level।",
    bg: "[background:oklch(0.22_0.05_230)] border border-[oklch(0.4_0.08_230)]",
    light: false,
  },
  {
    icon: "💧",
    title: "Water Damage Repair",
    en: "Treating and fully restoring mobile phones that have been damaged by water or other liquids.",
    hi: "पानी से खराब हुए मोबाइल की पूरी तरह मरम्मत और restoration।",
    bg: "bg-yellow-500",
    dark: true,
  },
  {
    icon: "🔋",
    title: "Battery & Charging Issues",
    en: "Diagnosing and fixing charging circuits, battery drain, and power-related problems.",
    hi: "बैटरी और charging की समस्याएं — drain, slow charging, dead battery ठीक करना।",
    bg: "bg-blue-600",
  },
  {
    icon: "📱",
    title: "Display & Touch Problems",
    en: "Replacing and calibrating LCD/AMOLED screens and touch panels for all mobile brands.",
    hi: "Screen और touch panel बदलना और calibrate करना — सभी brands।",
    bg: "bg-purple-600",
  },
  {
    icon: "📷",
    title: "Camera Repair",
    en: "Diagnosing and fixing front and rear camera modules and related circuit issues.",
    hi: "Front और rear camera की मरम्मत और camera circuit की जांच।",
    bg: "bg-rose-600",
  },
  {
    icon: "📶",
    title: "Network Issues",
    en: "Solving SIM card, signal reception, WiFi, Bluetooth, and network connectivity problems.",
    hi: "SIM, signal, WiFi, Bluetooth और network की सभी समस्याएं सुलझाना।",
    bg: "bg-emerald-600",
  },
];

const features = [
  {
    icon: "⏱️",
    title: "90-Day Course",
    desc: "मात्र 90 दिनों में बनें प्रोफेशनल Mobile Engineer",
  },
  {
    icon: "🎓",
    title: "FREE Demo Class",
    desc: "2 दिन की मुफ्त Demo Class के साथ शुरू करें",
  },
  {
    icon: "💼",
    title: "100% Job Guarantee",
    desc: "कोर्स के बाद 100% रोजगार की गारंटी",
  },
  {
    icon: "💰",
    title: "₹40,000-50,000+",
    desc: "हर महीने कमाएं ₹40,000 से ₹50,000 से ज्यादा",
  },
];

// ============ HOOKS ============
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          obs.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

// ============ COMPONENTS ============
function Navbar() {
  const [open, setOpen] = useState(false);
  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Courses", href: "#courses" },
    { label: "Success Stories", href: "#success" },
    { label: "Contact", href: "#contact" },
  ];
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 shadow-lg"
      style={{ background: "oklch(0.15 0.05 230)" }}
    >
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          className="flex items-center gap-3 flex-shrink-0"
          data-ocid="nav.link"
        >
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center font-black text-white text-xl flex-shrink-0"
            style={{ background: "oklch(0.65 0.18 55)" }}
          >
            Z
          </div>
          <span className="font-bold text-white text-sm sm:text-base leading-tight">
            Z.info Mobile Training
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-gray-300 hover:text-white text-sm font-medium transition-colors"
              data-ocid="nav.link"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="tel:8340505173"
            className="flex items-center gap-1 text-white text-sm font-medium hover:text-orange-400 transition-colors"
            data-ocid="nav.link"
          >
            <Phone size={14} />
            8340505173
          </a>
          <a
            href="tel:8340505173"
            className="px-4 py-2 rounded-full text-white text-sm font-semibold transition-all hover:brightness-110"
            style={{ background: "oklch(0.65 0.18 55)" }}
            data-ocid="nav.primary_button"
          >
            Free Demo Class
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="md:hidden text-white p-2"
          onClick={() => setOpen(!open)}
          data-ocid="nav.toggle"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="md:hidden py-4 px-4 flex flex-col gap-3 border-t"
          style={{
            background: "oklch(0.15 0.05 230)",
            borderColor: "oklch(0.3 0.04 230)",
          }}
        >
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-gray-300 hover:text-white font-medium py-1"
              onClick={() => setOpen(false)}
              data-ocid="nav.link"
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:8340505173"
            className="flex items-center gap-2 text-white font-semibold py-2 px-4 rounded-full text-center justify-center"
            style={{ background: "oklch(0.65 0.18 55)" }}
            data-ocid="nav.primary_button"
          >
            <Phone size={16} /> Call: 8340505173
          </a>
        </div>
      )}
    </nav>
  );
}

function AnnouncementBar() {
  return (
    <div
      className="relative overflow-hidden py-2 mt-16"
      style={{ background: "oklch(0.65 0.18 55)" }}
    >
      <div className="marquee-track text-white text-sm font-semibold">
        🎓 2 दिन FREE Demo Class &nbsp;|&nbsp; 100% Job Guarantee &nbsp;|&nbsp;
        90 दिनों में बनें Mobile Engineer &nbsp;|&nbsp; Call: 8340505173
        &nbsp;|&nbsp; YouTube: Z.info7771 &nbsp;|&nbsp; हुनर है तो कदर है
        &nbsp;|&nbsp; Hajipur, Vaishali, Bihar &nbsp;|&nbsp; 🎓 2 दिन FREE Demo
        Class &nbsp;|&nbsp; 100% Job Guarantee &nbsp;|&nbsp; 90 दिनों में बनें Mobile
        Engineer &nbsp;|&nbsp; Call: 8340505173 &nbsp;&nbsp;
      </div>
    </div>
  );
}

function HeroSection() {
  const leftRef = useReveal();
  return (
    <section
      id="home"
      className="hero-bg min-h-screen flex items-center pt-4 pb-16"
    >
      <div className="max-w-7xl mx-auto px-4 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div ref={leftRef} className="reveal-left space-y-6">
            <div>
              <div
                className="inline-block px-4 py-1 rounded-full text-sm font-semibold mb-4"
                style={{
                  background: "oklch(0.65 0.18 55 / 0.2)",
                  color: "oklch(0.84 0.16 90)",
                }}
              >
                🏆 Best Mobile Training Institute in Bihar
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                Z.info Mobile
                <br />
                <span className="gradient-text">Training Institute</span>
              </h1>
            </div>
            <div>
              <p
                className="text-2xl sm:text-3xl font-bold"
                style={{ color: "oklch(0.84 0.16 90)" }}
              >
                बने मोबाइल इंजीनियर
              </p>
              <p
                className="text-2xl sm:text-3xl font-bold"
                style={{ color: "oklch(0.65 0.18 55)" }}
              >
                मात्र 90 दिनों में
              </p>
              <p className="text-lg text-gray-300 font-medium mt-1 italic">
                "हुनर है तो कदर है"
              </p>
            </div>

            <ul className="space-y-2">
              {[
                "90-Day Professional Course",
                "2 दिन FREE Demo Class",
                "100% Job Guarantee",
                "₹40,000–50,000+ Monthly Salary",
                "YouTube: Z.info7771",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-gray-200 font-medium"
                >
                  <span className="text-green-400 text-lg">✅</span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-4">
              <a
                href="tel:8340505173"
                className="flex items-center gap-2 px-6 py-3 rounded-full font-bold text-white text-base shadow-lg transition-all hover:scale-105 hover:brightness-110"
                style={{ background: "oklch(0.65 0.18 55)" }}
                data-ocid="hero.primary_button"
              >
                <Phone size={18} /> Call Now: 8340505173
              </a>
              <a
                href="#enquiry"
                className="flex items-center gap-2 px-6 py-3 rounded-full font-bold text-white text-base shadow-lg transition-all hover:scale-105 hover:brightness-110"
                style={{ background: "oklch(0.60 0.12 190)" }}
                data-ocid="hero.secondary_button"
              >
                Free Demo Class
              </a>
            </div>
          </div>

          {/* Right: image */}
          <div className="hidden lg:block">
            <div className="relative">
              <div
                className="absolute inset-0 rounded-3xl"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.65 0.18 55 / 0.3), oklch(0.60 0.12 190 / 0.3))",
                }}
              />
              <img
                src="/assets/generated/hero-mobile-repair.dim_800x600.jpg"
                alt="Mobile repair training"
                className="w-full rounded-3xl shadow-2xl relative z-10 object-cover"
                style={{ maxHeight: "480px" }}
              />
              {/* Floating badge */}
              <div
                className="absolute -bottom-4 -left-4 z-20 px-5 py-3 rounded-2xl shadow-xl"
                style={{ background: "oklch(0.65 0.18 55)" }}
              >
                <div className="text-white font-black text-2xl">90</div>
                <div className="text-white text-xs font-semibold">
                  Days Course
                </div>
              </div>
              <div
                className="absolute -top-4 -right-4 z-20 px-5 py-3 rounded-2xl shadow-xl"
                style={{ background: "oklch(0.60 0.12 190)" }}
              >
                <div className="text-white font-black text-lg">100%</div>
                <div className="text-white text-xs font-semibold">
                  Job Guarantee
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const ref = useReveal();
  return (
    <section
      className="py-20 px-4"
      style={{ background: "oklch(0.96 0.005 240)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="reveal text-center mb-12">
          <h2
            className="text-3xl sm:text-4xl font-black mb-3"
            style={{ color: "oklch(0.15 0.05 230)" }}
          >
            Why Choose Z.info?
          </h2>
          <div
            className="w-16 h-1 mx-auto rounded-full"
            style={{ background: "oklch(0.65 0.18 55)" }}
          />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <FeatureCard key={f.title} feature={f} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  feature,
  delay,
}: { feature: (typeof features)[0]; delay: number }) {
  const ref = useReveal();
  return (
    <div
      ref={ref}
      className="reveal hover-lift bg-white rounded-2xl p-6 text-center shadow-md cursor-default"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="text-5xl mb-4">{feature.icon}</div>
      <h3
        className="text-lg font-bold mb-2"
        style={{ color: "oklch(0.15 0.05 230)" }}
      >
        {feature.title}
      </h3>
      <p className="text-sm text-gray-600 leading-relaxed">{feature.desc}</p>
    </div>
  );
}

function CoursesSection() {
  const ref = useReveal();
  return (
    <section
      id="courses"
      className="py-20 px-4"
      style={{ background: "oklch(0.18 0.05 230)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="reveal text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">
            Course Curriculum / <span className="gradient-text">पाठ्यक्रम</span>
          </h2>
          <div
            className="w-16 h-1 mx-auto rounded-full"
            style={{ background: "oklch(0.65 0.18 55)" }}
          />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {courses.map((c, i) => (
            <CourseCard key={c.title} course={c} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CourseCard({
  course,
  delay,
}: { course: (typeof courses)[0]; delay: number }) {
  const ref = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal hover-lift rounded-2xl p-5 ${course.bg} cursor-default`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="text-4xl mb-3">{course.icon}</div>
      <h3 className="text-base font-bold text-white mb-2">{course.title}</h3>
      <p className="text-xs text-white/80 leading-relaxed mb-2">{course.en}</p>
      <p className="text-xs text-white/70 leading-relaxed">{course.hi}</p>
    </div>
  );
}

function SuccessSection() {
  const ref = useReveal();
  return (
    <section
      id="success"
      className="py-20 px-4"
      style={{ background: "oklch(0.96 0.005 240)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="reveal text-center mb-4">
          <h2
            className="text-3xl sm:text-4xl font-black mb-3"
            style={{ color: "oklch(0.15 0.05 230)" }}
          >
            हमारे Students की सफलता की कहानी
          </h2>
          <p className="text-gray-600 text-base max-w-2xl mx-auto">
            These students trained at Z.info and are now earning{" "}
            <span className="font-bold text-green-600">
              ₹40,000–₹50,000+ per month
            </span>
          </p>
          <div
            className="w-16 h-1 mx-auto rounded-full mt-3"
            style={{ background: "oklch(0.65 0.18 55)" }}
          />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-10">
          {students.map((s, i) => (
            <StudentCard
              key={s.name}
              student={s}
              index={i + 1}
              delay={i * 60}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function StudentCard({
  student,
  index,
  delay,
}: {
  student: (typeof students)[0];
  index: number;
  delay: number;
}) {
  const ref = useReveal();
  const initials = student.name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("");
  return (
    <div
      ref={ref}
      className="reveal hover-lift bg-white rounded-2xl p-5 text-center shadow-md cursor-default"
      style={{ transitionDelay: `${delay}ms` }}
      data-ocid={`success.item.${index}`}
    >
      <div
        className={`w-14 h-14 rounded-full ${student.color} mx-auto mb-3 flex items-center justify-center text-white font-black text-lg`}
      >
        {initials}
      </div>
      <h4 className="font-bold text-gray-800 text-sm">{student.name}</h4>
      <p className="text-xs text-gray-500 mb-2">{student.role}</p>
      <Badge className="bg-green-100 text-green-700 border-green-200 text-xs px-3 py-1 font-bold">
        {student.salary}
      </Badge>
      <p className="text-xs text-gray-400 mt-2 flex items-center justify-center gap-1">
        <MapPin size={11} /> {student.location}
      </p>
    </div>
  );
}

function EnquirySection() {
  const ref = useReveal();
  const [form, setForm] = useState({ name: "", mobile: "", address: "" });
  const mutation = useSubmitEnquiry();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.mobile) {
      toast.error("Please fill in your name and mobile number.");
      return;
    }
    try {
      await mutation.mutateAsync(form);
      toast.success(
        "✅ Your enquiry has been submitted! We will call you soon.",
      );
      setForm({ name: "", mobile: "", address: "" });
    } catch {
      toast.error(
        "Something went wrong. Please try again or call us directly.",
      );
    }
  };

  return (
    <section
      id="enquiry"
      className="py-20 px-4"
      style={{ background: "oklch(0.18 0.05 230)" }}
    >
      <div className="max-w-2xl mx-auto">
        <div ref={ref} className="reveal">
          <div
            className="rounded-3xl p-8 sm:p-10 shadow-2xl border"
            style={{
              background: "oklch(0.22 0.055 230)",
              borderColor: "oklch(0.65 0.18 55 / 0.4)",
            }}
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-black text-white mb-2">
                Join Now / <span className="gradient-text">अभी जुड़ें</span>
              </h2>
              <p className="text-gray-400">
                अपना नाम और नंबर दें, हम आपसे संपर्क करेंगे
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
              data-ocid="enquiry.panel"
            >
              <div>
                <label
                  htmlFor="enq-name"
                  className="text-gray-300 text-sm font-medium mb-1 block"
                >
                  Your Name *
                </label>
                <Input
                  id="enq-name"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                  className="bg-white/10 border-white/20 text-white placeholder:text-gray-500 focus:border-orange-500"
                  data-ocid="enquiry.input"
                />
              </div>
              <div>
                <label
                  htmlFor="enq-mobile"
                  className="text-gray-300 text-sm font-medium mb-1 block"
                >
                  Mobile Number *
                </label>
                <Input
                  id="enq-mobile"
                  type="tel"
                  placeholder="Enter your 10-digit mobile number"
                  value={form.mobile}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, mobile: e.target.value }))
                  }
                  className="bg-white/10 border-white/20 text-white placeholder:text-gray-500 focus:border-orange-500"
                  data-ocid="enquiry.input"
                />
              </div>
              <div>
                <label
                  htmlFor="enq-address"
                  className="text-gray-300 text-sm font-medium mb-1 block"
                >
                  Address
                </label>
                <Textarea
                  id="enq-address"
                  placeholder="Your city / address"
                  value={form.address}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, address: e.target.value }))
                  }
                  className="bg-white/10 border-white/20 text-white placeholder:text-gray-500 focus:border-orange-500 resize-none"
                  rows={3}
                  data-ocid="enquiry.textarea"
                />
              </div>
              <Button
                type="submit"
                disabled={mutation.isPending}
                className="w-full py-6 text-base font-bold text-white rounded-full transition-all hover:brightness-110"
                style={{ background: "oklch(0.65 0.18 55)" }}
                data-ocid="enquiry.submit_button"
              >
                {mutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Enquiry / जमा करें"
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const ref = useReveal();
  return (
    <section
      id="contact"
      className="py-20 px-4"
      style={{ background: "oklch(0.96 0.005 240)" }}
    >
      <div className="max-w-4xl mx-auto">
        <div ref={ref} className="reveal text-center mb-12">
          <h2
            className="text-3xl sm:text-4xl font-black mb-3"
            style={{ color: "oklch(0.15 0.05 230)" }}
          >
            Contact Us / <span className="gradient-text">संपर्क करें</span>
          </h2>
          <div
            className="w-16 h-1 mx-auto rounded-full"
            style={{ background: "oklch(0.65 0.18 55)" }}
          />
        </div>

        <div className="grid sm:grid-cols-3 gap-6 mb-10">
          <ContactCard
            icon={<Phone size={28} />}
            title="Phone 1"
            value="8340505173"
            link="tel:8340505173"
            highlight
          />
          <ContactCard
            icon={<Phone size={28} />}
            title="Phone 2"
            value="7970727771"
            link="tel:7970727771"
          />
          <ContactCard
            icon={<MapPin size={28} />}
            title="Address"
            value="Hajipur, Vaishali, Bihar"
          />
        </div>

        {/* YouTube */}
        <div className="text-center mb-8">
          <a
            href="https://youtube.com/@Z.info7771"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full text-white font-bold transition-all hover:scale-105 hover:brightness-110"
            style={{ background: "#FF0000" }}
            data-ocid="contact.link"
          >
            <Youtube size={22} /> YouTube: Z.info7771
          </a>
        </div>

        {/* Big call button */}
        <div className="text-center">
          <a
            href="tel:8340505173"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full text-white text-xl font-black shadow-2xl transition-all hover:scale-105 hover:brightness-110 w-full sm:w-auto justify-center"
            style={{ background: "oklch(0.65 0.18 55)" }}
            data-ocid="contact.primary_button"
          >
            <Phone size={26} /> 📞 Call Now: 8340505173
          </a>
        </div>
      </div>
    </section>
  );
}

function ContactCard({
  icon,
  title,
  value,
  link,
  highlight,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  link?: string;
  highlight?: boolean;
}) {
  const ref = useReveal();
  const inner = (
    <div
      ref={ref}
      className="reveal hover-lift bg-white rounded-2xl p-6 text-center shadow-md cursor-default"
    >
      <div
        className="w-14 h-14 rounded-full mx-auto mb-4 flex items-center justify-center text-white"
        style={{
          background: highlight
            ? "oklch(0.65 0.18 55)"
            : "oklch(0.22 0.05 230)",
        }}
      >
        {icon}
      </div>
      <h4 className="font-semibold text-gray-500 text-xs uppercase mb-1">
        {title}
      </h4>
      <p
        className="font-bold text-lg"
        style={{
          color: highlight ? "oklch(0.65 0.18 55)" : "oklch(0.15 0.05 230)",
        }}
      >
        {value}
      </p>
    </div>
  );
  if (link) {
    return (
      <a href={link} data-ocid="contact.link">
        {inner}
      </a>
    );
  }
  return inner;
}

function PreFooterCTA() {
  return (
    <section
      className="py-16 px-4 text-center"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.60 0.12 190), oklch(0.22 0.07 230))",
      }}
    >
      <div className="max-w-3xl mx-auto">
        <p className="text-4xl font-black text-white mb-4">हुनर है तो कदर है 💪</p>
        <p className="text-white/80 text-lg mb-8">
          Join thousands of successful mobile engineers trained at Z.info. Your
          career starts here.
        </p>
        <a
          href="tel:8340505173"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-white text-base shadow-lg transition-all hover:scale-105"
          style={{ background: "oklch(0.65 0.18 55)" }}
          data-ocid="cta.primary_button"
        >
          <Phone size={18} /> Call Now & Enroll Today
        </a>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const hostname = window.location.hostname;
  return (
    <footer style={{ background: "oklch(0.12 0.045 230)" }}>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid sm:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center font-black text-white text-xl"
                style={{ background: "oklch(0.65 0.18 55)" }}
              >
                Z
              </div>
              <span className="text-white font-bold">Z.info Institute</span>
            </div>
            <p className="text-gray-400 text-sm">हुनर है तो कदर है</p>
            <p className="text-gray-500 text-xs mt-2">
              Mobile Training Institute
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4
              className="text-sm font-bold uppercase mb-4"
              style={{ color: "oklch(0.65 0.18 55)" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-2">
              {["Home", "Courses", "Success Stories", "Contact"].map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase().replace(" ", "-")}`}
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                    data-ocid="footer.link"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-sm font-bold uppercase mb-4"
              style={{ color: "oklch(0.65 0.18 55)" }}
            >
              Contact
            </h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a
                  href="tel:8340505173"
                  className="hover:text-white transition-colors flex items-center gap-2"
                  data-ocid="footer.link"
                >
                  <Phone size={13} /> 8340505173
                </a>
              </li>
              <li>
                <a
                  href="tel:7970727771"
                  className="hover:text-white transition-colors flex items-center gap-2"
                  data-ocid="footer.link"
                >
                  <Phone size={13} /> 7970727771
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={13} /> Hajipur, Vaishali, Bihar
              </li>
              <li>
                <a
                  href="https://youtube.com/@Z.info7771"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-2"
                  data-ocid="footer.link"
                >
                  <Youtube size={13} /> Z.info7771
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500"
          style={{ borderColor: "oklch(0.25 0.04 230)" }}
        >
          <span>
            © {year} Z.info Mobile Training Institute | Hajipur, Vaishali, Bihar
          </span>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition-colors"
          >
            Built with ❤️ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}

// ============ MAIN APP ============
function AppContent() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <AnnouncementBar />
      <HeroSection />
      <FeaturesSection />
      <CoursesSection />
      <SuccessSection />
      <EnquirySection />
      <ContactSection />
      <PreFooterCTA />
      <Footer />
      <Toaster richColors position="top-right" />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}
