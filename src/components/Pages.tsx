import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';
import { SectionHeading, Button } from './UI';
import { COURSES, FACULTY, TOPPERS } from '../constants';

export const PageHeader = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div className="aca-gradient-blue pt-40 pb-24 px-6 text-center">
    <div className="max-w-7xl mx-auto">
      <motion.h1 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-5xl md:text-7xl font-black text-white mb-6 uppercase tracking-tight"
      >
        {title}
      </motion.h1>
      {subtitle && (
        <p className="text-white/60 text-xl font-medium max-w-2xl mx-auto tracking-wide">
          {subtitle}
        </p>
      )}
    </div>
  </div>
);

export const CoursesPage = () => (
  <div className="min-h-screen">
    <PageHeader title="Our Programs" subtitle="Expertly designed curricula for competitive success." />
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto space-y-24">
        {COURSES.map((c, i) => (
          <div key={i} className={`flex flex-col ${i % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-16 items-center`}>
            <div className="w-full md:w-1/2">
              <div className="aca-card overflow-hidden h-[400px] shadow-2xl">
                <img src={c.image} alt={c.name} className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="w-full md:w-1/2 space-y-8">
              <span className="text-aca-blue font-black uppercase tracking-[0.2em] text-sm">Course Category</span>
              <h2 className="text-4xl md:text-5xl font-black">{c.name}</h2>
              <p className="text-gray-500 text-lg font-medium leading-relaxed">{c.description}</p>
              
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h5 className="text-[10px] uppercase font-black text-aca-blue tracking-widest mb-2">Duration</h5>
                  <p className="text-lg font-bold">{c.duration}</p>
                </div>
                <div>
                  <h5 className="text-[10px] uppercase font-black text-aca-blue tracking-widest mb-2">Ideal For</h5>
                  <p className="text-lg font-bold">{c.id.toUpperCase()} Aspirants</p>
                </div>
                <div>
                  <h5 className="text-[10px] uppercase font-black text-aca-blue tracking-widest mb-2">Batch Timing</h5>
                  <p className="text-lg font-bold">{c.timing}</p>
                </div>
                <div>
                  <h5 className="text-[10px] uppercase font-black text-aca-blue tracking-widest mb-2">Fees Detail</h5>
                  <p className="text-lg font-bold text-aca-blue">{c.fees}</p>
                </div>
              </div>

              <div className="space-y-4">
                <h5 className="text-[10px] uppercase font-black text-aca-blue tracking-widest mb-4">Core Benefits</h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {c.benefits.map((b, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-aca-dark font-bold text-sm">
                      <div className="w-2 h-2 rounded-full bg-aca-yellow" />
                      {b}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

export const FacultyPage = () => (
  <div className="min-h-screen">
    <PageHeader title="Our Experts" subtitle="Learn from the masterminds behind thousands of success stories." />
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
        {FACULTY.map((f, i) => (
          <div key={i} className="aca-card p-10 text-center group">
            <div className="w-40 h-40 rounded-full border-[6px] border-aca-blue/10 mx-auto mb-8 p-2 overflow-hidden group-hover:border-aca-blue transition-colors">
              <img src={f.image} alt={f.name} className="w-full h-full object-cover rounded-full" />
            </div>
            <h3 className="text-2xl font-black mb-2">{f.name}</h3>
            <p className="text-aca-blue font-black tracking-widest uppercase text-xs mb-6">{f.subject} Specialist</p>
            <div className="space-y-2 text-gray-500 font-bold text-sm">
              <p>{f.qualification}</p>
              <p>{f.experience} Experience</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

export const ResultsPage = () => (
  <div className="min-h-screen">
    <PageHeader title="The Result Wall" subtitle="Hard work meets expert guidance. Our results speak louder than words." />
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
        {TOPPERS.map((t, i) => (
          <div key={i} className="aca-card overflow-hidden text-center group">
             <div className="h-64 relative">
                <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-aca-blue/20 opacity-0 group-hover:opacity-100 transition-opacity" />
             </div>
             <div className="p-6">
                <h4 className="text-xl font-black mb-1">{t.name}</h4>
                <p className="text-[10px] uppercase font-black tracking-widest text-aca-blue mb-4">{t.course}</p>
                <div className="bg-aca-blue text-white rounded-xl py-3 px-4">
                  <p className="text-2xl font-black text-aca-yellow">{t.rank}</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest opacity-70">{t.score}</p>
                </div>
             </div>
          </div>
        ))}
        {/* Placeholder for more */}
        {[...Array(4)].map((_, i) => (
          <div key={i} className="aca-card overflow-hidden text-center bg-gray-50 flex items-center justify-center p-10 border-dashed border-2 border-gray-200">
            <p className="text-gray-400 font-black text-xl uppercase tracking-widest">And many more...</p>
          </div>
        ))}
      </div>
    </section>
  </div>
);

export const AdmissionPage = () => (
  <div className="min-h-screen">
    <PageHeader title="Pre-Admission Form" subtitle="Take the first step towards a brilliant future. Fill this form for a call-back." />
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto aca-card p-12 shadow-2xl">
        <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); alert('Form submitted successfully!'); }}>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-xs font-black uppercase tracking-widest text-aca-blue">Student Name</label>
              <input required className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-6 py-4 outline-none focus:border-aca-blue transition-colors font-bold" placeholder="E.g. Aryan Khan" />
            </div>
            <div className="space-y-3">
              <label className="text-xs font-black uppercase tracking-widest text-aca-blue">Contact Number</label>
              <input required type="tel" className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-6 py-4 outline-none focus:border-aca-blue transition-colors font-bold" placeholder="+91 XXXX XXX XXX" />
            </div>
          </div>
          
          <div className="space-y-3">
            <label className="text-xs font-black uppercase tracking-widest text-aca-blue">WhatsApp Number (Optional)</label>
            <input className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-6 py-4 outline-none focus:border-aca-blue transition-colors font-bold" placeholder="+91 XXXX XXX XXX" />
          </div>

          <div className="space-y-3">
            <label className="text-xs font-black uppercase tracking-widest text-aca-blue">Interested Course</label>
            <select className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-6 py-4 outline-none focus:border-aca-blue transition-colors font-bold">
              <option>IAS & RAS Career Foundation Program</option>
              <option>SSC (CGL, CHSL, MTS) & Government Prep</option>
              <option>Police Exam preparation (SI & Constable)</option>
              <option>Teacher Recruitment & Patwari Preparation</option>
            </select>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-black uppercase tracking-widest text-aca-blue">Highest Qualification & Target Exam</label>
            <input className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-6 py-4 outline-none focus:border-aca-blue transition-colors font-bold" placeholder="E.g. Graduate, IAS Target" />
          </div>


          <Button type="submit" className="w-full py-6 text-xl">Submit Admission Query</Button>
          <p className="text-center text-xs text-gray-400 font-bold uppercase tracking-widest mt-6">
            We respect your privacy. No spam, only education.
          </p>
        </form>
      </div>
    </section>
  </div>
);

export const ContactPage = () => (
  <div className="min-h-screen">
    <PageHeader title="Reach Us" subtitle="Visit Panorama Coaching Institute at Savitri Chouraha, Ajmer and start your preparation journey." />
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-12">
          <SectionHeading title="Contact Details" subtitle="Have questions? Drop by or give us a call." />
          
          <div className="space-y-8">
            <div className="flex items-start gap-6">
              <div className="w-14 h-14 bg-aca-blue/5 rounded-2xl flex items-center justify-center shrink-0">
                <MapPin className="text-aca-blue" size={32} />
              </div>
              <div>
                <h4 className="text-xl font-black mb-2">Main Campus</h4>
                <p className="text-gray-500 font-bold leading-relaxed">
                  Panorama Institute, Savitri Chouraha,<br />
                  near Jawahar Rangmanch, Suraj Vihar Colony,<br />
                  Ajmer, Rajasthan - 305001
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-14 h-14 bg-aca-blue/5 rounded-2xl flex items-center justify-center shrink-0">
                <Phone className="text-aca-blue" size={32} />
              </div>
              <div>
                <h4 className="text-xl font-black mb-2">Call/WhatsApp Support</h4>
                <p className="text-gray-500 font-bold leading-relaxed">
                  +91-7891944439 (Admissions Office)<br />
                  +91-7891944439 (Batch Coordinator)
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-14 h-14 bg-aca-blue/5 rounded-2xl flex items-center justify-center shrink-0">
                <Mail className="text-aca-blue" size={32} />
              </div>
              <div>
                <h4 className="text-xl font-black mb-2">Email Inquiries</h4>
                <p className="text-gray-500 font-bold leading-relaxed underline">
                  panoramaajmer@gmail.com<br />
                  info@panoramainstitute.com
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
             <a 
               href="https://wa.me/917891944439" 
               target="_blank" 
               rel="noopener noreferrer"
               className="inline-block"
             >
               <Button className="px-6 py-4 flex items-center gap-2">
                  <MessageSquare size={20} /> Chat on WhatsApp
               </Button>
             </a>
             
             <a 
               href="https://maps.google.com/maps?vet=10CAAQoqAOahcKEwjYxq-RqouVAxUAAAAAHQAAAAAQIg..i&rlz=1C1ONGR_enIN1067IN1067&sca_esv=51707b364e030c74&udm=1&pvq=Cg0vZy8xMWNuOXRxNnBy&lqi=ChFpbnN0aXR1dGUgbmVhciBtZUi3teyc0auAgAhaGxAAGAAYARgCIhFpbnN0aXR1dGUgbmVhciBtZZIBD2NvYWNoaW5nX2NlbnRlcg&fvr=1&cs=0&um=1&ie=UTF-8&fb=1&gl=in&sa=X&ftid=0x396be6f8cbf8e32f:0x42052a5c400e2496"
               target="_blank" 
               rel="noopener noreferrer"
               className="inline-block"
             >
               <Button variant="outline" className="px-6 py-4">
                  Open in Google Maps
                </Button>
             </a>
          </div>
        </div>

        <div className="aca-card overflow-hidden h-[600px] shadow-2xl">
          <iframe 
            src="https://maps.google.com/maps?q=Panorama+Institute,+Savitri+Chouraha,+near+Jawahar+Rangmanch,+Colony,+Ajmer,+Rajasthan+305001&t=&z=15&ie=UTF8&iwloc=&output=embed" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
          />
        </div>
      </div>
    </section>
  </div>
);
