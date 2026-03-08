import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  MessageCircle, 
  MapPin, 
  Clock, 
  Star, 
  ChevronDown, 
  CheckCircle, 
  ArrowRight, 
  Menu, 
  X, 
  ShieldCheck, 
  HeartHandshake, 
  Sparkles, 
  Stethoscope, 
  Award,
  Calendar
} from 'lucide-react';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-surface selection:bg-primary-100 selection:text-primary-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <Sparkles className="w-8 h-8 text-primary-600" />
              <span className="font-serif text-2xl font-bold text-slate-900 tracking-tight">Özel Uludağ Diş</span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">Hizmetlerimiz</a>
              <a href="#team" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">Hekimlerimiz</a>
              <a href="#reviews" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">Yorumlar</a>
              <a href="#contact" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">İletişim</a>
              <a href="#book" className="inline-flex items-center justify-center px-6 py-2.5 border border-transparent text-sm font-medium rounded-full text-white bg-primary-600 hover:bg-primary-700 shadow-sm hover:shadow transition-all">
                Randevu Al
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-slate-600 hover:text-slate-900 p-2"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-1">
                <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-lg">Hizmetlerimiz</a>
                <a href="#team" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-lg">Hekimlerimiz</a>
                <a href="#reviews" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-lg">Yorumlar</a>
                <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-lg">İletişim</a>
                <a href="#book" onClick={() => setIsMobileMenuOpen(false)} className="block mt-4 w-full text-center px-6 py-3 border border-transparent text-base font-medium rounded-full text-white bg-primary-600 hover:bg-primary-700">
                  Randevu Al
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=2070&auto=format&fit=crop" 
            alt="Modern dental clinic" 
            className="w-full h-full object-cover object-right"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-2xl"
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-sm font-medium mb-6">
              <Star className="w-4 h-4 fill-primary-500 text-primary-500" />
              <span>Google'da 4.6 Puan ve 160+ Mutlu Hasta</span>
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1] mb-6">
              Korkusuz, Ağrısız ve <span className="text-primary-600 italic font-light">Güvenilir Diş Tedavisi.</span>
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-lg text-slate-600 mb-10 max-w-xl leading-relaxed">
              Bursa Demirtaş'ta, uzman hekim kadromuzla sağlığınızı ön planda tutuyoruz. İmplant, zirkonyum ve çocuk diş hekimliğinde ağrısız ve konforlu bir deneyim sizi bekliyor.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
              <a href="#book" className="inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-full text-white bg-primary-600 hover:bg-primary-700 shadow-lg hover:shadow-xl transition-all group">
                Ücretsiz Randevu Alın
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="tel:+902242624444" className="inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-full text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all">
                <Phone className="mr-2 w-5 h-5 text-slate-400" />
                Hemen Arayın
              </a>
            </motion.div>
            
            <motion.div variants={fadeIn} className="mt-10 flex flex-wrap items-center gap-6 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary-500" />
                <span>Ağrısız Tedavi Garantisi</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary-500" />
                <span>Uzman Hekim Kadrosu</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Empathy / Problem Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid lg:grid-cols-2 gap-16 items-center"
          >
            <div>
              <motion.h2 variants={fadeIn} className="text-4xl font-bold text-slate-900 mb-6">
                Diş Hekimi Korkunuzu Yenmeye Hazır Mısınız?
              </motion.h2>
              <motion.p variants={fadeIn} className="text-lg text-slate-600 mb-8 leading-relaxed">
                Hastalarımızın birçoğu bize gelmeden önce iğneden, ağrıdan veya kanal tedavisinden korkuyordu. Özel Uludağ Diş olarak, en zorlu işlemleri bile ağrısız ve konforlu hale getiriyoruz.
              </motion.p>
              
              <div className="space-y-6">
                {[
                  { icon: ShieldCheck, title: "Maddi Kaygı Değil, Sağlık Odaklı", desc: "Gereksiz tedavilerden kaçınır, sadece ihtiyacınız olan en doğru tedaviyi uygularız." },
                  { icon: HeartHandshake, title: "Ağrısız İşlem Garantisi", desc: "İmplanttan kanal tedavisine kadar tüm işlemlerimizde hiçbir ağrı hissetmezsiniz." },
                  { icon: Stethoscope, title: "Çocuklar İçin Özel Yaklaşım", desc: "Sabırlı ve sevecen yaklaşımımızla çocuklarınızın diş hekimi korkusunu yenmesini sağlıyoruz." }
                ].map((item, i) => (
                  <motion.div key={i} variants={fadeIn} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center">
                      <item.icon className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 mb-1">{item.title}</h3>
                      <p className="text-slate-600">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <motion.div variants={fadeIn} className="relative">
              <div className="absolute inset-0 bg-primary-600 rounded-[2rem] transform translate-x-4 translate-y-4 opacity-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=2070&auto=format&fit=crop" 
                alt="Patient smiling with dentist" 
                className="relative rounded-[2rem] shadow-2xl object-cover aspect-[4/5]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl max-w-xs">
                <div className="flex gap-1 mb-2">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="text-sm text-slate-700 italic">"Kanal tedavisinden herkes korkutur ama bu kadar rahat olabileceğini hiç düşünmezdim. İşlem sırasında hiçbir ağrı yaşamadım."</p>
                <p className="text-xs font-bold text-slate-900 mt-2">— Ayşegül Bayrak</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Tüm Tedavileriniz Tek Çatı Altında</h2>
            <p className="text-lg text-slate-600">İmplanttan estetik diş hekimliğine kadar, uzman hekimlerimizle sağlığınız ve gülüşünüz güvende.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "İmplant Tedavisi", desc: "Eksik dişleriniz için kendi dişinizden farksız, ağrısız ve kalıcı implant çözümleri.", img: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=800&auto=format&fit=crop" },
              { title: "Zirkonyum Kaplama", desc: "Doğal görünümlü, estetik ve dayanıklı zirkonyum kaplamalarla rahatça gülümseyin.", img: "https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?q=80&w=800&auto=format&fit=crop" },
              { title: "Kanal Tedavisi", desc: "Tek seansta, hiçbir ağrı hissetmeden tamamlanan konforlu kanal tedavisi uygulamaları.", img: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop" },
              { title: "Çocuk Diş Hekimliği", desc: "Çocukların dişçi korkusunu yenen, sabırlı ve sevecen yaklaşımla pedodonti hizmetleri.", img: "https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=800&auto=format&fit=crop" },
              { title: "Estetik Dolgu", desc: "Çürük ve kırık dişleriniz için doğal diş renginizle birebir uyumlu, kısa süren estetik dolgular.", img: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop" },
              { title: "Cerrahi Çekimler", desc: "En zorlu 20'lik yaş dişleri ve gömülü dişlerin dakikalar içinde sorunsuz çekimi.", img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop" }
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group rounded-2xl border border-slate-100 bg-white overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className="h-48 overflow-hidden">
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                  <p className="text-slate-600 mb-6">{service.desc}</p>
                  <a href="#book" className="inline-flex items-center text-primary-600 font-medium hover:text-primary-700">
                    Learn more <ArrowRight className="ml-1 w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctor / Team Section */}
      <section id="team" className="py-24 bg-slate-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1000&auto=format&fit=crop" 
                  alt="Uzman Hekim Kadromuz" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-primary-600 p-8 rounded-2xl max-w-xs hidden md:block">
                <Award className="w-10 h-10 text-white mb-4" />
                <p className="text-lg font-serif font-medium">"Amacımız, hastalarımızın diş hekimi koltuğuna korkuyla değil, güvenle oturmasını sağlamaktır."</p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-2">Uzman Hekim Kadromuz</h2>
              <p className="text-primary-400 text-xl font-serif italic mb-8">Dt. Ramazan Koçak, Dt. Merve Çakrak, Dt. Serdar</p>
              
              <div className="space-y-6 text-slate-300 text-lg leading-relaxed mb-10">
                <p>
                  Özel Uludağ Diş kliniği olarak, her biri kendi alanında uzman ve tecrübeli hekimlerimizle hizmet veriyoruz. İmplant cerrahisinden estetik diş hekimliğine, pedodontiden (çocuk diş hekimliği) kanal tedavisine kadar geniş bir yelpazede çözümler sunuyoruz.
                </p>
                <p>
                  Hastalarımızın yorumlarında da sıkça belirttiği gibi; tedavi öncesinden sonrasına kadar tüm süreci özenli, titiz ve şeffaf bir şekilde yönetiyoruz. Maddi kaygı gözetmeden, insan sağlığını her zaman ön planda tutuyoruz.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6 mb-10">
                <div>
                  <div className="text-3xl font-bold text-white mb-1">160+</div>
                  <div className="text-sm text-slate-400 uppercase tracking-wider">5 Yıldızlı Yorum</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white mb-1">%100</div>
                  <div className="text-sm text-slate-400 uppercase tracking-wider">Hasta Memnuniyeti</div>
                </div>
              </div>
              
              <a href="#book" className="inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-full text-slate-900 bg-white hover:bg-slate-100 transition-all">
                Randevu Alın
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Social Proof / Reviews */}
      <section id="reviews" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="flex justify-center gap-1 mb-4">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />)}
            </div>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Hastalarımız Ne Diyor?</h2>
            <p className="text-lg text-slate-600">Google'da 4.6 puan ve 160'tan fazla gerçek hasta yorumu ile güven veriyoruz.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Maide Karakuş", text: "Uzun süre tereddüt ettikten sonra implant yaptırmaya karar verdim ve keşke daha önce yaptırsaymışım dedim. İşlem sırasında hiçbir ağrı hissetmedim. Doktorum her adımı detaylıca anlattı." },
              { name: "Enes Sibirlioğlu", text: "Merve Çakrak Hanım’a minnettarız. Çocuğum diş ağrısından çok şikayetçiydi ve diş hekimi korkusu vardı. Sabırlı ve sevecen yaklaşımı sayesinde hem korkusunu atlattı hem de tedavi sorunsuz tamamlandı." },
              { name: "Oğuzcan Oktay", text: "Diş hekimi Ramazan Koçak Bey’e dört dişime zirkonyum kaplama yaptırdım. Klinik çok temiz ve düzenli. Görünüş olarak dişlerim çok güzel oldu. Artık çok rahat gülebiliyorum." }
            ].map((review, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100"
              >
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map(star => <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="text-slate-700 mb-6 italic">"{review.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold">
                    {review.name.charAt(0)}
                  </div>
                  <div className="font-medium text-slate-900">{review.name}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Sıkça Sorulan Sorular</h2>
            <p className="text-lg text-slate-600">İlk ziyaretinizden önce bilmeniz gerekenler.</p>
          </div>

          <div className="space-y-4">
            {[
              { q: "İmplant veya kanal tedavisi sırasında ağrı hisseder miyim?", a: "Kesinlikle hayır. Hastalarımızın yorumlarında da görebileceğiniz gibi, gelişmiş anestezi tekniklerimiz sayesinde işlemlerimiz tamamen ağrısız ve konforlu geçmektedir." },
              { q: "Çocuğumun diş hekimi korkusu var, nasıl yardımcı olabilirsiniz?", a: "Çocuk diş hekimliğinde uzman hekimlerimiz, çocuklara özel sabırlı ve sevecen bir yaklaşım sergiler. Onların güvenini kazanarak korkularını yenmelerini sağlıyoruz." },
              { q: "Sadece muayene olmak istiyorum, ücretli mi?", a: "İlk muayene ve röntgen çekimi sonrasında size detaylı bir tedavi planı sunuyoruz. Maddi kaygı gözetmeden, sadece sağlığınız için gerekli olan tedavileri öneriyoruz." },
              { q: "Zirkonyum kaplama ne kadar sürer ve doğal durur mu?", a: "Zirkonyum kaplamalarımız kendi dişinizden ayırt edilemeyecek kadar doğal görünür. Tedavi süreci genellikle birkaç seans içinde, hızlı ve konforlu bir şekilde tamamlanır." }
            ].map((faq, i) => (
              <FAQItem key={i} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Strong CTA Section */}
      <section id="book" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary-900"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=2070&auto=format&fit=crop')] opacity-10 mix-blend-overlay object-cover"></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Daha İyi Bir Diş Tedavisi Deneyimine Hazır Mısınız?</h2>
          <p className="text-xl text-primary-100 mb-10 max-w-2xl mx-auto">
            Sağlıklı ve özgüvenli bir gülüş için ilk adımı atın. Ücretsiz ön muayene ve danışmanlık için hemen randevu oluşturun.
          </p>
          
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl max-w-2xl mx-auto text-left">
            <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Randevu Talebi Oluşturun</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Adınız</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all" placeholder="Ahmet" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Soyadınız</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all" placeholder="Yılmaz" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Telefon Numaranız</label>
                <input type="tel" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all" placeholder="05XX XXX XX XX" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Size Nasıl Yardımcı Olabiliriz?</label>
                <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-white">
                  <option>Genel Muayene & Kontrol</option>
                  <option>İmplant Tedavisi</option>
                  <option>Zirkonyum & Estetik Diş</option>
                  <option>Kanal Tedavisi & Dolgu</option>
                  <option>Çocuk Diş Hekimliği</option>
                  <option>Acil / Ağrı</option>
                </select>
              </div>
              <button type="button" className="w-full py-4 px-6 mt-4 text-white bg-primary-600 hover:bg-primary-700 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all flex justify-center items-center gap-2">
                <Calendar className="w-5 h-5" />
                Randevu Talep Et
              </button>
              <p className="text-xs text-center text-slate-500 mt-4">
                Ekibimiz, randevu saatinizi kesinleştirmek için mesai saatleri içinde sizi arayacaktır.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Location & Contact */}
      <section id="contact" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-8">Kliniğimizi Ziyaret Edin</h2>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">Adres</h3>
                    <p className="text-slate-600">Barbaros Mah. Demirtaş Cumhuriyet Cad.<br/>No:1/1A - 1, D:1B, 16300 Osmangazi/Bursa</p>
                    <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-primary-600 font-medium text-sm mt-2 inline-block hover:underline">Yol Tarifi Al</a>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">Çalışma Saatleri</h3>
                    <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-slate-600">
                      <span>Pzt - Cuma:</span>
                      <span>09:00 - 19:00</span>
                      <span>Cumartesi:</span>
                      <span>09:00 - 15:00</span>
                      <span>Pazar:</span>
                      <span>Kapalı</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">İletişim</h3>
                    <p className="text-slate-600 mb-1">Telefon: (0224) 262 44 44</p>
                    <p className="text-slate-600">E-posta: info@uludagdis.com</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="h-[400px] lg:h-auto rounded-2xl overflow-hidden shadow-lg border border-slate-200 bg-slate-200 relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3046.216260275525!2d29.0837!3d40.2365!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDE0JzExLjQiTiAyOcKwMDUnMDEuMyJF!5e0!3m2!1str!2str!4v1620000000000!5m2!1str!2str" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
                title="Özel Uludağ Diş Harita"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-6 h-6 text-primary-500" />
                <span className="font-serif text-xl font-bold text-white tracking-tight">Özel Uludağ Diş</span>
              </div>
              <p className="text-sm">Bursa Demirtaş'ta güvenilir, ağrısız ve estetik diş hekimliği hizmetleri.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Hizmetlerimiz</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">İmplant Tedavisi</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Zirkonyum Kaplama</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Kanal Tedavisi</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Çocuk Diş Hekimliği</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Kurumsal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#team" className="hover:text-white transition-colors">Hekimlerimiz</a></li>
                <li><a href="#reviews" className="hover:text-white transition-colors">Hasta Yorumları</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">İletişim</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Yasal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Gizlilik Politikası</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Kullanım Koşulları</a></li>
                <li><a href="#" className="hover:text-white transition-colors">KVKK Aydınlatma Metni</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 text-sm text-center md:text-left flex flex-col md:flex-row justify-between items-center">
            <p>&copy; {new Date().getFullYear()} Özel Uludağ Diş Polikliniği. Tüm hakları saklıdır.</p>
            <p className="mt-2 md:mt-0">Bursa / Demirtaş</p>
          </div>
        </div>
      </footer>

      {/* Floating Actions */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
        <a 
          href="https://wa.me/902242624444" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all"
          aria-label="WhatsApp'tan Ulaşın"
        >
          <MessageCircle className="w-6 h-6" />
        </a>
        <a 
          href="tel:+902242624444" 
          className="w-14 h-14 bg-primary-600 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all md:hidden"
          aria-label="Bizi Arayın"
        >
          <Phone className="w-6 h-6" />
        </a>
      </div>
    </div>
  );
}

function FAQItem({ question, answer }: { question: string, answer: string, key?: React.Key }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none"
      >
        <span className="font-bold text-slate-900 pr-4">{question}</span>
        <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-6 pb-4 text-slate-600 border-t border-slate-100 pt-4">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
