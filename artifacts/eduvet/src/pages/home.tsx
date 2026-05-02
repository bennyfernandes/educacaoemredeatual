import { useState, useEffect } from "react";
import { motion, type Variants, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { Users, Play, Facebook, Instagram, Twitter, Linkedin, ArrowRight, ChevronDown, CheckCircle2, MapPin, Phone, Mail, ArrowUpRight, Medal, BookOpen, GraduationCap, Sparkles, Heart, Star, Award, Calendar, Globe, ShieldCheck, ClipboardList, Headphones, Scale, Stethoscope, Presentation, Laptop, ArrowUp, Clock, Hexagon, Circle, Triangle, Square, Box, Target, MessageCircle, FileEdit } from "lucide-react";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

// Custom Classical Column SVG Icon
const ColumnIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M4 20h16M4 4h16M6 4v16M10 4v16M14 4v16M18 4v16M5 2h14v2H5zM5 20h14v2H5z" />
  </svg>
);

const CertificateIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
  </svg>
);

const LaurelWreathIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M4 10a8 8 0 0 0 16 0" />
    <path d="M4 10c0-4.418 3.582-8 8-8s8 3.582 8 8" />
    <path d="M12 22v-4" />
    <path d="M8 18h8" />
  </svg>
);

const tickerItems = [
  { icon: BookOpen, text: "Metodologia adaptada ao modelo acadêmico brasileiro" },
  { icon: Clock, text: "Carga horária superior à exigida no Brasil" },
  { icon: Calendar, text: "Aulas presenciais em períodos de férias (jan/jul)" },
  { icon: Users, text: "Corpo docente internacional qualificado" },
  { icon: ShieldCheck, text: "Processo estruturado para facilitar a validação" },
];


export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-col font-sans">
      


      {/* 2. Navbar */}
      <div className="relative z-50 w-full bg-white border-b border-border">
        <nav className="mx-auto text-secondary h-[100px] md:h-[105px] flex items-center justify-between px-6 xl:px-0 max-w-[1200px]">
          <Link href="/" className="flex items-center gap-2 group cursor-pointer">
            <img src="/logo-navbar.png" alt="EducAção em Rede" className="h-[80px] md:h-[90px] w-auto object-contain" />
          </Link>
          
          <div className="hidden md:flex items-center gap-8 text-[13px] font-semibold tracking-wide">
            <Link href="/" className="text-[#f15a24] border-b-2 border-[#f15a24] pb-1">HOME.</Link>
            <Link href="/campus" className="hover:text-[#f15a24] hover:border-[#f15a24] transition-all pb-1 border-b-2 border-transparent">CAMPUS.</Link>
            <Link href="/programs" className="hover:text-[#f15a24] hover:border-[#f15a24] transition-all pb-1 border-b-2 border-transparent">PROGRAMS.</Link>
            <div className="flex items-center gap-1 cursor-pointer hover:text-[#f15a24] hover:border-[#f15a24] transition-all pb-1 border-b-2 border-transparent">
              PAGES <ChevronDown className="h-3 w-3" />
            </div>
            <Link href="/events" className="hover:text-[#f15a24] hover:border-[#f15a24] transition-all pb-1 border-b-2 border-transparent">EVENTS.</Link>
          </div>

          <div className="flex items-center gap-6">
            <button className="btn-outline hidden sm:flex">
              INSCREVA-SE <ArrowUpRight className="w-4 h-4 ml-1" />
            </button>
          </div>
        </nav>
      </div>

      {/* 3. Hero */}
      <section className="w-full flex flex-col relative overflow-hidden">
        {/* Background Image with Dark Blue Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero-bg.png" 
            alt="Universidad Del Sol" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#001233]/97 via-[#001233]/85 to-[#001233]/50"></div>
        </div>

        {/* Hero content columns */}
        <div className="w-full flex flex-col md:flex-row max-w-[1200px] mx-auto relative z-10 px-6 xl:px-0 min-h-[600px]">
          {/* Left: text */}
          <motion.div 
            className="w-full md:w-[55%] pt-[80px] pb-[28px] flex flex-col items-start pr-0 md:pr-12"
            initial="hidden" animate="visible" variants={staggerContainer}
          >
            {/* Pill label */}
            <motion.div variants={fadeInUp} className="flex items-center gap-2 bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full mb-6 inline-flex">
              <Award className="w-4 h-4 text-[#f15a24]" />
              <span className="text-[11px] font-bold text-white uppercase tracking-[0.1em]">MESTRADO E DOUTORADO INTERNACIONAL</span>
            </motion.div>

            {/* H1 stacked like in the image */}
            <motion.h1 variants={fadeInUp} className="text-[44px] md:text-[58px] font-extrabold leading-[1.05] tracking-[-0.02em] text-white mb-5 mt-2">
              Realize seu sonho:<br />
              <span className="text-[#f15a24]">Mestrado ou Doutorado<br />Internacional</span>{" "}sem sair<br />do Brasil!
            </motion.h1>

            {/* Orange accent bar */}
            <motion.div variants={fadeInUp} className="w-14 h-[4px] bg-[#f15a24] rounded-full mb-5" />

            {/* Paragraph */}
            <motion.p variants={fadeInUp} className="text-white/85 text-[15px] md:text-[16px] leading-[1.7] max-w-[520px] mb-8 font-normal">
              Você sempre quis um título internacional, mas as barreiras eram grandes? Nós encurtamos essa distância. Com suporte total aqui no Brasil, você estuda com tranquilidade e segurança.
            </motion.p>

            {/* Buttons */}
            <motion.div variants={fadeInUp} className="flex flex-col xl:flex-row items-center gap-4 w-full">
              <button className="bg-[#2d8e3e] hover:bg-[#257a34] text-white font-bold px-6 py-[14px] rounded-[4px] flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] uppercase text-[12px] tracking-wider whitespace-nowrap w-full xl:w-auto">
                FALAR COM ESPECIALISTA AGORA <ArrowRight className="w-4 h-4" />
              </button>
              <button className="bg-transparent border-[1.5px] border-[#1a7abf] text-[#1a7abf] hover:bg-[#1a7abf] hover:text-white font-bold px-6 py-[14px] rounded-[4px] flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] uppercase text-[12px] tracking-wider whitespace-nowrap w-full xl:w-auto">
                QUERO ENTENDER COMO FUNCIONA
              </button>
            </motion.div>
          </motion.div>

          {/* Right: image */}
          <motion.div 
            className="w-full md:w-[45%] relative flex items-center justify-center pt-12 md:pt-0"
            initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative">
              <img src="/unades-logo.png" alt="UNADES Logo" className="w-auto h-[380px] md:h-[460px] object-contain relative z-10" style={{ filter: 'drop-shadow(0 0 24px rgba(255,255,255,0.35)) drop-shadow(0 8px 32px rgba(0,0,0,0.4))' }} />
            </div>
          </motion.div>
        </div>

        {/* Horizontal list of benefits at the bottom of the hero */}
        <div className="relative z-10 w-full px-6 xl:px-0 py-8">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
            className="max-w-[1200px] mx-auto flex flex-col lg:flex-row items-center justify-center gap-y-4 gap-x-16 w-full"
          >
            <motion.div variants={fadeInUp} className="flex items-center gap-3 whitespace-nowrap">
              <GraduationCap className="w-6 h-6 text-[#f15a24] shrink-0" />
              <span className="text-white text-[13px] xl:text-[14px] font-normal tracking-wide">Aulas presenciais em períodos de férias</span>
            </motion.div>

            <motion.div variants={fadeInUp} className="flex items-center gap-3 whitespace-nowrap">
              <ClipboardList className="w-6 h-6 text-[#f15a24] shrink-0" />
              <span className="text-white text-[13px] xl:text-[14px] font-normal tracking-wide">Programas estruturados para validação no Brasil</span>
            </motion.div>

            <motion.div variants={fadeInUp} className="flex items-center gap-3 whitespace-nowrap">
              <Headphones className="w-6 h-6 text-[#f15a24] shrink-0" />
              <span className="text-white text-[13px] xl:text-[14px] font-normal tracking-wide">Suporte completo do início ao fim</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 4. Founder Message */}
      <section className="w-full bg-white section-padding px-6 md:px-10">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center gap-12">
          <motion.div 
            className="w-full md:w-[35%] flex items-center justify-center"
            initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.7 }}
          >
            <img src="/unades-logo-2.png" alt="Instituto EducAção em Rede" className="w-auto h-[520px] object-contain" />
          </motion.div>
          
          <motion.div 
            className="w-full md:w-[65%] flex flex-col items-start"
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-[#f15a24] text-[12px] font-bold uppercase tracking-[0.15em] mb-3 flex items-center gap-3 after:content-[''] after:block after:w-8 after:h-[2px] after:bg-[#f15a24]">VALIDADE E SEGURANÇA ACADÊMICA</motion.div>
            <motion.h2 variants={fadeInUp} className="font-extrabold text-[36px] md:text-[42px] leading-[1.15] tracking-[-0.02em] text-[#1a337a] mb-6">
              Formação internacional com <span className="text-[#f15a24]">reconhecimento</span> e <span className="text-[#2d8e3e]">segurança</span> do início ao fim
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-[#333] text-[15px] leading-[1.8] mb-5">
              A UNADES oferece programas de Mestrado e Doutorado alinhados às diretrizes brasileiras e aos acordos do Mercosul, com estrutura pensada para facilitar o reconhecimento do diploma no Brasil.
            </motion.p>
            <motion.p variants={fadeInUp} className="text-[#333] text-[15px] leading-[1.8]">
              Com metodologia voltada ao modelo de pesquisa brasileiro, corpo docente qualificado e formato intensivo, você conquista uma formação de excelência conciliando estudos e rotina profissional.
            </motion.p>

            {/* 3 logos de certificação */}
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-start gap-6 mt-8 pt-6 border-t border-gray-100 w-full">
              {/* Mercosul */}
              <div className="flex items-center gap-3 flex-1">
                <img src="/mercosul.png" alt="Mercosul" className="h-[44px] w-auto object-contain shrink-0" />
                <div className="flex flex-col">
                  <span className="font-bold text-[13px] text-[#1a337a] uppercase tracking-wide">MERCOSUL</span>
                  <span className="text-[12px] text-[#555] leading-[1.5]">Acordo de Admissao de Titulos e Graus</span>
                </div>
              </div>
              {/* CONES */}
              <div className="flex items-center gap-3 flex-1">
                <img src="/cones.png" alt="CONES" className="h-[56px] w-auto object-contain shrink-0" />
                <div className="flex flex-col">
                  <span className="font-bold text-[13px] text-[#1a337a] uppercase tracking-wide">CONES</span>
                  <span className="text-[12px] text-[#555] leading-[1.5]">Conselho Nacional de Educacao Superior Paraguay</span>
                </div>
              </div>
              {/* LDB */}
              <div className="flex items-start gap-3 flex-1">
                <img src="/ldb.png" alt="LDB 9394/96" className="h-[64px] w-auto object-contain shrink-0 mt-0.5" />
                <div className="flex flex-col pt-0.5">
                  <span className="font-bold text-[13px] text-[#1a337a] uppercase tracking-wide">LDB 9.394/96</span>
                  <span className="text-[12px] text-[#555] leading-[1.5]">Conforme a Lei de Diretrizes e Bases da Educacao.</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>







      {/* 5. Programas */}
      <section className="w-full px-6 md:px-10 section-padding relative overflow-hidden bg-gradient-to-b from-[#0a1e4a] via-[#0d2a5c] to-[#0a1e4a]">
        {/* Subtle background glow */}
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <div className="absolute top-[20%] left-[15%] h-72 w-72 rounded-full bg-[#1a4d9f]/20 blur-[100px]" />
          <div className="absolute bottom-[10%] right-[10%] h-64 w-64 rounded-full bg-[#144fb4]/15 blur-[100px]" />
        </div>

        <div className="max-w-[1200px] mx-auto relative z-10">
          {/* Section header - matching the Founder section pattern */}
          <motion.div
            className="flex flex-col items-start mb-12"
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-[#f15a24] text-[12px] font-bold uppercase tracking-[0.15em] mb-3 flex items-center gap-3 after:content-[''] after:block after:w-8 after:h-[2px] after:bg-[#f15a24]">NOSSOS PROGRAMAS</motion.div>
            <motion.h2 variants={fadeInUp} className="font-extrabold text-[36px] md:text-[42px] leading-[1.15] tracking-[-0.02em] text-white mb-4">
              Escolha o programa ideal para <span className="text-[#f15a24]">sua carreira</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="max-w-[560px] text-[15px] leading-[1.8] text-white/70">
              Programas de Mestrado e Doutorado estruturados para profissionais que buscam crescimento acadêmico e novas oportunidades.
            </motion.p>
          </motion.div>

          {/* Cards grid */}
          <motion.div
            className="grid w-full grid-cols-1 gap-6 md:grid-cols-3"
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
          >
            {/* Card 1 - Ciências Jurídicas */}
            <motion.div
              variants={fadeInUp}
              className="group relative flex flex-col overflow-hidden rounded-[4px] bg-gradient-to-b from-[#1e5894] to-[#0b2959] cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)]"
            >
              <div className="flex flex-col p-7 pb-6 flex-grow pt-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex h-[56px] w-[56px] items-center justify-center rounded-full bg-white/20 group-hover:bg-[#f15a24] transition-colors">
                    <Scale className="h-6 w-6 text-white" strokeWidth={2} />
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/60 group-hover:text-white transition-colors" strokeWidth={2} />
                </div>
                <h3 className="text-[22px] font-extrabold leading-[1.2] tracking-[-0.02em] text-white mb-3">
                  Ciências Jurídicas
                </h3>
                <p className="text-[14px] leading-[1.7] text-white/80 mb-8 flex-grow">
                  Para profissionais do Direito que buscam crescimento na carreira, atuação acadêmica ou progressão no serviço público.
                </p>
                <div className="flex items-center pt-4 border-t border-white/20 mt-auto">
                  <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-white">Mestrado/Doutorado</span>
                </div>
              </div>
            </motion.div>

            {/* Card 2 - Ciências da Educação */}
            <motion.div
              variants={fadeInUp}
              className="group relative flex flex-col overflow-hidden rounded-[4px] bg-gradient-to-b from-[#309742] to-[#1a5b25] cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)]"
            >
              <div className="flex flex-col p-7 pb-6 flex-grow pt-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex h-[56px] w-[56px] items-center justify-center rounded-full bg-white/20 group-hover:bg-[#f15a24] transition-colors">
                    <BookOpen className="h-6 w-6 text-white" strokeWidth={2} />
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/60 group-hover:text-white transition-colors" strokeWidth={2} />
                </div>
                <h3 className="text-[22px] font-extrabold leading-[1.2] tracking-[-0.02em] text-white mb-3">
                  Ciências da Educação
                </h3>
                <p className="text-[14px] leading-[1.7] text-white/80 mb-8 flex-grow">
                  Ideal para educadores que desejam avançar na carreira acadêmica e ampliar suas oportunidades profissionais.
                </p>
                <div className="flex items-center pt-4 border-t border-white/20 mt-auto">
                  <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-white">Mestrado/Doutorado</span>
                </div>
              </div>
            </motion.div>

            {/* Card 3 - Saúde Pública */}
            <motion.div
              variants={fadeInUp}
              className="group relative flex flex-col overflow-hidden rounded-[4px] bg-gradient-to-b from-[#2181b8] to-[#10527c] cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)]"
            >
              <div className="flex flex-col p-7 pb-6 flex-grow pt-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex h-[56px] w-[56px] items-center justify-center rounded-full bg-white/20 group-hover:bg-[#f15a24] transition-colors">
                    <Stethoscope className="h-6 w-6 text-white" strokeWidth={2} />
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/60 group-hover:text-white transition-colors" strokeWidth={2} />
                </div>
                <h3 className="text-[22px] font-extrabold leading-[1.2] tracking-[-0.02em] text-white mb-3">
                  Saúde Pública
                </h3>
                <p className="text-[14px] leading-[1.7] text-white/80 mb-8 flex-grow">
                  Para profissionais da saúde que buscam valorização, crescimento e novas oportunidades na área.
                </p>
                <div className="flex items-center pt-4 border-t border-white/20 mt-auto">
                  <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-white">Mestrado</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* CTA button */}
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
            className="mt-16 flex w-full justify-center"
          >
            <motion.button
              variants={fadeInUp}
              className="bg-[#2d8e3e] hover:bg-[#257a34] text-white font-bold px-8 py-[14px] rounded-[4px] flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] uppercase text-[13px] tracking-wider"
            >
              Ver todos os programas
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* 6. Text Ticker */}
      <section className="w-full bg-white border-y border-gray-100 overflow-hidden py-10">
        <div className="w-full flex items-center relative group">
          <div className="animate-marquee flex items-center">
            {[...tickerItems, ...tickerItems, ...tickerItems, ...tickerItems].map((item, i) => (
              <div key={i} className="flex items-center">
                <div className="flex items-center gap-4 px-12 whitespace-nowrap opacity-40 hover:opacity-100 transition-opacity cursor-pointer">
                  <item.icon className="w-8 h-8 text-[#444]" strokeWidth={2} />
                  <span className="text-[#444] text-[15px] font-extrabold tracking-tight uppercase">{item.text}</span>
                </div>
                <div className="w-[2px] h-8 bg-gray-200 opacity-60"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Academies Expertise */}
      <section className="w-full bg-[#f8f9fc] section-padding px-6 md:px-10">
        <div className="max-w-[1000px] mx-auto flex flex-col items-start">
          <motion.div 
            className="flex flex-col items-start text-left"
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-[#f15a24] text-[12px] font-bold uppercase tracking-[0.15em] mb-3 flex items-center gap-3 after:content-[''] after:block after:w-8 after:h-[2px] after:bg-[#f15a24]">
              PASSO A PASSO
            </motion.div>
            <motion.h2 variants={fadeInUp} className="font-extrabold text-[36px] md:text-[42px] leading-[1.15] tracking-[-0.02em] text-[#1a337a] mb-6">
              Como <span className="text-[#f15a24]">funciona</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-[#333] text-[15px] leading-[1.8] max-w-[700px]">
              Um processo simples e estruturado para você estudar no exterior sem interromper sua carreira.
            </motion.p>
          </motion.div>

          <div className="w-full relative flex flex-col lg:flex-row mt-12 md:mt-10 justify-between items-start gap-12 lg:gap-0">
            {[
              { num: "01", name: "Inscrição", desc: "Inscrição e análise da documentação necessária para iniciar o processo.", icon: ClipboardList, bg: "bg-[#1a337a]", text: "text-[#1a337a]", border: "border-[#1a337a]", line: "" },
              { num: "02", name: "Aulas Presenciais", desc: "Aulas presenciais intensivas no exterior (opcional).", icon: BookOpen, bg: "bg-[#2d8e3e]", text: "text-[#2d8e3e]", border: "border-[#2d8e3e]", line: "bg-[#1a337a]" },
              { num: "03", name: "Atividades à Distância", desc: "Atividades acadêmicas com orientação à distância.", icon: Laptop, bg: "bg-[#f15a24]", text: "text-[#f15a24]", border: "border-[#f15a24]", line: "bg-[#2d8e3e]" },
              { num: "04", name: "Dissertação ou Tese", desc: "Desenvolvimento e defesa da dissertação ou tese.", icon: FileEdit, bg: "bg-[#1a337a]", text: "text-[#1a337a]", border: "border-[#1a337a]", line: "bg-[#f15a24]" },
              { num: "05", name: "Reconhecimento", desc: "Suporte completo para o processo de reconhecimento no Brasil.", icon: ShieldCheck, bg: "bg-[#2d8e3e]", text: "text-[#2d8e3e]", border: "border-[#2d8e3e]", line: "bg-[#1a337a]" }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center w-full lg:w-[20%] relative group">
                
                {/* Connecting Line (Desktop) */}
                {i !== 0 && (
                  <div className="hidden lg:block absolute top-[107px] left-[-50%] w-full z-0 px-[20px]">
                    <div className={`w-full h-[2px] ${item.line} relative`}>
                      <div className={`absolute right-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full ${item.line}`}></div>
                    </div>
                  </div>
                )}
                
                {/* Connecting Line (Mobile) */}
                {i !== 0 && (
                  <div className="block lg:hidden absolute top-[-30px] left-[50%] h-[30px] w-[2px] z-0 -translate-x-1/2">
                    <div className={`w-full h-full ${item.line} relative`}></div>
                  </div>
                )}

                {/* Icon Circle */}
                <div className={`w-[72px] h-[72px] rounded-full border-[2.5px] ${item.border} flex items-center justify-center bg-white mb-5 transition-transform duration-300 transform group-hover:-translate-y-2 group-hover:shadow-[0_8px_25px_rgba(0,0,0,0.08)] relative z-10`}>
                  <item.icon className={`w-7 h-7 ${item.text}`} strokeWidth={2} />
                </div>

                {/* Number Circle */}
                <div className={`w-[30px] h-[30px] rounded-full ${item.bg} text-white font-black flex items-center justify-center text-[13px] mb-5 shadow-sm relative z-10 ring-[3px] ring-[#f8f9fc] group-hover:scale-110 transition-transform`}>
                  {item.num}
                </div>

                {/* Text Content */}
                <h3 className={`font-extrabold ${item.text} text-[17px] mb-2 px-2 leading-tight tracking-tight`}>
                  {item.name}
                </h3>
                <p className="text-[#666] text-[14px] leading-[1.6] px-2 md:px-4 max-w-[300px] lg:max-w-none">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Validação no Brasil */}
      <section className="w-full section-padding px-6 md:px-10 relative overflow-hidden bg-white">
        {/* Subtle background gradients as seen in image */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-[#f15a24]/10 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-[#2d8e3e]/10 rounded-full blur-[100px]"></div>
        </div>

        <div className="max-w-[1000px] mx-auto relative z-10 flex flex-col items-start">
          <motion.div 
            className="flex flex-col items-start text-left mb-10"
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-[#f15a24] text-[12px] font-bold uppercase tracking-[0.15em] mb-4 flex items-center gap-3 before:content-[''] before:block before:w-10 before:h-[2px] before:bg-[#f15a24]">
              VALIDAÇÃO NO BRASIL
            </motion.div>
            
            <motion.h2 variants={fadeInUp} className="font-extrabold text-[40px] md:text-[54px] leading-[1.1] tracking-[-0.02em] text-[#1a337a] mb-6">
              Seu diploma pode ser<br className="hidden md:block" />
              reconhecido no Brasil com<br className="hidden md:block" />
              segurança
            </motion.h2>
            
            <motion.p variants={fadeInUp} className="text-[#666] text-[16px] md:text-[18px] leading-[1.7] max-w-[800px]">
              O processo segue normas brasileiras e acordos internacionais, permitindo que seu diploma seja submetido à revalidação por universidades no Brasil.
            </motion.p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 w-full mb-12"
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
          >
            {[
              "LDB — Lei nº 9.394/96, Art. 48",
              "Decreto nº 5.518/2005 — MERCOSUL",
              "Resolução CNE/CES nº 3/2016",
              "Plataforma Carolina Bori (MEC)"
            ].map((text, i) => (
              <motion.div key={i} variants={fadeInUp} className="flex items-center gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#2d8e3e]/10 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-[#2d8e3e]" strokeWidth={2.5} />
                </div>
                <span className="text-[#333] text-[16px] font-semibold">{text}</span>
              </motion.div>
            ))}
          </motion.div>

          <motion.button 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-[#2d8e3e] hover:bg-[#257a34] text-white font-bold px-8 py-[16px] rounded-[4px] flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] uppercase text-[13px] tracking-[0.05em] shadow-[0_8px_25px_rgba(45,142,62,0.25)]"
          >
            QUERO ENTENDER COMO VALIDAR MEU DIPLOMA <ArrowRight className="w-4 h-4 ml-1" strokeWidth={2.5} />
          </motion.button>
        </div>
      </section>

      {/* 10. Video */}
      <section className="w-full h-[500px] relative flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img src="/video_bg.png" alt="Campus overview" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <motion.button 
          className="relative z-10 w-[90px] h-[90px] bg-white rounded-full flex items-center justify-center shadow-[0_8px_30px_rgba(0,0,0,0.2)] hover:scale-105 transition-transform duration-300 group"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <Play className="h-10 w-10 text-primary ml-2 group-hover:text-primary-dark transition-colors" fill="currentColor" />
        </motion.button>
      </section>

      {/* 11. Testimonials */}
      <section className="w-full bg-[#fcfdff] section-padding px-6 md:px-10 border-y border-gray-100">
        <div className="max-w-[1000px] mx-auto flex flex-col items-start">
          <motion.div 
            className="flex flex-col items-start text-left mb-12"
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-[#f15a24] text-[12px] font-bold uppercase tracking-[0.15em] mb-4 flex items-center gap-3 before:content-[''] before:block before:w-10 before:h-[2px] before:bg-[#f15a24]">
              HISTÓRIAS REAIS
            </motion.div>
            
            <motion.h2 variants={fadeInUp} className="font-extrabold text-[40px] md:text-[54px] leading-[1.1] tracking-[-0.02em] text-[#1a337a] mb-6">
              Resultados reais de<br className="hidden md:block" />nossos alunos
            </motion.h2>
            
            <motion.p variants={fadeInUp} className="text-[#666] text-[16px] md:text-[18px] leading-[1.7] max-w-[700px]">
              Profissionais brasileiros utilizam a formação internacional para crescimento na carreira, progressão funcional e atuação acadêmica.
            </motion.p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full"
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
          >
            {/* Card 1 */}
            <motion.div 
              variants={fadeInUp}
              className="bg-white rounded-[4px] p-8 md:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.04)] relative overflow-hidden flex flex-col md:flex-row gap-6 md:gap-8 items-start hover:shadow-[0_15px_50px_rgba(0,0,0,0.08)] transition-all duration-300"
            >
              {/* Left Gradient Border */}
              <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-gradient-to-b from-[#2d8e3e] to-[#f15a24]"></div>
              
              {/* Image */}
              <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Aluna concluinte" className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover shrink-0 bg-gray-100" />
              
              {/* Content */}
              <div className="flex flex-col">
                <p className="text-[#444] text-[16px] md:text-[18px] leading-[1.6] italic mb-6">
                  "Após concluir o mestrado, consegui minha progressão funcional e aumento salarial na minha área."
                </p>
                <div className="flex flex-col">
                  <span className="font-bold text-[#1a337a] text-[15px]">— Aluna concluinte</span>
                  <span className="text-[#888] text-[13px] mt-1">Professora da rede pública</span>
                </div>
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div 
              variants={fadeInUp}
              className="bg-white rounded-[4px] p-8 md:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.04)] relative overflow-hidden flex flex-col md:flex-row gap-6 md:gap-8 items-start hover:shadow-[0_15px_50px_rgba(0,0,0,0.08)] transition-all duration-300"
            >
              {/* Left Gradient Border */}
              <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-gradient-to-b from-[#2d8e3e] to-[#f15a24]"></div>
              
              {/* Image */}
              <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Aluno concluinte" className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover shrink-0 bg-gray-100" />
              
              {/* Content */}
              <div className="flex flex-col">
                <p className="text-[#444] text-[16px] md:text-[18px] leading-[1.6] italic mb-6">
                  "Depois da formação, passei a atuar no ensino superior, algo que antes não era possível."
                </p>
                <div className="flex flex-col">
                  <span className="font-bold text-[#1a337a] text-[15px]">— Aluno concluinte</span>
                  <span className="text-[#888] text-[13px] mt-1">Profissional da área jurídica</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 12. Final CTA */}
      <section className="w-full section-padding px-6 md:px-10 relative overflow-hidden bg-gradient-to-b from-[#0a1e4a] to-[#0d2a5c]">
        {/* Subtle background glow */}
        <div className="absolute inset-0 opacity-40 pointer-events-none">
          <div className="absolute top-[30%] left-[20%] h-80 w-80 rounded-full bg-[#1a4d9f]/30 blur-[120px]" />
          <div className="absolute bottom-[20%] right-[20%] h-72 w-72 rounded-full bg-[#144fb4]/20 blur-[120px]" />
        </div>

        <div className="max-w-[800px] mx-auto flex flex-col items-center text-center relative z-10">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
            className="flex flex-col items-center"
          >
            {/* Orange line */}
            <motion.div variants={fadeInUp} className="w-12 h-[3px] bg-[#f15a24] mb-8 rounded-full" />
            
            <motion.h2 variants={fadeInUp} className="font-extrabold text-[40px] md:text-[54px] leading-[1.1] tracking-[-0.02em] text-white mb-6">
              Dê o próximo passo na sua carreira com uma formação internacional
            </motion.h2>
            
            <motion.p variants={fadeInUp} className="text-white/80 text-[16px] md:text-[18px] leading-[1.7] max-w-[650px] mb-12">
              Fale com um especialista e entenda como iniciar sua pós-graduação internacional com segurança.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <button className="bg-[#2d8e3e] hover:bg-[#257a34] text-white font-bold px-8 py-[16px] rounded-[4px] flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] uppercase text-[13px] tracking-wider w-full sm:w-auto shadow-[0_8px_25px_rgba(45,142,62,0.3)]">
                <MessageCircle className="w-5 h-5" strokeWidth={2.5} /> FALAR COM ESPECIALISTA
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 13. Footer */}
      <footer className="w-full bg-white pt-20 pb-10 px-6 md:px-10 border-t border-gray-100">
        <div className="max-w-[1200px] mx-auto flex flex-col">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            {/* Column 1 */}
            <div className="col-span-1 md:col-span-1 flex flex-col">
              <div className="flex items-center gap-2 mb-2">
                <img src="/logo-navbar.png" alt="Instituto Educação em Rede Logo" className="h-[60px] md:h-[75px] w-auto object-contain object-left" />
              </div>
              <p className="text-[#666] text-[14px] leading-[1.6] mb-8 font-normal pr-4">
                Transformando carreiras através da educação internacional com excelência e segurança.
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#1a337a] flex items-center justify-center text-white hover:bg-[#2d8e3e] transition-colors cursor-pointer shadow-md">
                  <Facebook className="w-4 h-4" />
                </div>
                <div className="w-10 h-10 rounded-full bg-[#1a337a] flex items-center justify-center text-white hover:bg-[#2d8e3e] transition-colors cursor-pointer shadow-md">
                  <Instagram className="w-4 h-4" />
                </div>
                <div className="w-10 h-10 rounded-full bg-[#1a337a] flex items-center justify-center text-white hover:bg-[#2d8e3e] transition-colors cursor-pointer shadow-md">
                  <Linkedin className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col">
              <h4 className="text-[#1a337a] font-bold text-[14px] uppercase tracking-[0.1em] mb-6">Navegação</h4>
              <ul className="flex flex-col gap-4">
                {["Início", "Nossos Programas", "Como Funciona", "Histórias Reais", "Sobre a UNADES"].map((link, i) => (
                  <li key={i}>
                    <a href="#" className="text-[#666] font-medium hover:text-[#2d8e3e] hover:translate-x-1 transition-all text-[14px] flex items-center gap-2 group">
                      <ChevronDown className="w-3 h-3 -rotate-90 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all text-[#f15a24]" strokeWidth={3} />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3 */}
            <div className="flex flex-col">
              <h4 className="text-[#1a337a] font-bold text-[14px] uppercase tracking-[0.1em] mb-6">Legal</h4>
              <ul className="flex flex-col gap-4">
                {["Termos de Uso", "Política de Privacidade", "Regulamentos", "Dúvidas Frequentes", "Contato"].map((link, i) => (
                  <li key={i}>
                    <a href="#" className="text-[#666] font-medium hover:text-[#2d8e3e] hover:translate-x-1 transition-all text-[14px] flex items-center gap-2 group">
                      <ChevronDown className="w-3 h-3 -rotate-90 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all text-[#f15a24]" strokeWidth={3} />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4 */}
            <div className="flex flex-col">
              <h4 className="text-[#1a337a] font-bold text-[14px] uppercase tracking-[0.1em] mb-6">Fale Conosco</h4>
              <div className="flex flex-col gap-4 text-[14px] text-[#666] font-medium">
                <p>Av. Paulista, 1000<br />São Paulo, SP</p>
                <p className="flex items-center gap-3 mt-2 group"><Phone className="w-[18px] h-[18px] text-[#f15a24]" strokeWidth={2.5} /> <span className="group-hover:text-[#2d8e3e] transition-colors cursor-pointer">+55 (11) 99999-9999</span></p>
                <p className="flex items-center gap-3 group"><Mail className="w-[18px] h-[18px] text-[#f15a24]" strokeWidth={2.5} /> <span className="group-hover:text-[#2d8e3e] transition-colors cursor-pointer">contato@unades.edu.br</span></p>
              </div>
            </div>
          </div>

          <div className="w-full pt-8 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[#888] font-medium text-[13px]">
              &copy; {new Date().getFullYear()} Instituto Educação em Rede. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-6">
              <span className="text-[#888] font-medium text-[13px]">
                Feito com <Heart className="w-3.5 h-3.5 inline text-[#f15a24] mx-1" fill="#f15a24" /> para o seu futuro.
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            transition={{ duration: 0.3 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-[99] bg-[#f15a24] hover:bg-[#2d8e3e] text-white p-3.5 rounded-full shadow-[0_8px_20px_rgba(241,90,36,0.4)] hover:shadow-[0_8px_20px_rgba(45,142,62,0.4)] transition-all group"
            aria-label="Voltar ao topo"
          >
            <ArrowUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform" strokeWidth={2.5} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
