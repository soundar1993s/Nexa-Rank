import { useState } from 'react'
import { AITextureBackground } from './AITextureBackground'
import { CheckCircle2, ChevronRight, BarChart3, Globe, Search, MessageSquare } from 'lucide-react'

function App() {
  const [activeTab, setActiveTab] = useState('seo')

  const services = {
    seo: {
      title: "Search Engine Optimization",
      desc: "Keyword domination, technical audits, content clusters, backlinks that compound month over month.",
      icon: <Search className="w-6 h-6" />,
      features: ["Technical SEO Audits", "High-Authority Backlinks", "Content Clustering", "Local SEO Domination"]
    },
    ppc: {
      title: "PPC & Google Ads",
      desc: "Data-driven paid campaigns across Google, Meta & YouTube. Cut wasted spend, maximize ROI.",
      icon: <BarChart3 className="w-6 h-6" />,
      features: ["Google Search & Display", "Meta Ads Management", "Retargeting Funnels", "Conversion Tracking"]
    },
    web: {
      title: "Web Design & Dev",
      desc: "Conversion-optimized, blazing-fast websites designed to turn visitors into customers.",
      icon: <Globe className="w-6 h-6" />,
      features: ["Conversion Rate Optimization", "Next.js / React Apps", "Lightning Fast Load Times", "Mobile-First Design"]
    },
    social: {
      title: "Social Media",
      desc: "Brand storytelling and community growth across Instagram, LinkedIn & Facebook.",
      icon: <MessageSquare className="w-6 h-6" />,
      features: ["Organic Growth Strategy", "Engaging Video Content", "Community Management", "Influencer Partnerships"]
    }
  }

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden font-sans bg-transparent text-white selection:bg-primary/30">
      <AITextureBackground />
      
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 glass-card rounded-none border-t-0 border-l-0 border-r-0 border-b border-white/10">
        <div className="text-2xl font-bold tracking-tighter flex items-center gap-1">
          <span className="text-white">Nexa</span>
          <span className="text-primary">Rank</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-300">
          <a href="#services" className="hover:text-primary transition-colors">Services</a>
          <a href="#results" className="hover:text-primary transition-colors">Results</a>
          <a href="#pricing" className="hover:text-primary transition-colors">Pricing</a>
          <a href="#faq" className="hover:text-primary transition-colors">FAQ</a>
        </div>
        <button className="px-6 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-full text-sm font-semibold transition-all shadow-[0_0_15px_-3px_#0ea5e9]">
          Free Audit &rarr;
        </button>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 pt-20 text-center">
        <div className="inline-block px-4 py-1.5 mb-8 text-xs font-bold text-[#0ea5e9] uppercase tracking-wider border border-[#0ea5e9]/30 rounded-full bg-[#0ea5e9]/10 backdrop-blur-sm">
          India's ROI-First Digital Agency
        </div>
        
        <h1 className="max-w-5xl mb-6 text-5xl md:text-7xl font-extrabold tracking-tight text-white drop-shadow-2xl leading-tight">
          We Don't Just Run Ads.<br />
          <span className="text-gradient">We Scale Businesses.</span>
        </h1>
        
        <p className="max-w-2xl mb-12 text-lg text-gray-400 md:text-xl font-light">
          SEO, PPC, Web Design — engineered for measurable revenue growth. <br className="hidden md:block"/>
          No fluff. No vanity metrics. Just results your CFO will love.
        </p>

        <button className="px-8 py-4 text-lg font-bold text-white bg-primary hover:bg-primary/90 rounded-full shadow-[0_0_30px_-5px_#0ea5e9] hover:shadow-[0_0_40px_0px_#0ea5e9] transition-all transform hover:-translate-y-1 flex items-center gap-2">
          Get Free Audit <ChevronRight className="w-5 h-5" />
        </button>

        {/* Hero Stats */}
        <div className="mt-20 glass-card px-8 py-8 w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10 text-left">
          <div className="md:px-8">
            <div className="text-4xl font-bold text-white mb-2">Rs.14Cr+</div>
            <div className="text-sm text-gray-400">Revenue generated for clients</div>
          </div>
          <div className="md:px-8 pt-6 md:pt-0">
            <div className="text-4xl font-bold text-primary mb-2">380%</div>
            <div className="text-sm text-gray-400">Avg. ROI across PPC campaigns</div>
          </div>
          <div className="md:px-8 pt-6 md:pt-0">
            <div className="text-4xl font-bold text-secondary mb-2">120+</div>
            <div className="text-sm text-gray-400">Brands scaled across India & USA</div>
          </div>
        </div>
      </main>

      {/* Services Section */}
      <section id="services" className="relative z-10 py-24 px-4 bg-background/30 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">— WHAT WE DO</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white">Full-Stack Digital Growth <br /> Under One Roof</h3>
            <p className="mt-4 text-gray-400">Every service we offer is connected — SEO feeds your PPC, your website converts your traffic.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {Object.entries(services).map(([key, service]) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
                  activeTab === key 
                    ? 'bg-white/10 text-primary border border-primary/50 shadow-[0_0_15px_-3px_rgba(14,165,233,0.3)]' 
                    : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                {service.title}
              </button>
            ))}
          </div>

          <div className="glass-card p-8 md:p-12 flex flex-col md:flex-row gap-12 items-center min-h-[300px]">
            <div className="flex-1">
              <div className="w-16 h-16 rounded-2xl bg-primary/20 text-primary flex items-center justify-center mb-6 shadow-[0_0_30px_0px_rgba(14,165,233,0.2)]">
                {services[activeTab as keyof typeof services].icon}
              </div>
              <h4 className="text-3xl font-bold text-white mb-4">{services[activeTab as keyof typeof services].title}</h4>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                {services[activeTab as keyof typeof services].desc}
              </p>
              <button className="text-primary font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                Explore Strategy <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 bg-white/5 p-8 rounded-2xl border border-white/10 w-full">
              <h5 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-6">Key Capabilities</h5>
              <ul className="space-y-4">
                {services[activeTab as keyof typeof services].features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-secondary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 px-4 relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">— HOW WE WORK</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-16">From Zero to Revenue Machine in 4 Steps</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { num: "01", title: "Deep Audit", desc: "We dissect your digital presence, competitors & market gaps with pure data." },
              { num: "02", title: "Strategy Blueprint", desc: "Custom growth roadmap built around your revenue targets — not vanity metrics." },
              { num: "03", title: "Execute & Launch", desc: "SEO, ad campaigns, web builds — all running within your first 30 days." },
              { num: "04", title: "Scale & Report", desc: "Weekly reports, monthly calls. Double down on wins, pivot fast on losses." }
            ].map((step, i) => (
              <div key={i} className="relative">
                <div className="w-16 h-16 rounded-full glass-card flex items-center justify-center text-primary font-bold text-xl mb-6 shadow-[0_0_20px_-5px_rgba(14,165,233,0.3)]">
                  {step.num}
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{step.title}</h4>
                <p className="text-gray-400 text-sm">{step.desc}</p>
                {i !== 3 && <div className="hidden md:block absolute top-8 left-20 right-0 h-[1px] bg-gradient-to-r from-primary/50 to-transparent"></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proof of Work */}
      <section id="results" className="py-24 px-4 relative z-10 border-t border-white/10 bg-background/30 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">— PROOF OF WORK</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-4">Numbers That <span className="italic text-primary">Actually</span> Matter</h3>
          <p className="text-gray-400 mb-12">We let results do the talking. Real businesses, real revenue.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-card p-8 hover:border-primary/30 transition-colors">
              <div className="text-5xl font-bold text-white mb-2">6.2x</div>
              <div className="text-primary font-medium mb-6">ROAS in 90 days</div>
              <div className="text-sm font-bold text-white mb-6">Chennai fashion brand: Rs.2L to Rs.12.4L/mo</div>
              <div className="flex justify-between text-sm border-t border-white/10 pt-4 mt-auto">
                <div><span className="text-secondary font-bold">+312%</span><br/><span className="text-gray-400">Organic Traffic</span></div>
                <div><span className="text-secondary font-bold">Rs.48</span><br/><span className="text-gray-400">CPA</span></div>
              </div>
            </div>
            <div className="glass-card p-8 bg-gradient-to-br from-darkcard to-primary/5 border-primary/30 shadow-[0_0_30px_-10px_rgba(14,165,233,0.3)]">
              <div className="text-5xl font-bold text-primary mb-2">+470%</div>
              <div className="text-primary font-medium mb-6">Qualified leads</div>
              <div className="text-sm font-bold text-white mb-6">SaaS startup: 18 to 103 monthly demos</div>
              <div className="flex justify-between text-sm border-t border-white/10 pt-4 mt-auto">
                <div><span className="text-secondary font-bold">Page 1</span><br/><span className="text-gray-400">34 keywords</span></div>
                <div><span className="text-secondary font-bold">Rs.210</span><br/><span className="text-gray-400">Cost per lead</span></div>
              </div>
            </div>
            <div className="glass-card p-8 hover:border-primary/30 transition-colors">
              <div className="text-5xl font-bold text-white mb-2">280%</div>
              <div className="text-primary font-medium mb-6">Appointment bookings</div>
              <div className="text-sm font-bold text-white mb-6">Dental chain dominates Tamil Nadu local search</div>
              <div className="flex justify-between text-sm border-t border-white/10 pt-4 mt-auto">
                <div><span className="text-secondary font-bold">#1</span><br/><span className="text-gray-400">Maps ranking</span></div>
                <div><span className="text-secondary font-bold">2.1x</span><br/><span className="text-gray-400">Revenue YoY</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-4 relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">— INVESTMENT</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white">Clear Pricing. <span className="italic">No Hidden</span> Surprises.</h3>
            <p className="mt-4 text-gray-400">Month-to-month contracts. Cancel anytime. We earn your business every single month.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {/* Starter */}
            <div className="glass-card p-8 rounded-3xl">
              <div className="text-gray-400 text-sm font-bold mb-4 uppercase tracking-wider">Starter</div>
              <div className="text-4xl font-bold text-white mb-2">Rs.18,000<span className="text-lg text-gray-400 font-normal">/mo</span></div>
              <div className="text-sm text-gray-400 mb-8">For small businesses</div>
              <ul className="space-y-4 mb-8">
                {['SEO Audit + On-Page', 'Google Ads (up to 50k)', 'Monthly Reports', 'Social Media (2 platforms)'].map((f,i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-300"><CheckCircle2 className="w-4 h-4 text-primary" /> {f}</li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors font-semibold">Get Started</button>
            </div>

            {/* Growth (Popular) */}
            <div className="glass-card p-8 rounded-3xl border-primary/50 relative transform md:-translate-y-4 shadow-[0_0_40px_-10px_rgba(14,165,233,0.5)] bg-gradient-to-b from-darkcard to-primary/10">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">Most Popular</div>
              <div className="text-primary text-sm font-bold mb-4 uppercase tracking-wider">Growth</div>
              <div className="text-4xl font-bold text-white mb-2">Rs.42,000<span className="text-lg text-gray-400 font-normal">/mo</span></div>
              <div className="text-sm text-gray-400 mb-8">For scaling businesses</div>
              <ul className="space-y-4 mb-8">
                {['Full SEO Strategy + Content', 'Google + Meta Ads', 'Weekly Strategy Calls', 'Dedicated Account Manager', '2 Custom Landing Pages/mo'].map((f,i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-300"><CheckCircle2 className="w-4 h-4 text-primary" /> {f}</li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-full bg-primary hover:bg-primary/90 text-white transition-colors font-semibold shadow-[0_0_20px_-5px_#0ea5e9]">Get Started</button>
            </div>

            {/* Enterprise */}
            <div className="glass-card p-8 rounded-3xl">
              <div className="text-gray-400 text-sm font-bold mb-4 uppercase tracking-wider">Enterprise</div>
              <div className="text-4xl font-bold text-white mb-2">Custom</div>
              <div className="text-sm text-gray-400 mb-8">Tailored to your goals</div>
              <ul className="space-y-4 mb-8">
                {['Full-funnel marketing strategy', 'Dedicated team of 5+', 'Custom web development', 'Advanced CRO + A/B testing', 'White-label reporting'].map((f,i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-300"><CheckCircle2 className="w-4 h-4 text-primary" /> {f}</li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors font-semibold">Get Started</button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA & Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-background/50 backdrop-blur-2xl pt-24 pb-12 px-4">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <h2 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">READY TO GROW?</h2>
          <h3 className="text-4xl md:text-6xl font-bold text-white mb-6">Your Competitors Are Already Running.<br/><span className="text-gradient">Start Today.</span></h3>
          <p className="text-gray-400 mb-10 text-lg">Get a free, no-obligation audit. We'll show you exactly what's leaking revenue.</p>
          <button className="px-10 py-5 text-lg font-bold text-white bg-primary hover:bg-primary/90 rounded-full shadow-[0_0_30px_-5px_#0ea5e9] hover:shadow-[0_0_40px_0px_#0ea5e9] transition-all transform hover:-translate-y-1 inline-flex items-center gap-2">
            Get Your Free Audit Now <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 pt-12 border-t border-white/10">
          <div className="col-span-1 md:col-span-2">
            <div className="text-2xl font-bold tracking-tighter flex items-center gap-1 mb-4">
              <span className="text-white">Nexa</span><span className="text-primary">Rank</span>
            </div>
            <p className="text-gray-400 text-sm max-w-sm">ROI-first digital marketing agency. SEO, PPC, Web Design engineered for absolute growth.</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Services</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-primary transition-colors">SEO Optimization</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">PPC / Google Ads</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Web Design</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Social Media</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>hello@nexarank.in</li>
              <li>+91 98765 43210</li>
              <li>Chennai, Tamil Nadu</li>
            </ul>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-white/10 text-center text-sm text-gray-500">
          © 2025 NexaRank. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

export default App
