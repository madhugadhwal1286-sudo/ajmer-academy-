import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle, 
  Users, 
  Trophy, 
  BookOpen, 
  ArrowRight,
  TrendingUp,
  Star
} from 'lucide-react';
import { Button, SectionHeading } from './UI';
import { COURSES, TOPPERS, TESTIMONIALS } from '../constants';

export const Hero = () => (
  <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
    <div className="absolute inset-0 aca-gradient-blue z-0">
      <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/graphy.png')]" />
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-aca-yellow/20 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-aca-blue/30 rounded-full blur-[100px] animate-pulse" />
    </div>

    <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 relative z-10 py-20">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="inline-block bg-aca-yellow/10 text-aca-yellow px-4 py-2 rounded-full font-black text-sm uppercase tracking-[0.2em] mb-6 border border-aca-yellow/20">
          BEST INSTITUTE FOR COMPETITIVE EXAM
        </span>
        <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.1] mb-8">
          Panorama <br />
          <span className="text-aca-yellow underline decoration-aca-blue underline-offset-8">Coaching</span>
        </h1>
        <p className="text-white/80 text-xl font-medium mb-12 leading-relaxed max-w-xl">
          Empowering Central & State competitive exam aspirants in Ajmer. 
          Expert administrative coaching with high selection rates in IAS, RAS, Police, SSC, Teacher, and Patwari streams.
        </p>


        <div className="flex flex-col sm:flex-row gap-6 mb-16">
          <Link to="/admission">
            <Button variant="secondary" className="w-full sm:w-auto h-full px-10 py-5 text-xl">
              Book Free Demo <ArrowRight className="inline ml-2" />
            </Button>
          </Link>
          <div className="flex -space-x-3 items-center">
            {[1,2,3,4].map(i => (
              <div key={i} className="w-12 h-12 rounded-full border-4 border-aca-blue bg-white overflow-hidden shadow-lg">
                <img src={`https://i.pravatar.cc/100?u=stu${i}`} alt="Student" />
              </div>
            ))}
            <div className="ml-4 text-white">
              <div className="flex items-center gap-1">
                <Star className="text-amber-400 fill-amber-400" size={16} />
                <span className="font-black text-lg">4.9/5</span>
              </div>
              <p className="text-xs uppercase font-bold tracking-widest text-white/60">Ajmer's Top Rated</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-8">
          <div className="text-center md:text-left">
            <h4 className="text-3xl font-black text-aca-yellow mb-1">5000+</h4>
            <p className="text-white/60 text-[10px] uppercase font-bold tracking-widest">Students Mentored</p>
          </div>
          <div className="text-center md:text-left border-x border-white/10">
            <h4 className="text-3xl font-black text-aca-yellow mb-1">98%</h4>
            <p className="text-white/60 text-[10px] uppercase font-bold tracking-widest">Success Rate</p>
          </div>
          <div className="text-center md:text-left">
            <h4 className="text-3xl font-black text-aca-yellow mb-1">15+</h4>
            <p className="text-white/60 text-[10px] uppercase font-bold tracking-widest">Expert Faculty</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="hidden lg:block relative"
      >
        <div className="relative rounded-[40px] overflow-hidden border-[10px] border-white/10 shadow-2xl">
          <img 
            src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAGvBHkw3fB_U9dlnFii6jQOGbb8pwVcrWqYCsZHsd5L3rj9ed4jdf72Q5-1HRaKVG7fl_Er3S17jouWepK3sn0_kxXvqRSW6DktJTgEGuZ1vT-M3ARf_Ug9Vq_FE98iIg6waYeRyJIlg84=s680-w680-h510-rw" 
            alt="Panorama Coaching Institute" 
            className="w-full h-[500px] object-cover"
          />
          <div className="absolute inset-0 bg-aca-blue/10" />
        </div>
        <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-2xl aca-card border-l-8 border-aca-blue animate-bounce">
          <div className="flex items-center gap-4">
            <Trophy className="text-aca-yellow group-hover:scale-110" size={40} />
            <div>
              <p className="text-xs font-black uppercase text-aca-blue tracking-widest">Top Selection Hub</p>
              <h3 className="text-2xl font-black text-aca-dark">AJMER CITY #1</h3>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export const FeatureSection = () => {
  const highlights = [
    { title: 'Interactive Learning', desc: 'Modern classrooms with digital boards and smart tools.', icon: BookOpen },
    { title: 'Regular Assessments', desc: 'Weekly tests and detailed performance analysis reports.', icon: TrendingUp },
    { title: 'Expert Guidance', desc: 'Faculty with years of experience from top IITs and Medical colleges.', icon: Users },
    { title: 'Personal Doubt Solving', desc: 'One-on-one sessions to clear every tiny doubt instantly.', icon: CheckCircle },
  ];

  return (
    <section className="py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <SectionHeading title="Why Panorama Coaching Institute?" subtitle="We provide more than just traditional coaching; we build real career clarity and comprehensive preparation for government exams." />
        <div className="grid md:grid-cols-4 gap-12 mt-20">
          {highlights.map((h, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="w-20 h-20 bg-aca-blue/5 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:bg-aca-blue transition-colors duration-500">
                <h.icon className="text-aca-blue group-hover:text-white transition-colors duration-500" size={40} />
              </div>
              <h4 className="text-xl font-black mb-4 group-hover:text-aca-blue transition-colors">{h.title}</h4>
              <p className="text-gray-500 font-medium leading-relaxed">{h.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const CoursesSnippet = () => (
  <section className="py-32 bg-gray-50 px-4">
    <div className="max-w-7xl mx-auto">
      <SectionHeading title="Our Top Programs" subtitle="Specially designed tracks for every competitive milestone in a student's career." />
      <div className="grid md:grid-cols-3 gap-10 mt-16">
        {COURSES.map((c, i) => (
          <div key={i} className="aca-card overflow-hidden h-full flex flex-col">
            <div className="h-56 relative overflow-hidden">
              <img src={c.image} alt={c.name} className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
              <div className="absolute bottom-4 left-4 bg-aca-yellow text-white px-3 py-1 rounded-lg font-black text-[10px] uppercase tracking-widest">
                Enrolling Now
              </div>
            </div>
            <div className="p-8 flex-grow">
              <h3 className="text-2xl font-black mb-4">{c.name}</h3>
              <p className="text-gray-500 font-medium mb-6 line-clamp-3">{c.description}</p>
              <div className="flex items-center gap-2 text-aca-blue font-black text-sm mb-6">
                <TrendingUp size={20} />
                <span>Admission Open for 2026</span>
              </div>
              <Link to="/admission">
                <Button variant="outline" className="w-full text-xs">View Course Details</Button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const ResultsSnippet = () => (
  <section className="py-32 aca-gradient-blue px-4 overflow-hidden relative">
    <div className="max-w-7xl mx-auto relative z-10">
      <SectionHeading title="Legacy of Excellence" subtitle="Meet the toppers who made Ajmer proud on the national stage." light />
      <div className="grid md:grid-cols-3 gap-10 mt-16">
        {TOPPERS.map((t, i) => (
          <div key={i} className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 text-center">
            <div className="w-32 h-32 rounded-full border-4 border-aca-yellow mx-auto mb-6 p-1 bg-white">
              <img src={t.image} alt={t.name} className="w-full h-full object-cover rounded-full" />
            </div>
            <h4 className="text-2xl font-black text-white mb-2">{t.name}</h4>
            <p className="text-aca-yellow font-black uppercase tracking-widest text-[10px] mb-4">{t.course}</p>
            <div className="bg-aca-yellow/10 rounded-2xl p-4">
              <h5 className="text-3xl font-black text-aca-yellow">{t.rank}</h5>
              <p className="text-white/60 text-xs font-bold uppercase tracking-widest">{t.score}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-16 text-center">
        <Link to="/results">
          <Button variant="secondary" className="px-12">View Full Results Wall</Button>
        </Link>
      </div>
    </div>
  </section>
);
