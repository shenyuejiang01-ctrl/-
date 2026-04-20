/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  ArrowUpRight, 
  Instagram, 
  Linkedin,
  Github,
  ChevronRight,
  Monitor,
  Video,
  Users,
  Target,
  Sparkles,
  Zap,
  TrendingUp,
  Globe,
  BarChart3,
  Dribbble,
  Twitter,
  Framer,
  Layers,
  Wand2,
  MousePointer2
} from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, EXPERIENCES, EDUCATION } from './constants';
import { cn } from './lib/utils';

export default function App() {
  const [filter, setFilter] = useState<string>('全部');
  const categories = ['全部', '校内作品', '实习作品', '海外项目'];

  const filteredProjects = useMemo(() => {
    if (filter === '全部') return PROJECTS;
    return PROJECTS.filter(p => p.category === filter);
  }, [filter]);

  const bioIcons = [<Sparkles />, <TrendingUp />, <Zap />, <Globe />, <BarChart3 />];

  const getProjectTypeName = (id: string) => {
    if (id.includes('wechat')) return '公众号';
    if (id.includes('uni-gala') || id.includes('ucca-')) return '视频';
    if (id.includes('choccy')) return '账号';
    return '内容';
  };

  return (
    <div className="min-h-screen bg-primary font-sans text-white/90">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/5 bg-primary/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="text-xl font-bold tracking-tighter uppercase whitespace-nowrap">
            MIA<span className="text-accent underline decoration-2 underline-offset-4">JIANG</span>
          </div>
          <div className="hidden space-x-12 text-[10px] uppercase tracking-[0.3em] md:flex font-black items-center">
            <a href="#about" className="hover:text-accent transition-colors">
              ABOUT
            </a>
            <a href="#experience" className="hover:text-accent transition-colors">
              RESUME
            </a>
            <a href="#work" className="hover:text-accent transition-colors">
              WORKS
            </a>
            <a href="#contact" className="hover:text-accent transition-colors">
              CONTACT
            </a>
          </div>
          <button 
            className="rounded-full border border-white/20 px-4 py-1.5 text-[10px] uppercase tracking-widest hover:border-accent hover:bg-accent/10 transition-all font-bold"
            onClick={() => document.getElementById('contact')?.scrollIntoView()}
          >
            与我联系 / CONNECT
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="relative flex flex-col items-center justify-center pt-32 pb-20 px-6 md:pt-48 md:pb-32 overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center relative z-10"
        >
          <div className="inline-block rounded-full border border-accent/30 bg-accent/5 px-4 py-1 text-[10px] uppercase tracking-[0.3em] text-accent mb-6 font-bold">
            {PERSONAL_INFO.role} / CONTENT OPERATIONS
          </div>
          
          <div className="mb-32 lg:mb-48 relative">
            <h1 className="text-7xl md:text-[10rem] font-black tracking-tighter leading-[0.8] mix-blend-difference mb-2">
              MIA <span className="text-helper italic">JIANG</span>
            </h1>
            <div className="absolute top-full right-0 mt-2 md:mt-4">
               <h2 className="text-2xl md:text-5xl font-black tracking-[0.3em] text-white italic scale-y-90 transform origin-right">
                {PERSONAL_INFO.chineseName}
              </h2>
            </div>
          </div>

          <p className="max-w-2xl mx-auto text-sm md:text-base text-white/50 tracking-widest font-light mb-12 border-l border-r border-white/10 px-8 py-2 inline-block">
            {PERSONAL_INFO.intro}
          </p>
          
          <div className="flex justify-center gap-8 items-center">
            <a href="#work" className="group flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-bold border-b border-accent pb-1 hover:border-white transition-all">
              <span>查看作品 / VIEW WORKS</span> 
              <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
            <div className="h-4 w-[1px] bg-white/10" />
            <a href="#contact" className="group flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-bold opacity-40 hover:opacity-100 transition-opacity">
              <span>与我联络 / CONTACT</span> 
              <ChevronRight size={14} />
            </a>
          </div>
        </motion.div>
        
        {/* Background Accents */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-[500px] w-[500px] rounded-full bg-accent/10 blur-[120px] animate-pulse" />
      </section>

      {/* Education Section (Moved above Experience) */}
      <section id="education" className="py-24 px-6 md:py-32 border-y border-white/5 bg-white/[0.01]">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
            <div className="lg:col-span-1">
              <div className="text-[10px] uppercase tracking-[0.4em] text-accent mb-4 font-bold flex items-center gap-2">
                <div className="h-[1px] w-4 bg-accent" />
                ACADEMIC
              </div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">教育<span className="font-light text-white/50">背景</span></h2>
              <p className="mt-6 text-sm text-white/30 font-light leading-relaxed max-w-xs">
                扎实的传媒理论基础与跨文化传播视野，专注于平台社会与算法文化研究。
              </p>
            </div>
            <div className="lg:col-span-2 space-y-16">
              {EDUCATION.map((edu, i) => (
                <div key={i} className="group">
                  <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/5 pb-8 group-hover:border-accent transition-colors">
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-accent mb-2 font-bold">{edu.period}</div>
                      <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-2 group-hover:translate-x-2 transition-transform">{edu.school}</h3>
                      <div className="text-base text-white/60 font-medium">{edu.degree}</div>
                    </div>
                    <div className="mt-4 md:mt-0 text-[10px] text-white/30 uppercase tracking-widest font-mono">
                      {edu.details.join(' | ')}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-6 md:py-32">
        <div className="mx-auto max-w-7xl">
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
            <div className="lg:col-span-1">
              <div className="text-[10px] uppercase tracking-[0.4em] text-accent mb-4 font-bold flex items-center gap-2">
                <div className="h-[1px] w-4 bg-accent" />
                EXPERIENCE
              </div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">实习<span className="font-light text-white/50">历程</span></h2>
            </div>
            
            <div className="lg:col-span-2 space-y-8">
              {EXPERIENCES.map((exp, i) => (
                <div key={i} className="group relative p-8 rounded-3xl border border-white/5 hover:bg-white/[0.02] transition-all">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
                    <div>
                      <div className="text-[9px] uppercase tracking-widest text-accent font-bold mb-2">{exp.period}</div>
                      <h3 className="text-2xl font-bold tracking-tight">{exp.role}</h3>
                      <div className="text-sm text-white/40 font-medium uppercase tracking-[0.1em] mt-1">{exp.company}</div>
                    </div>
                    <div className="mt-4 md:mt-0 opacity-20 group-hover:opacity-100 transition-opacity">
                      <ChevronRight size={24} className="text-accent" />
                    </div>
                  </div>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {exp.achievements.map((item, idx) => (
                      <li key={idx} className="text-xs text-white/50 leading-relaxed flex items-start gap-3 bg-white/5 p-4 rounded-xl">
                        <div className="mt-1 h-1.5 w-1.5 bg-accent shrink-0 rotate-45" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="py-24 px-6 md:py-32 border-t border-white/5 bg-white/[0.01]">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-20">
            <div className="text-[10px] uppercase tracking-[0.4em] text-accent mb-4 font-bold">Capabilities</div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">核心 <span className="font-light text-white/50">胜任力</span></h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {PERSONAL_INFO.bio?.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-10 glass rounded-[40px] hover:border-accent/40 transition-all text-center md:text-left"
              >
                <div className="h-14 w-14 flex items-center justify-center bg-white/5 rounded-[20px] text-accent mb-8 group-hover:scale-110 group-hover:bg-accent/10 transition-all mx-auto md:mx-0">
                  {bioIcons[i % bioIcons.length]}
                </div>
                <h3 className="text-xl font-bold tracking-tight mb-4 flex items-center gap-3 justify-center md:justify-start">
                  {item.title}
                </h3>
                <p className="text-sm text-white/40 leading-relaxed font-light">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="p-8 glass rounded-[40px] border-white/10">
              <h4 className="text-xs uppercase tracking-[0.3em] font-bold mb-6 text-accent flex items-center gap-3 justify-center md:justify-start decoration-accent border-b border-white/5 pb-4">
                技能储备 / SKILLS
              </h4>
              <div className="flex flex-wrap gap-x-8 gap-y-4 justify-center md:justify-start">
                {PERSONAL_INFO.skills?.map(s => (
                  <div key={s} className="text-sm font-bold flex items-center gap-3 tracking-widest">
                    <div className="h-1.5 w-1.5 bg-accent rounded-full animate-pulse" />
                    {s}
                  </div>
                ))}
              </div>
            </div>
            <div className="p-8 glass rounded-[40px] border-white/10">
              <h4 className="text-xs uppercase tracking-[0.3em] font-bold mb-6 text-accent flex items-center gap-3 justify-center md:justify-start border-b border-white/5 pb-4">
                辅助工具 / TOOLS
              </h4>
              <p className="text-xs leading-relaxed text-white/40 font-mono tracking-wider text-center md:text-left px-4 md:px-0">
                {PERSONAL_INFO.tools}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="work" className="py-24 px-6 md:py-32 bg-primary">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
            <div>
              <div className="text-[10px] uppercase tracking-[0.4em] text-accent mb-4 font-bold flex items-center gap-2">
                <div className="h-[1px] w-4 bg-accent" />
                PORTFOLIO
              </div>
              <h2 className="text-4xl md:text-7xl font-bold tracking-tighter shrink-0">精选 <span className="font-light text-white/50">案例展示</span></h2>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={cn(
                    "px-6 py-2 rounded-full text-[10px] uppercase tracking-widest border transition-all font-bold",
                    filter === cat 
                      ? "bg-accent border-accent text-white shadow-[0_0_20px_rgba(175,1,2,0.3)]" 
                      : "border-white/10 text-white/40 hover:border-white/20 hover:text-white/60"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16"
          >
            <AnimatePresence mode='popLayout'>
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 30 }}
                  transition={{ duration: 0.5 }}
                  className="group"
                >
                   <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block relative aspect-[16/10] overflow-hidden rounded-[32px] bg-white/5"
                  >
                    <img 
                      src={project.imageUrl} 
                      alt={project.title}
                      className="h-full w-full object-cover group-hover:scale-110 transition-all duration-1000"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full">
                      <span className="text-[8px] uppercase tracking-widest font-black text-white">{getProjectTypeName(project.id)}</span>
                    </div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-14 w-14 flex items-center justify-center bg-white text-primary rounded-full scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-500">
                      <ExternalLink size={20} />
                    </div>
                  </a>
                  
                  <div className="mt-8">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-accent font-black">{project.category}</span>
                      <div className="flex gap-6">
                        {project.stats?.map((s, idx) => (
                          <div key={idx} className="text-right">
                            <span className="text-[9px] uppercase tracking-tighter text-white/30 block mb-1 font-bold">{s.label}</span>
                            <span className="text-sm font-black tracking-tight">{s.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold tracking-tight mb-4 group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-white/40 font-light leading-relaxed mb-6 line-clamp-3">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map(tag => (
                        <span key={tag} className="text-[9px] uppercase tracking-widest text-white/30 px-3 py-1 glass rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 md:py-48 text-center relative overflow-hidden border-t border-white/5">
        <div className="mx-auto max-w-5xl relative z-10">
          <div className="text-[10px] uppercase tracking-[0.6em] text-accent mb-8 font-black">GET IN TOUCH</div>
          <h2 className="text-6xl md:text-9xl font-black tracking-tighter mb-16 leading-[0.8] uppercase flex flex-col items-center">
            <span>期待与您</span>
            <span className="text-white/20 italic font-light">共同塑造未来</span>
            <span className="text-accent underline decoration-accent/20 underline-offset-8">CORE GROWTH</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 max-w-3xl mx-auto">
            <a 
              href={`mailto:${PERSONAL_INFO.email}`} 
              className="group flex flex-col items-start p-10 glass rounded-[40px] hover:bg-accent/10 hover:border-accent transition-all duration-500"
            >
              <div className="h-14 w-14 flex items-center justify-center bg-accent/20 rounded-2xl text-accent mb-8 group-hover:scale-110 transition-transform">
                <Mail size={24} />
              </div>
              <div className="text-left w-full">
                <div className="text-[10px] uppercase tracking-widest text-white/40 mb-2 font-black flex items-center justify-between">
                  邮件 / EMAIL
                  <ArrowUpRight size={14} className="opacity-40 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </div>
                <div className="text-xl font-black tracking-tight lowercase break-all">{PERSONAL_INFO.email}</div>
              </div>
            </a>

            <div className="group flex flex-col items-start p-10 glass rounded-[40px] transition-all duration-500">
              <div className="h-14 w-14 flex items-center justify-center bg-white/5 rounded-2xl text-white/60 mb-8">
                <Phone size={24} />
              </div>
              <div className="text-left w-full">
                <div className="text-[10px] uppercase tracking-widest text-white/40 mb-2 font-black">
                  手机 微信号同 / PHONE
                </div>
                <div className="text-xl font-black tracking-tight">{PERSONAL_INFO.phone}</div>
              </div>
            </div>
          </div>

          <div className="flex justify-center flex-wrap gap-10">
            {PERSONAL_INFO.social.map((s, i) => (
              <a 
                key={i} 
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-3 text-[10px] uppercase tracking-[0.4em] font-black opacity-30 hover:opacity-100 transition-all hover:text-accent"
              >
                <div className="h-2 w-2 rounded-full bg-white opacity-20 group-hover:bg-accent group-hover:opacity-100 transition-all" />
                {s.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary/80 backdrop-blur-md py-16 px-6 border-t border-white/5">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="text-2xl font-black tracking-tighter uppercase whitespace-nowrap">MIA JIANG.</div>
            <div className="text-[8px] text-white/10 tracking-[0.5em] uppercase">
              STRATEGY • GROWTH • CONTENT • CREATIVE
            </div>
          </div>
          
          <div className="text-[10px] text-white/20 tracking-widest uppercase font-mono">
            © {new Date().getFullYear()} Mia Jiang Portfolio / Created with Build
          </div>

          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group h-14 w-14 flex flex-col items-center justify-center glass rounded-full hover:border-accent hover:text-accent transition-all animate-bounce mt-4 md:mt-0"
          >
            <ArrowUpRight size={20} className="-rotate-45" />
            <span className="text-[6px] font-black uppercase tracking-tighter mt-1 opacity-0 group-hover:opacity-100 transition-opacity">TOP</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
