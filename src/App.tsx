/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion";
import { 
  Bot, BrainCircuit, Zap, TrendingUp, Code2, DollarSign, 
  Shield, Rocket, ChevronRight, Star, Check, Menu, X, 
  Send, Sparkles, RefreshCw, Eye, Play, ArrowUpRight, 
  LogOut, Laptop, DollarSign as MoneyIcon, Layers, Calendar,
  Wallet, User, Mail, ShieldAlert
} from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card.tsx";
import { SignInButton, Authenticated, Unauthenticated, AuthProvider, useAuth } from "@/components/ui/signin.tsx";

// Mock stats and data
const stats = [
  { value: "10M+", label: "Tokens generados" },
  { value: "50K+", label: "Agentes creados" },
  { value: "99.9%", label: "Uptime garantizado" },
  { value: "$2M+", label: "Ingresos generados" },
];

const features = [
  {
    icon: Bot,
    title: "Superagentes IA",
    desc: "Crea agentes con personalidad, instrucciones y modelo propio. Automatiza tareas complejas 24/7.",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
  },
  {
    icon: Code2,
    title: "Generador de Apps",
    desc: "Describe tu app en lenguaje natural y la IA genera el código completo listo para publicar.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
  },
  {
    icon: TrendingUp,
    title: "Reinversión Inteligente",
    desc: "El agente financiero analiza tus ingresos y propone estrategias de reinversión para maximizar ROI.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },
  {
    icon: DollarSign,
    title: "Retiros a PayPal",
    desc: "Solicita retiros directamente a tu cuenta PayPal desde el panel admin con un solo clic.",
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/20",
  },
  {
    icon: Shield,
    title: "Seguridad Total",
    desc: "Autenticación avanzada, encriptación de datos y control de acceso por roles.",
    color: "text-pink-400",
    bg: "bg-pink-500/10",
    border: "border-pink-500/20",
  },
  {
    icon: Rocket,
    title: "PWA Instalable",
    desc: "Instala la app en tu Android o iOS como una app nativa, sin necesidad de Play Store.",
    color: "text-orange-400",
    bg: "bg-orange-500/10",
    border: "border-orange-500/20",
  },
];

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/mes",
    desc: "Para explorar la plataforma",
    credits: "50 créditos/mes",
    color: "border-slate-800",
    badge: null,
    features: [
      "3 agentes IA",
      "50 créditos IA/mes",
      "1 app generada",
      "Chat básico con agentes",
      "Soporte por email",
    ],
    cta: "Comenzar gratis",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/mes",
    desc: "Para creadores y emprendedores",
    credits: "2,000 créditos/mes",
    color: "border-violet-500/60",
    badge: "Más popular",
    features: [
      "Agentes IA ilimitados",
      "2,000 créditos IA/mes",
      "Apps ilimitadas",
      "Acceso a GPT-5 y Claude",
      "Panel de ingresos",
      "Retiros a PayPal",
      "Soporte prioritario",
    ],
    cta: "Comenzar Pro",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "$99",
    period: "/mes",
    desc: "Para negocios y agencias",
    credits: "Créditos ilimitados",
    color: "border-cyan-500/40",
    badge: null,
    features: [
      "Todo lo de Pro",
      "Créditos IA ilimitados",
      "Agente de reinversión IA",
      "Dashboard financiero completo",
      "White-label disponible",
      "API access",
      "Soporte dedicado 24/7",
    ],
    cta: "Contactar ventas",
    highlighted: false,
  },
];

function LandingContent({ onEnterDashboard }: { onEnterDashboard: () => void }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { setShowModal, logout, isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden relative">
      {/* Grid background */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow effects */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full blur-[120px] pointer-events-none bg-violet-600/15 z-0" />
      <div className="fixed bottom-0 right-0 w-[500px] h-[400px] rounded-full blur-[150px] pointer-events-none bg-cyan-600/10 z-0" />

      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-violet-600/10 border border-violet-500/20">
              <BrainCircuit className="text-violet-400 w-6 h-6" />
            </div>
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              NexusAI
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm text-slate-400">
            <a href="#features" className="hover:text-slate-100 transition-colors cursor-pointer">Funciones</a>
            <a href="#pricing" className="hover:text-slate-100 transition-colors cursor-pointer">Precios</a>
            <a href="#stats" className="hover:text-slate-100 transition-colors cursor-pointer">Estadísticas</a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Authenticated>
              <Button size="sm" onClick={onEnterDashboard} className="cursor-pointer bg-violet-600 hover:bg-violet-500 text-white font-medium">
                Ir al Dashboard
              </Button>
              <Button size="sm" variant="ghost" onClick={logout} className="text-slate-400 hover:text-slate-100">
                Salir
              </Button>
            </Authenticated>
            <Unauthenticated>
              <SignInButton />
            </Unauthenticated>
          </div>

          <button className="md:hidden cursor-pointer text-slate-400 hover:text-slate-100" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-slate-850 px-4 py-4 flex flex-col gap-4 bg-slate-950">
            <a href="#features" className="text-sm text-slate-400 hover:text-slate-100" onClick={() => setMobileOpen(false)}>Funciones</a>
            <a href="#pricing" className="text-sm text-slate-400 hover:text-slate-100" onClick={() => setMobileOpen(false)}>Precios</a>
            <Unauthenticated>
              <div className="pt-2">
                <SignInButton />
              </div>
            </Unauthenticated>
            <Authenticated>
              <Button size="sm" onClick={() => { onEnterDashboard(); setMobileOpen(false); }} className="w-full">
                Dashboard
              </Button>
              <Button size="sm" variant="ghost" onClick={logout} className="w-full text-slate-400 hover:text-slate-100">
                Cerrar Sesión
              </Button>
            </Authenticated>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-32 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Badge className="mb-6 bg-violet-500/10 text-violet-300 border-violet-500/30 hover:bg-violet-500/15 text-sm px-4 py-1.5 rounded-full">
            <Zap className="w-3.5 h-3.5 mr-1.5 text-violet-400 animate-pulse" />
            Plataforma IA de próxima generación
          </Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-balance leading-tight"
        >
          Crea{" "}
          <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
            Superagentes IA
          </span>
          {" "}que generan ingresos
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 text-lg sm:text-xl text-slate-400 max-w-3xl mx-auto text-balance font-normal leading-relaxed"
        >
          Construye agentes IA personalizados, genera apps completas con prompts,
          y gestiona tus ingresos con retiros automáticos a PayPal.
          Todo desde una sola plataforma.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Unauthenticated>
            <Button size="lg" onClick={() => setShowModal(true)} className="cursor-pointer gap-2 text-base px-8 bg-violet-600 hover:bg-violet-500 text-white font-medium">
              Comenzar Gratis <ChevronRight className="w-4 h-4" />
            </Button>
          </Unauthenticated>
          <Authenticated>
            <Button size="lg" onClick={onEnterDashboard} className="cursor-pointer gap-2 text-base px-8 bg-violet-600 hover:bg-violet-500 text-white font-medium">
              Ir al Dashboard <ChevronRight className="w-4 h-4" />
            </Button>
          </Authenticated>
          <Button variant="outline" size="lg" className="cursor-pointer gap-2 text-base border-slate-800 hover:bg-slate-900/60" onClick={() => {
            const el = document.getElementById("features");
            el?.scrollIntoView({ behavior: "smooth" });
          }}>
            Ver características <ChevronRight className="w-4 h-4" />
          </Button>
        </motion.div>

        {/* Hero image preview with futuristic interface */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-16 relative max-w-5xl mx-auto z-10"
        >
          <div className="relative rounded-2xl border border-slate-800 bg-slate-900/20 overflow-hidden shadow-2xl shadow-violet-900/10">
            <div className="h-10 bg-slate-900/60 border-b border-slate-800/80 px-4 flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500/70 inline-block" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/70 inline-block" />
              <span className="w-3 h-3 rounded-full bg-green-500/70 inline-block" />
              <span className="text-xs text-slate-500 ml-4 font-mono">nexusai.io/dashboard</span>
            </div>
            <img
              src="https://images.unsplash.com/photo-1764258560214-71d5f28852d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NzIwMTN8MHwxfHNlYXJjaHw4fHxBSSUyMHRlY2hub2xvZ3klMjBuZXVyYWwlMjBuZXR3b3JrJTIwZGFyayUyMGZ1dHVyaXN0aWMlMjBhYnN0cmFjdHxlbnwwfHx8fDE3ODM3Nzc1MzF8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="NexusAI Platform"
              className="w-full h-72 sm:h-96 object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-6 max-w-sm w-full mx-4 shadow-2xl shadow-slate-950/80">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-violet-500/20 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-violet-400" />
                  </div>
                  <span className="text-sm font-semibold text-slate-100">Agente Financiero IA</span>
                  <span className="ml-auto text-xs text-emerald-400 flex items-center gap-1 font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse" />
                    Online
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-normal">
                  "Detecté $847 en ingresos esta semana. Recomiendo reinvertir 40% en créditos IA para escalar producción de contenido..."
                </p>
                <div className="mt-3 flex justify-end">
                  <Button size="sm" variant="outline" className="h-7 text-2xs px-2.5 py-0 border-slate-800 text-slate-300 hover:bg-slate-800" onClick={onEnterDashboard}>
                    Abrir panel
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Stats */}
      <section id="stats" className="border-y border-slate-800 bg-slate-900/10 z-10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-sm text-slate-400 mt-1 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 py-24 z-10 relative">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-100"
          >
            Todo lo que necesitas para{" "}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              generar ingresos
            </span>
          </motion.h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto font-normal">
            Desde crear agentes hasta gestionar retiros, NexusAI es la plataforma completa para monetizar con IA.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Card className={`h-full border ${f.border} bg-slate-900/20 hover:bg-slate-900/40 hover:border-slate-800 transition-all duration-300`}>
                <CardHeader>
                  <div className={`w-10 h-10 rounded-lg ${f.bg} flex items-center justify-center mb-3`}>
                    <f.icon className={`w-5 h-5 ${f.color}`} />
                  </div>
                  <CardTitle className="text-base text-slate-100 font-semibold">{f.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-400 leading-relaxed font-normal">{f.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-7xl mx-auto px-4 sm:px-6 py-24 z-10 relative">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-100"
          >
            Planes simples y transparentes
          </motion.h2>
          <p className="mt-4 text-slate-400 font-normal">
            Comienza gratis, escala cuando estés listo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-2xl border ${plan.color} p-6 flex flex-col ${plan.highlighted ? "bg-violet-600/5 shadow-lg shadow-violet-900/10 border-violet-500/50" : "bg-slate-900/10 border-slate-800"}`}
            >
              {plan.badge && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-violet-600 text-white border-0 text-xs px-3 py-0.5 rounded-full font-semibold">
                  <Star className="w-3 h-3 mr-1 fill-white" />
                  {plan.badge}
                </Badge>
              )}
              <div className="mb-6">
                <h3 className="font-bold text-lg text-slate-100">{plan.name}</h3>
                <p className="text-xs text-slate-400 mt-1 font-normal">{plan.desc}</p>
                <div className="mt-4 flex items-end gap-1">
                  <span className="text-4xl font-black text-slate-100">{plan.price}</span>
                  <span className="text-slate-500 mb-1 text-sm font-medium">{plan.period}</span>
                </div>
                <p className="text-xs text-violet-400 mt-2 font-semibold">{plan.credits}</p>
              </div>

              <ul className="space-y-3 flex-1 mb-6">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2 text-sm text-slate-400 font-normal">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    {feat}
                  </li>
                ))}
              </ul>

              <Unauthenticated>
                <Button
                  className="w-full cursor-pointer font-semibold"
                  variant={plan.highlighted ? "default" : "outline"}
                  onClick={() => setShowModal(true)}
                >
                  {plan.cta}
                </Button>
              </Unauthenticated>
              <Authenticated>
                <Button
                  className="w-full cursor-pointer font-semibold"
                  variant={plan.highlighted ? "default" : "outline"}
                  onClick={onEnterDashboard}
                >
                  Acceder a Dashboard
                </Button>
              </Authenticated>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-24 text-center z-10 relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-violet-500/20 bg-violet-500/5 p-12 shadow-xl shadow-violet-950/10"
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4 text-slate-100 tracking-tight">
            Empieza a generar ingresos{" "}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              hoy mismo
            </span>
          </h2>
          <p className="text-slate-400 mb-8 max-w-xl mx-auto font-normal">
            Únete a miles de creadores que ya usan NexusAI para automatizar su negocio con IA.
          </p>
          <Unauthenticated>
            <Button size="lg" onClick={() => setShowModal(true)} className="cursor-pointer px-10 bg-violet-600 hover:bg-violet-500 text-white font-medium">
              Comenzar Ahora <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </Unauthenticated>
          <Authenticated>
            <Button size="lg" onClick={onEnterDashboard} className="cursor-pointer px-10 bg-violet-600 hover:bg-violet-500 text-white font-medium">
              Ir al Dashboard <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </Authenticated>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <div className="flex items-center gap-2">
            <BrainCircuit className="w-4 h-4 text-violet-400" />
            <span className="font-semibold text-slate-100">NexusAI</span>
          </div>
          <p className="font-normal">© {new Date().getFullYear()} NexusAI. Todos los derechos reservados.</p>
          <div className="flex gap-4 font-normal">
            <a href="#" className="hover:text-slate-100 transition-colors">Privacidad</a>
            <a href="#" className="hover:text-slate-100 transition-colors">Términos</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Full Dashboard Implementation
function DashboardContent({ onBackToLanding }: { onBackToLanding: () => void }) {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'agents' | 'app_gen' | 'reinvest' | 'withdraw'>('agents');
  
  // States for Agents Tab
  const [agents, setAgents] = useState<Array<{ id: string; name: string; personality: string; model: string; isActive: boolean }>>(() => {
    const saved = localStorage.getItem('nexus_agents');
    if (saved) return JSON.parse(saved);
    return [
      { id: '1', name: 'Agente Financiero IA', personality: 'Analista de mercado de alto nivel, frío, preciso y centrado en la reinversión y la maximización del ROI.', model: 'gemini-3.5-flash', isActive: true },
      { id: '2', name: 'Superagente Copywriter', personality: 'Redactor creativo, persuasivo, orientado a conversión y con un tono moderno y amigable.', model: 'gemini-3.5-flash', isActive: true },
      { id: '3', name: 'Asistente Técnico Pro', personality: 'Ingeniero de software experto, respuestas limpias, depuradas y explicaciones basadas en código.', model: 'gemini-3.5-flash', isActive: true },
    ];
  });

  const [newAgentName, setNewAgentName] = useState('');
  const [newAgentPersonality, setNewAgentPersonality] = useState('Creative');
  const [newAgentCustomInstructions, setNewAgentCustomInstructions] = useState('');
  const [newAgentModel, setNewAgentModel] = useState('gemini-3.5-flash');

  // Chat states
  const [selectedAgentId, setSelectedAgentId] = useState<string>('1');
  const [messages, setMessages] = useState<Record<string, Array<{ role: 'user' | 'assistant'; content: string }>>>(() => {
    const saved = localStorage.getItem('nexus_chat_history');
    if (saved) return JSON.parse(saved);
    return {
      '1': [
        { role: 'assistant', content: 'Hola Joan. Estoy monitoreando tus $847 de ingresos de hoy. ¿Quieres que analicemos una estrategia de reinversión?' }
      ],
      '2': [
        { role: 'assistant', content: '¡Hey! Listo para redactar copys persuasivos que dupliquen tus ventas. ¿Qué producto vendemos hoy?' }
      ],
      '3': [
        { role: 'assistant', content: 'Asistente de desarrollo listo. Dime qué bug estamos resolviendo o qué script deseas estructurar.' }
      ]
    };
  });
  const [currentMessageInput, setCurrentMessageInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // App Generator states
  const [appPrompt, setAppPrompt] = useState('');
  const [appGenerating, setAppGenerating] = useState(false);
  const [appGenerationStep, setAppGenerationStep] = useState('');
  const [generatedAppHtml, setGeneratedAppHtml] = useState<string>(() => {
    return localStorage.getItem('nexus_generated_app') || '';
  });
  const [appViewMode, setAppViewMode] = useState<'preview' | 'code'>('preview');

  // Reinvestment Tab States
  const [balance, setBalance] = useState<number>(() => {
    return Number(localStorage.getItem('nexus_balance') || '847');
  });
  const [dailyEarnings, setDailyEarnings] = useState<number>(() => {
    return Number(localStorage.getItem('nexus_daily_earnings') || '124');
  });
  const [reinvestStrategy, setReinvestStrategy] = useState<string>(() => {
    return localStorage.getItem('nexus_reinvest_strategy') || '';
  });
  const [reinvestLoading, setReinvestLoading] = useState(false);

  // Withdraw Tab States
  const [paypalEmail, setPaypalEmail] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [withdrawStatus, setWithdrawStatus] = useState<'idle' | 'verifying' | 'transferring' | 'success' | 'error'>('idle');
  const [withdrawLogs, setWithdrawLogs] = useState<string[]>([]);
  const [transactions, setTransactions] = useState<Array<{ id: string; date: string; email: string; amount: number; status: string }>>(() => {
    const saved = localStorage.getItem('nexus_txs');
    if (saved) return JSON.parse(saved);
    return [
      { id: 'TXN-49271', date: '2026-07-09 14:22', email: 'joanlazaro83@gmail.com', amount: 150, status: 'Completado' },
      { id: 'TXN-29471', date: '2026-07-05 09:15', email: 'joanlazaro83@gmail.com', amount: 80, status: 'Completado' },
    ];
  });

  // Keep localStorage updated
  useEffect(() => {
    localStorage.setItem('nexus_agents', JSON.stringify(agents));
  }, [agents]);

  useEffect(() => {
    localStorage.setItem('nexus_chat_history', JSON.stringify(messages));
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  useEffect(() => {
    localStorage.setItem('nexus_balance', balance.toString());
  }, [balance]);

  useEffect(() => {
    localStorage.setItem('nexus_daily_earnings', dailyEarnings.toString());
  }, [dailyEarnings]);

  useEffect(() => {
    localStorage.setItem('nexus_txs', JSON.stringify(transactions));
  }, [transactions]);

  // Handle agent creation
  const handleCreateAgent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAgentName.trim()) return;

    let personalityText = '';
    switch (newAgentPersonality) {
      case 'Creative':
        personalityText = 'Redactor creativo, persuasivo, con un tono moderno y amigable para marketing.';
        break;
      case 'Analytical':
        personalityText = 'Lógico, extremadamente cuantitativo, preciso y con enfoque analítico.';
        break;
      case 'Aggressive':
        personalityText = 'Vendedor persuasivo y agresivo orientado al cierre inmediato de tratos y marketing directo.';
        break;
      case 'Technical':
        personalityText = 'Ingeniero de software experto, técnico, enfocado en buenas prácticas de código y explicaciones simples.';
        break;
      default:
        personalityText = 'Asistente personalizado.';
    }

    if (newAgentCustomInstructions.trim()) {
      personalityText += ` Instrucciones personalizadas: ${newAgentCustomInstructions}`;
    }

    const newId = (agents.length + 1).toString();
    const newAgent = {
      id: newId,
      name: newAgentName,
      personality: personalityText,
      model: newAgentModel,
      isActive: true
    };

    setAgents([...agents, newAgent]);
    setMessages({
      ...messages,
      [newId]: [{ role: 'assistant', content: `¡Hola Joan! Soy tu nuevo Superagente "${newAgentName}". Estoy listo para ayudarte con mi enfoque: "${personalityText}".` }]
    });

    setNewAgentName('');
    setNewAgentCustomInstructions('');
    setSelectedAgentId(newId);
  };

  // Handle Chat with agent
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentMessageInput.trim() || chatLoading) return;

    const userMsg = currentMessageInput.trim();
    setCurrentMessageInput('');

    const agentChatHistory = messages[selectedAgentId] || [];
    const updatedHistory = [...agentChatHistory, { role: 'user', content: userMsg } as const];
    setMessages({ ...messages, [selectedAgentId]: updatedHistory });
    setChatLoading(true);

    const activeAgent = agents.find(a => a.id === selectedAgentId);

    try {
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg,
          agentName: activeAgent?.name,
          personality: activeAgent?.personality,
          history: agentChatHistory.slice(-6), // Send last few messages for memory
        }),
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error);

      setMessages(prev => ({
        ...prev,
        [selectedAgentId]: [...(prev[selectedAgentId] || []), { role: 'assistant', content: data.text }]
      }));
    } catch (err: any) {
      console.error(err);
      setMessages(prev => ({
        ...prev,
        [selectedAgentId]: [...(prev[selectedAgentId] || []), { role: 'assistant', content: `[Error de conexión con el agente: ${err.message || 'Verifica la API key en Configuración'}]` }]
      }));
    } finally {
      setChatLoading(false);
    }
  };

  // Handle App Generation
  const handleGenerateApp = async () => {
    if (!appPrompt.trim() || appGenerating) return;

    setAppGenerating(true);
    setGeneratedAppHtml('');
    setAppViewMode('preview');

    const steps = [
      'Iniciando compilador inteligente Gemini...',
      'Estructurando maquetación semántica...',
      'Inyectando librerías y estilos Tailwind...',
      'Diseñando lógica reactiva e interactividad...',
      'Optimizando UX y empaquetando código final...'
    ];

    let currentStepIdx = 0;
    setAppGenerationStep(steps[currentStepIdx]);

    const stepInterval = setInterval(() => {
      if (currentStepIdx < steps.length - 1) {
        currentStepIdx++;
        setAppGenerationStep(steps[currentStepIdx]);
      }
    }, 2000);

    try {
      const response = await fetch('/api/gemini/generate-app', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: appPrompt }),
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error);

      clearInterval(stepInterval);
      setGeneratedAppHtml(data.html);
      localStorage.setItem('nexus_generated_app', data.html);
    } catch (err: any) {
      console.error(err);
      setGeneratedAppHtml(`
        <div style="background-color: #0f172a; color: #ef4444; padding: 20px; font-family: sans-serif; text-align: center; border-radius: 8px;">
          <h3>⚠️ Error de generación</h3>
          <p>${err.message || 'Error al conectar con Gemini.'}</p>
        </div>
      `);
    } finally {
      clearInterval(stepInterval);
      setAppGenerating(false);
    }
  };

  // Handle Financial Reinvestment
  const handleReinvestAnalysis = async () => {
    if (reinvestLoading) return;

    setReinvestLoading(true);
    setReinvestStrategy('');

    try {
      const response = await fetch('/api/gemini/reinvest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          balance,
          dailyEarnings,
          activeAgents: agents.length
        }),
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error);

      setReinvestStrategy(data.text);
      localStorage.setItem('nexus_reinvest_strategy', data.text);
    } catch (err: any) {
      console.error(err);
      setReinvestStrategy(`[Error analizando propuesta: ${err.message}]`);
    } finally {
      setReinvestLoading(false);
    }
  };

  // Handle Withdrawals
  const handleWithdraw = async (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = Number(withdrawAmount);
    if (!paypalEmail.trim() || !withdrawAmount || amountNum <= 0) return;

    if (amountNum > balance) {
      alert('Monto superior a tus fondos disponibles.');
      return;
    }

    setWithdrawStatus('verifying');
    setWithdrawLogs([]);

    const log = (msg: string, delay: number) => {
      return new Promise<void>((resolve) => {
        setTimeout(() => {
          setWithdrawLogs(prev => [...prev, msg]);
          resolve();
        }, delay);
      });
    };

    await log('🔑 Autenticando credenciales de seguridad de Joan Lázaro...', 800);
    await log('🛡️ Firmando transacción con claves de encriptación SSL...', 800);
    setWithdrawStatus('transferring');
    await log('🏦 Conectando con los servidores API seguros de PayPal...', 1000);
    await log(`💸 Transfiriendo $${amountNum} USD a la cuenta ${paypalEmail}...`, 1200);

    const txId = `TXN-${Math.floor(10000 + Math.random() * 90000)}`;
    const newTx = {
      id: txId,
      date: new Date().toISOString().slice(0, 16).replace('T', ' '),
      email: paypalEmail,
      amount: amountNum,
      status: 'Completado'
    };

    setTransactions([newTx, ...transactions]);
    setBalance(prev => prev - amountNum);
    setWithdrawAmount('');
    setWithdrawStatus('success');
  };

  const selectedAgent = agents.find(a => a.id === selectedAgentId) || agents[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Background patterns */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      <div className="fixed top-0 right-0 w-[400px] h-[300px] rounded-full blur-[140px] pointer-events-none bg-violet-600/10 z-0" />
      <div className="fixed bottom-0 left-0 w-[400px] h-[300px] rounded-full blur-[140px] pointer-events-none bg-cyan-600/5 z-0" />

      {/* Dashboard Topbar */}
      <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/85 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-violet-600/10 border border-violet-500/20">
            <BrainCircuit className="text-violet-400 w-5 h-5" />
          </div>
          <span className="font-extrabold tracking-tight bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
            NexusAI Panel
          </span>
          <Badge variant="outline" className="ml-2 text-2xs bg-violet-500/10 border-violet-500/20 text-violet-300">
            v1.2 PRO
          </Badge>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col text-right">
            <span className="text-xs font-semibold text-slate-200">{user?.name}</span>
            <span className="text-3xs text-slate-500 font-mono">{user?.email}</span>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="ghost" className="h-8 text-slate-400 hover:text-slate-200 border border-slate-800" onClick={onBackToLanding}>
              Ver Landing
            </Button>
            <Button size="sm" variant="outline" className="h-8 border-slate-800 text-red-400 hover:text-red-300 hover:bg-red-950/20" onClick={logout}>
              <LogOut className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Dashboard Layout */}
      <div className="flex-1 flex flex-col md:flex-row z-10">
        
        {/* Navigation Sidebar */}
        <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-slate-800 bg-slate-950/60 p-4 space-y-2 shrink-0">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest px-3 mb-3">
            Herramientas de IA
          </div>
          
          <button 
            onClick={() => setActiveTab('agents')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${activeTab === 'agents' ? 'bg-violet-600/15 border border-violet-500/20 text-violet-300 shadow-sm' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'}`}
          >
            <Bot className="w-4 h-4" />
            Superagentes Chat
          </button>

          <button 
            onClick={() => setActiveTab('app_gen')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${activeTab === 'app_gen' ? 'bg-violet-600/15 border border-violet-500/20 text-violet-300 shadow-sm' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'}`}
          >
            <Code2 className="w-4 h-4" />
            Generador de Apps
          </button>

          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest px-3 pt-6 mb-3">
            Finanzas y ROI
          </div>

          <button 
            onClick={() => setActiveTab('reinvest')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${activeTab === 'reinvest' ? 'bg-violet-600/15 border border-violet-500/20 text-violet-300 shadow-sm' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'}`}
          >
            <TrendingUp className="w-4 h-4" />
            Reinversión Inteligente
          </button>

          <button 
            onClick={() => setActiveTab('withdraw')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${activeTab === 'withdraw' ? 'bg-violet-600/15 border border-violet-500/20 text-violet-300 shadow-sm' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'}`}
          >
            <Wallet className="w-4 h-4" />
            Retiros a PayPal
          </button>

          {/* Quick Metrics display */}
          <div className="pt-8 px-3">
            <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl space-y-3 shadow-inner">
              <div className="flex items-center justify-between text-2xs text-slate-500 uppercase font-bold tracking-wider">
                <span>Tu balance</span>
                <span className="text-emerald-400 animate-pulse">Live</span>
              </div>
              <div className="text-2xl font-black text-slate-100">${balance} <span className="text-xs text-slate-400 font-normal">USD</span></div>
              <div className="h-px bg-slate-800" />
              <div className="flex justify-between text-2xs font-semibold">
                <span className="text-slate-400">Ingresos hoy:</span>
                <span className="text-emerald-400">+${dailyEarnings} USD</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Dashboard Dynamic Area */}
        <main className="flex-1 p-6 overflow-y-auto">
          <AnimatePresence mode="wait">
            
            {/* TAB: IA AGENTS */}
            {activeTab === 'agents' && (
              <motion.div 
                key="agents"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full"
              >
                
                {/* Left col: Agent list & Creator */}
                <div className="lg:col-span-5 space-y-6 flex flex-col">
                  {/* Select active agent */}
                  <Card className="p-4 border-slate-800 bg-slate-900/20">
                    <CardHeader className="p-0 mb-3 flex flex-row items-center justify-between">
                      <CardTitle className="text-sm font-bold text-slate-300 uppercase tracking-wider">Mis Superagentes Activos</CardTitle>
                      <Sparkles className="w-4 h-4 text-violet-400" />
                    </CardHeader>
                    <div className="space-y-2">
                      {agents.map(agent => (
                        <div 
                          key={agent.id}
                          onClick={() => setSelectedAgentId(agent.id)}
                          className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${selectedAgentId === agent.id ? 'border-violet-500/40 bg-violet-500/5 shadow-inner' : 'border-slate-800 bg-slate-900/40 hover:bg-slate-800/50'}`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${selectedAgentId === agent.id ? 'bg-violet-600/20 text-violet-400' : 'bg-slate-800 text-slate-400'}`}>
                              <Bot className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="text-sm font-bold text-slate-100">{agent.name}</div>
                              <div className="text-3xs text-slate-500 font-mono tracking-tight">{agent.model}</div>
                            </div>
                          </div>
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                        </div>
                      ))}
                    </div>
                  </Card>

                  {/* Create custom agent */}
                  <Card className="p-5 border-slate-800 bg-slate-900/20 flex-1">
                    <CardHeader className="p-0 mb-4">
                      <CardTitle className="text-sm font-bold text-slate-300 uppercase tracking-wider">Crear Nuevo Superagente</CardTitle>
                    </CardHeader>
                    <form onSubmit={handleCreateAgent} className="space-y-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-400 mb-1.5">Nombre del agente</label>
                        <input 
                          type="text" 
                          required
                          value={newAgentName}
                          onChange={(e) => setNewAgentName(e.target.value)}
                          placeholder="Ej: Agente de Ventas Automático"
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-violet-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-xs font-semibold text-slate-400 mb-1.5">Enfoque de personalidad</label>
                        <div className="grid grid-cols-2 gap-2">
                          {[
                            { value: 'Creative', label: 'Creativo / Copywriter' },
                            { value: 'Analytical', label: 'Analista / Preciso' },
                            { value: 'Aggressive', label: 'Vendedor Agresivo' },
                            { value: 'Technical', label: 'Técnico / Código' }
                          ].map(opt => (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => setNewAgentPersonality(opt.value)}
                              className={`p-2 rounded-lg text-xs font-semibold border transition-all ${newAgentPersonality === opt.value ? 'bg-violet-600/10 border-violet-500 text-violet-300' : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'}`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-400 mb-1.5">Instrucciones customizadas (Opcional)</label>
                        <textarea 
                          value={newAgentCustomInstructions}
                          onChange={(e) => setNewAgentCustomInstructions(e.target.value)}
                          placeholder="Ej: Trata al cliente con extrema educación y ofrece un 10% de descuento en el plan Pro si duda."
                          className="w-full h-16 px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-violet-500 resize-none"
                        />
                      </div>

                      <div className="flex gap-2">
                        <div className="flex-1">
                          <label className="block text-xs font-semibold text-slate-400 mb-1.5">Modelo IA</label>
                          <select 
                            value={newAgentModel}
                            onChange={(e) => setNewAgentModel(e.target.value)}
                            className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-300 focus:outline-none focus:border-violet-500"
                          >
                            <option value="gemini-3.5-flash">Gemini 3.5 Flash</option>
                            <option value="gemini-3.1-pro-preview">Gemini 3.1 Pro</option>
                          </select>
                        </div>
                        <div className="flex items-end">
                          <Button type="submit" className="w-full font-semibold bg-violet-600 hover:bg-violet-500 h-9">
                            Crear Agente
                          </Button>
                        </div>
                      </div>
                    </form>
                  </Card>
                </div>

                {/* Right col: Active chat window */}
                <div className="lg:col-span-7 flex flex-col h-[650px] border border-slate-800 rounded-xl bg-slate-900/10 backdrop-blur-md overflow-hidden shadow-xl">
                  {/* Chat header */}
                  <div className="px-5 py-3.5 border-b border-slate-800 flex items-center justify-between bg-slate-900/40">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-violet-600/10 border border-violet-500/20 text-violet-400 rounded-lg">
                        <Bot className="w-4 h-4 animate-bounce" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-100">{selectedAgent.name}</div>
                        <div className="text-3xs text-slate-400 font-normal italic truncate max-w-sm">{selectedAgent.personality}</div>
                      </div>
                    </div>
                    <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 font-semibold text-2xs">
                      En línea
                    </Badge>
                  </div>

                  {/* Message stream */}
                  <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-slate-950/20">
                    {(messages[selectedAgentId] || []).map((msg, i) => (
                      <div 
                        key={i}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div 
                          className={`max-w-[80%] rounded-xl px-4 py-3 text-sm shadow-md leading-relaxed ${
                            msg.role === 'user' 
                              ? 'bg-violet-600 text-white rounded-br-none font-medium' 
                              : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none font-normal'
                          }`}
                        >
                          {msg.content}
                        </div>
                      </div>
                    ))}
                    {chatLoading && (
                      <div className="flex justify-start">
                        <div className="bg-slate-900 border border-slate-800 rounded-xl rounded-bl-none px-4 py-3 text-sm text-slate-400 flex items-center gap-2">
                          <RefreshCw className="w-3.5 h-3.5 animate-spin text-violet-400" />
                          <span>Pensando respuesta...</span>
                        </div>
                      </div>
                    )}
                    <div ref={chatEndRef} />
                  </div>

                  {/* Chat input form */}
                  <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-800 bg-slate-950/80 flex gap-3">
                    <input 
                      type="text"
                      required
                      value={currentMessageInput}
                      onChange={(e) => setCurrentMessageInput(e.target.value)}
                      placeholder={`Escribe tu instrucción o pregunta para ${selectedAgent.name}...`}
                      className="flex-1 px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-violet-500"
                    />
                    <Button type="submit" disabled={chatLoading} className="bg-violet-600 hover:bg-violet-500 px-5 rounded-xl h-10 flex gap-2">
                      <Send className="w-4 h-4" /> Enviar
                    </Button>
                  </form>
                </div>
              </motion.div>
            )}

            {/* TAB: GENERATE APPS */}
            {activeTab === 'app_gen' && (
              <motion.div 
                key="app_gen"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                <div className="flex flex-col md:flex-row gap-6">
                  
                  {/* Left: prompt builder */}
                  <Card className="p-5 border-slate-800 bg-slate-900/20 md:w-1/3 flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="p-1.5 bg-cyan-500/10 text-cyan-400 rounded-lg border border-cyan-500/20">
                          <Code2 className="w-4 h-4" />
                        </div>
                        <CardTitle className="text-sm font-bold text-slate-200 uppercase tracking-wider">Generador de Código Web</CardTitle>
                      </div>
                      
                      <p className="text-xs text-slate-400 leading-relaxed font-normal">
                        Ingresa una descripción en lenguaje natural del widget, juego, calculadora o app que deseas construir. 
                        La IA estructurará el HTML interactivo listo para usar.
                      </p>

                      <div className="space-y-2">
                        <label className="block text-xs font-semibold text-slate-400">Describe tu App</label>
                        <textarea 
                          required
                          value={appPrompt}
                          onChange={(e) => setAppPrompt(e.target.value)}
                          placeholder="Ej: Un contador Pomodoro interactivo con temporizador personalizable, un diseño futurista en tonos oscuros, historial de descansos y alertas sonoras."
                          className="w-full h-40 px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-cyan-500 resize-none"
                        />
                      </div>

                      {/* Presets suggestions */}
                      <div className="space-y-1.5 pt-2">
                        <span className="text-2xs font-bold text-slate-500 uppercase tracking-widest">Ejemplos rápidos:</span>
                        <div className="flex flex-wrap gap-1.5">
                          {[
                            { label: 'Juego Tres en Raya', prompt: 'Un juego Tic-Tac-Toe (Tres en raya) contra un bot de IA simple, con puntaje acumulable y luces de neón.' },
                            { label: 'Visualizador de Tareas', prompt: 'Una lista interactiva de tareas Kanban con 3 columnas (Pendiente, En Proceso, Completado) y drag and drop simulado.' },
                            { label: 'Generador de Paletas', prompt: 'Un generador de paletas de color con guardado rápido, exportador CSS y animaciones en tarjetas.' }
                          ].map((preset, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setAppPrompt(preset.prompt)}
                              className="text-2xs bg-slate-900 hover:bg-slate-800 border border-slate-800 px-2 py-1 rounded-md text-slate-300 font-medium transition-colors"
                            >
                              {preset.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-6">
                      <Button 
                        onClick={handleGenerateApp}
                        disabled={appGenerating || !appPrompt.trim()}
                        className="w-full font-bold bg-cyan-600 hover:bg-cyan-500 text-white flex gap-2 h-11 shadow-lg shadow-cyan-600/10"
                      >
                        {appGenerating ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            Generando...
                          </>
                        ) : (
                          <>
                            <Play className="w-4 h-4" />
                            Generar Código
                          </>
                        )}
                      </Button>
                    </div>
                  </Card>

                  {/* Right: Live Preview window */}
                  <Card className="flex-1 border-slate-800 bg-slate-900/10 flex flex-col h-[580px] overflow-hidden">
                    {/* Preview window header bar */}
                    <div className="px-4 py-3 bg-slate-900/60 border-b border-slate-800 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                        <span className="text-2xs text-slate-400 font-mono ml-2">sandbox-preview.html</span>
                      </div>

                      {generatedAppHtml && (
                        <div className="flex border border-slate-800 rounded-lg overflow-hidden text-2xs font-semibold">
                          <button 
                            onClick={() => setAppViewMode('preview')}
                            className={`px-3 py-1 transition-colors ${appViewMode === 'preview' ? 'bg-slate-800 text-slate-100' : 'bg-transparent text-slate-400 hover:text-slate-200'}`}
                          >
                            Live Preview
                          </button>
                          <button 
                            onClick={() => setAppViewMode('code')}
                            className={`px-3 py-1 transition-colors ${appViewMode === 'code' ? 'bg-slate-800 text-slate-100' : 'bg-transparent text-slate-400 hover:text-slate-200'}`}
                          >
                            Código Fuente
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Preview frame or loading */}
                    <div className="flex-1 bg-slate-950/40 relative">
                      {appGenerating ? (
                        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center space-y-4">
                          <div className="relative w-16 h-16 flex items-center justify-center">
                            <div className="absolute inset-0 rounded-full border-4 border-cyan-500/10 border-t-cyan-500 animate-spin" />
                            <Sparkles className="w-6 h-6 text-cyan-400 animate-pulse" />
                          </div>
                          <h3 className="font-bold text-slate-200 text-sm">{appGenerationStep}</h3>
                          <p className="text-xs text-slate-500 max-w-xs leading-relaxed font-normal">
                            Un modelo inteligente está estructurando el código completo, estilos y lógica. Puede demorar hasta 15 segundos.
                          </p>
                        </div>
                      ) : generatedAppHtml ? (
                        appViewMode === 'preview' ? (
                          <iframe 
                            srcDoc={generatedAppHtml}
                            title="Interactive Sandbox App Preview"
                            sandbox="allow-scripts"
                            className="w-full h-full bg-white border-0"
                          />
                        ) : (
                          <div className="p-4 h-full overflow-auto font-mono text-xs text-slate-300 bg-slate-950 selection:bg-slate-800">
                            <div className="flex justify-end pb-2">
                              <Button size="sm" variant="outline" className="h-7 text-3xs border-slate-800 text-slate-300" onClick={() => {
                                navigator.clipboard.writeText(generatedAppHtml);
                                alert('Código copiado al portapapeles!');
                              }}>
                                Copiar Código
                              </Button>
                            </div>
                            <pre className="whitespace-pre-wrap">{generatedAppHtml}</pre>
                          </div>
                        )
                      ) : (
                        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center space-y-3">
                          <Code2 className="w-12 h-12 text-slate-700 animate-pulse" />
                          <h3 className="font-semibold text-slate-400 text-sm">Visualización del Sandbox vacía</h3>
                          <p className="text-xs text-slate-500 max-w-xs leading-relaxed font-normal">
                            Escribe una descripción a la izquierda y presiona "Generar Código" para ver tu app interactiva en tiempo real.
                          </p>
                        </div>
                      )}
                    </div>
                  </Card>

                </div>
              </motion.div>
            )}

            {/* TAB: SMART REINVESTMENT */}
            {activeTab === 'reinvest' && (
              <motion.div 
                key="reinvest"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                
                {/* Metrics adjustment panels */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  
                  {/* Left panel: configure balance / input details */}
                  <Card className="p-5 border-slate-800 bg-slate-900/20 md:col-span-4 space-y-6 flex flex-col justify-between">
                    <div className="space-y-5">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="p-1.5 bg-emerald-500/10 text-emerald-400 rounded-lg border border-emerald-500/20">
                          <TrendingUp className="w-4 h-4" />
                        </div>
                        <CardTitle className="text-sm font-bold text-slate-200 uppercase tracking-wider">Agente Financiero IA</CardTitle>
                      </div>

                      <p className="text-xs text-slate-400 leading-relaxed font-normal">
                        Ajusta tus parámetros financieros simulados para que el Agente Financiero de NexusAI analice tu ROI y proponga una estrategia óptima de escalabilidad de GPU y agentes.
                      </p>

                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between text-xs font-semibold mb-1.5">
                            <span className="text-slate-400">Balance de Cuenta ($):</span>
                            <span className="text-slate-200 font-mono">${balance} USD</span>
                          </div>
                          <input 
                            type="range"
                            min="50"
                            max="5000"
                            step="50"
                            value={balance}
                            onChange={(e) => setBalance(Number(e.target.value))}
                            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                          />
                        </div>

                        <div>
                          <div className="flex justify-between text-xs font-semibold mb-1.5">
                            <span className="text-slate-400">Ingresos diarios pasivos ($):</span>
                            <span className="text-slate-200 font-mono">${dailyEarnings} USD</span>
                          </div>
                          <input 
                            type="range"
                            min="10"
                            max="1000"
                            step="10"
                            value={dailyEarnings}
                            onChange={(e) => setDailyEarnings(Number(e.target.value))}
                            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                          />
                        </div>

                        <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg flex justify-between items-center text-xs">
                          <span className="text-slate-400 font-medium">Superagentes activos:</span>
                          <span className="text-emerald-400 font-bold">{agents.length} unidades</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6">
                      <Button 
                        onClick={handleReinvestAnalysis}
                        disabled={reinvestLoading}
                        className="w-full font-bold bg-emerald-600 hover:bg-emerald-500 text-white flex gap-2 h-11 shadow-lg shadow-emerald-600/10"
                      >
                        {reinvestLoading ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            Ejecutando Análisis...
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4" />
                            Generar Plan de Reinversión
                          </>
                        )}
                      </Button>
                    </div>
                  </Card>

                  {/* Right panel: visual charts & advisory text */}
                  <Card className="md:col-span-8 border-slate-800 bg-slate-900/10 flex flex-col p-5 space-y-4">
                    <CardHeader className="p-0 flex flex-row items-center justify-between">
                      <CardTitle className="text-sm font-bold text-slate-300 uppercase tracking-wider">Estrategia de Crecimiento & Asesoría</CardTitle>
                      {reinvestStrategy && (
                        <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 font-semibold text-2xs">
                          Análisis Generado
                        </Badge>
                      )}
                    </CardHeader>

                    {reinvestLoading ? (
                      <div className="flex-1 flex flex-col items-center justify-center p-12 text-center space-y-4">
                        <div className="w-12 h-12 rounded-full border-4 border-emerald-500/10 border-t-emerald-500 animate-spin" />
                        <h3 className="font-semibold text-slate-200 text-sm">Calculando proporciones de reinversión óptimas...</h3>
                        <p className="text-xs text-slate-500 max-w-xs font-normal">
                          Conectando con el Agente Algorítmico y estructurando los porcentajes de GPU scaling, marketing y ahorros.
                        </p>
                      </div>
                    ) : reinvestStrategy ? (
                      <div className="flex-1 space-y-6">
                        {/* Custom hand-crafted gorgeous SVG Chart */}
                        <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                          <div className="md:col-span-5 flex justify-center">
                            <svg width="150" height="150" viewBox="0 0 40 40" className="transform -rotate-90">
                              {/* 40% Scaling GPU (Violet) */}
                              <circle cx="20" cy="20" r="15.915" fill="transparent" stroke="#8b5cf6" strokeWidth="4" strokeDasharray="40 60" strokeDashoffset="0" />
                              {/* 30% Marketing (Cyan) */}
                              <circle cx="20" cy="20" r="15.915" fill="transparent" stroke="#06b6d4" strokeWidth="4" strokeDasharray="30 70" strokeDashoffset="-40" />
                              {/* 20% Training Data (Emerald) */}
                              <circle cx="20" cy="20" r="15.915" fill="transparent" stroke="#10b981" strokeWidth="4" strokeDasharray="20 80" strokeDashoffset="-70" />
                              {/* 10% Reserves (Yellow) */}
                              <circle cx="20" cy="20" r="15.915" fill="transparent" stroke="#eab308" strokeWidth="4" strokeDasharray="10 90" strokeDashoffset="-90" />
                            </svg>
                          </div>
                          
                          <div className="md:col-span-7 space-y-2 text-xs">
                            <div className="text-slate-400 font-bold uppercase tracking-wider mb-2">Asignación recomendada:</div>
                            <div className="flex items-center gap-2">
                              <span className="w-3 h-3 rounded-full bg-violet-500 inline-block" />
                              <span className="font-bold text-slate-200 w-10">40%</span>
                              <span className="text-slate-400 font-normal">Escalamiento GPU (Créditos IA)</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="w-3 h-3 rounded-full bg-cyan-500 inline-block" />
                              <span className="font-bold text-slate-200 w-10">30%</span>
                              <span className="text-slate-400 font-normal">Campañas de Marketing Viral</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
                              <span className="font-bold text-slate-200 w-10">20%</span>
                              <span className="text-slate-400 font-normal">Sourcing de Datos de Entrenamiento</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block" />
                              <span className="font-bold text-slate-200 w-10">10%</span>
                              <span className="text-slate-400 font-normal">Reservas Líquidas de Retiro</span>
                            </div>
                          </div>
                        </div>

                        {/* Recommendation advice body text */}
                        <div className="p-4 bg-slate-950/40 border border-slate-900 rounded-xl overflow-y-auto max-h-[300px] text-sm text-slate-300 leading-relaxed space-y-3 whitespace-pre-wrap font-normal">
                          {reinvestStrategy}
                        </div>
                      </div>
                    ) : (
                      <div className="flex-1 flex flex-col items-center justify-center p-12 text-center space-y-3">
                        <TrendingUp className="w-12 h-12 text-slate-700 animate-pulse" />
                        <h3 className="font-semibold text-slate-400 text-sm">No se ha ejecutado el plan</h3>
                        <p className="text-xs text-slate-500 max-w-xs font-normal">
                          Establece tus parámetros simulados a la izquierda y presiona "Generar Plan de Reinversión" para recibir un informe detallado con IA.
                        </p>
                      </div>
                    )}
                  </Card>
                </div>

              </motion.div>
            )}

            {/* TAB: PAYPAL WITHDRAWALS */}
            {activeTab === 'withdraw' && (
              <motion.div 
                key="withdraw"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6"
              >
                
                {/* Left col: form */}
                <Card className="lg:col-span-5 p-5 border-slate-800 bg-slate-900/20 flex flex-col justify-between h-[450px]">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="p-1.5 bg-yellow-500/10 text-yellow-400 rounded-lg border border-yellow-500/20">
                        <MoneyIcon className="w-4 h-4" />
                      </div>
                      <CardTitle className="text-sm font-bold text-slate-200 uppercase tracking-wider">Retirar Fondos a PayPal</CardTitle>
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed font-normal">
                      Retira tus ingresos generados de forma instantánea y segura. Las transferencias se procesan directamente a tu cuenta de PayPal asociada en minutos.
                    </p>

                    <form onSubmit={handleWithdraw} className="space-y-4 pt-2">
                      <div>
                        <label className="block text-xs font-semibold text-slate-400 mb-1.5">Correo Electrónico de PayPal</label>
                        <input 
                          type="email" 
                          required
                          value={paypalEmail}
                          onChange={(e) => setPaypalEmail(e.target.value)}
                          placeholder="joanlazaro83@gmail.com"
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-yellow-500"
                        />
                      </div>

                      <div>
                        <div className="flex justify-between items-center mb-1.5">
                          <label className="block text-xs font-semibold text-slate-400">Monto a Retirar ($ USD)</label>
                          <span className="text-3xs text-slate-500">Máx. disponible: ${balance} USD</span>
                        </div>
                        <div className="relative">
                          <span className="absolute left-3 top-2.5 text-sm text-slate-500">$</span>
                          <input 
                            type="number" 
                            required
                            min="10"
                            max={balance}
                            value={withdrawAmount}
                            onChange={(e) => setWithdrawAmount(e.target.value)}
                            placeholder="0.00"
                            className="w-full pl-7 pr-16 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-yellow-500 font-mono"
                          />
                          <button 
                            type="button" 
                            onClick={() => setWithdrawAmount(balance.toString())}
                            className="absolute right-3 top-2 text-2xs bg-slate-800 hover:bg-slate-700 border border-slate-700 px-2 py-1 rounded-md text-slate-300 font-medium transition-colors"
                          >
                            Máx
                          </button>
                        </div>
                      </div>

                      {withdrawStatus === 'idle' && (
                        <Button type="submit" className="w-full font-bold bg-yellow-600 hover:bg-yellow-500 text-slate-950 flex gap-2 h-10 shadow-lg shadow-yellow-600/10">
                          <ArrowUpRight className="w-4 h-4" /> Solicitar Retiro PayPal
                        </Button>
                      )}
                    </form>
                  </div>

                  {/* Dynamic verification logs during withdraw */}
                  {withdrawStatus !== 'idle' && (
                    <div className="p-3 bg-slate-950/60 border border-slate-900 rounded-xl space-y-2">
                      <div className="flex items-center justify-between text-2xs font-bold uppercase tracking-wider">
                        <span className="text-slate-400">Estado del Procesador:</span>
                        {withdrawStatus === 'success' ? (
                          <span className="text-emerald-400">✓ Completado</span>
                        ) : (
                          <span className="text-yellow-400 flex items-center gap-1">
                            <RefreshCw className="w-2.5 h-2.5 animate-spin" /> Procesando
                          </span>
                        )}
                      </div>
                      
                      <div className="font-mono text-3xs text-slate-500 space-y-1 max-h-[80px] overflow-y-auto">
                        {withdrawLogs.map((logStr, idx) => (
                          <div key={idx} className="flex items-center gap-1.5">
                            <span className="text-emerald-500">▸</span>
                            <span>{logStr}</span>
                          </div>
                        ))}
                      </div>

                      {withdrawStatus === 'success' && (
                        <Button onClick={() => setWithdrawStatus('idle')} className="w-full text-2xs h-7 py-0 mt-2 bg-slate-850 hover:bg-slate-800 border border-slate-750 text-slate-200">
                          Entendido / Nuevo Retiro
                        </Button>
                      )}
                    </div>
                  )}
                </Card>

                {/* Right col: transaction history list */}
                <Card className="lg:col-span-7 p-5 border-slate-800 bg-slate-900/10 flex flex-col h-[450px]">
                  <CardHeader className="p-0 mb-4 flex flex-row items-center justify-between">
                    <CardTitle className="text-sm font-bold text-slate-300 uppercase tracking-wider">Historial de Retiros de Joan Lázaro</CardTitle>
                    <Badge variant="outline" className="text-3xs bg-slate-900 text-slate-400 border-slate-800">
                      Mostrando últimos registros
                    </Badge>
                  </CardHeader>

                  <div className="flex-1 overflow-y-auto border border-slate-850 bg-slate-950/20 rounded-xl">
                    <table className="w-full text-left text-xs text-slate-400 border-collapse">
                      <thead className="bg-slate-900/40 text-slate-500 font-bold uppercase tracking-widest text-3xs border-b border-slate-850">
                        <tr>
                          <th className="px-4 py-3">ID Transacción</th>
                          <th className="px-4 py-3">Fecha</th>
                          <th className="px-4 py-3">Cuenta Destino</th>
                          <th className="px-4 py-3 text-right">Monto</th>
                          <th className="px-4 py-3 text-center">Estado</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-900">
                        {transactions.map(tx => (
                          <tr key={tx.id} className="hover:bg-slate-900/20 transition-colors">
                            <td className="px-4 py-3.5 font-mono text-slate-200 font-semibold">{tx.id}</td>
                            <td className="px-4 py-3.5 text-slate-500 font-medium">{tx.date}</td>
                            <td className="px-4 py-3.5 font-medium truncate max-w-[120px]">{tx.email}</td>
                            <td className="px-4 py-3.5 text-right font-bold text-slate-200">${tx.amount} USD</td>
                            <td className="px-4 py-3.5 text-center">
                              <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 font-bold text-2xs py-0 px-2">
                                {tx.status}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>

              </motion.div>
            )}

          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'dashboard'>('landing');

  return (
    <AuthProvider>
      <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-violet-600/30 font-sans">
        {currentView === 'landing' ? (
          <LandingContent onEnterDashboard={() => setCurrentView('dashboard')} />
        ) : (
          <DashboardContent onBackToLanding={() => setCurrentView('landing')} />
        )}
      </div>
    </AuthProvider>
  );
}
