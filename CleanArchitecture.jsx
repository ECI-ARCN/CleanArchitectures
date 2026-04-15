import React, { useState } from 'react';
import {
    ShieldCheck,
    Zap,
    Layers,
    Cpu,
    MessageSquare,
    ArrowRight,
    Box,
    Workflow,
    RefreshCcw,
    Compass,
    Lightbulb,
    Server,
    Database,
    Unplug,
    Target,
    ShieldAlert,
    FastForward,
    ChevronRight,
    CheckCircle2,
    TestTube2,
    Scale,
    Code2,
    Terminal,
    BookOpen,
    Link,
    Activity,
    Globe,
    Settings,
    Info // Se agregó el icono faltante
} from 'lucide-react';

const App = () => {
    // Hexagonal Diagram SVG
    const HexagonalDiagram = () => (
        <div className="w-full max-w-lg mx-auto py-6">
            <svg viewBox="0 0 500 450" className="w-full h-auto drop-shadow-2xl">
                {/* Layer 3: Infraestructura */}
                <polygon points="250,20 460,110 460,340 250,430 40,340 40,110" fill="#bae6fd" stroke="#0ea5e9" strokeWidth="2" />
                <text x="250" y="415" textAnchor="middle" className="font-bold text-xs fill-sky-900 uppercase tracking-widest">Infraestructura (Adaptadores)</text>

                {/* Layer 2: Aplicación */}
                <polygon points="250,90 390,150 390,300 250,360 110,300 110,150" fill="#fecaca" stroke="#f43f5e" strokeWidth="2" />
                <text x="250" y="345" textAnchor="middle" className="font-bold text-xs fill-rose-900 uppercase tracking-widest">Aplicación (Casos de Uso)</text>

                {/* Layer 1: Dominio */}
                <polygon points="250,150 330,185 330,265 250,300 170,265 170,185" fill="#fef08a" stroke="#eab308" strokeWidth="2" />
                <text x="250" y="240" textAnchor="middle" className="font-bold text-lg fill-yellow-900 uppercase tracking-tight">Dominio</text>

                {/* Labels Dominio */}
                <g className="text-[10px] fill-yellow-800 font-medium">
                    <text x="250" y="210" textAnchor="middle">Entidades</text>
                    <text x="250" y="222" textAnchor="middle">Eventos</text>
                    <text x="250" y="258" textAnchor="middle">Repositorios</text>
                    <text x="250" y="270" textAnchor="middle">Servicios</text>
                </g>

                <text x="250" y="175" textAnchor="middle" className="text-[11px] fill-rose-800 font-bold italic">Casos de uso</text>

                {/* Labels Adaptadores */}
                <g className="text-[9px] fill-sky-800 font-bold">
                    <text x="250" y="70" textAnchor="middle">Controladores</text>
                    <text x="380" y="170" textAnchor="middle" transform="rotate(25, 380, 170)">EntityManager</text>
                    <text x="380" y="290" textAnchor="middle" transform="rotate(-25, 380, 290)">MailAdapter</text>
                    <text x="120" y="290" textAnchor="middle" transform="rotate(25, 120, 290)">RestClient</text>
                    <text x="120" y="170" textAnchor="middle" transform="rotate(-25, 120, 170)">RabbitMQAdapter</text>
                </g>

                {/* Arrows & Connectivity */}
                <defs>
                    <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
                    </marker>
                </defs>

                <line x1="250" y1="50" x2="250" y2="10" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead)" />
                <text x="250" y="5" textAnchor="middle" className="text-[10px] fill-slate-500 font-bold">HTTP (REST/WEB)</text>

                <line x1="430" y1="130" x2="470" y2="110" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead)" />
                <text x="475" y="105" textAnchor="start" className="text-[10px] fill-slate-500 font-bold">SQL (DB)</text>

                <line x1="430" y1="330" x2="470" y2="350" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead)" />
                <text x="475" y="360" textAnchor="start" className="text-[10px] fill-slate-500 font-bold">SMTP (Mail)</text>

                <line x1="70" y1="130" x2="30" y2="110" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead)" />
                <text x="25" y="95" textAnchor="middle" className="text-[10px] fill-slate-500 font-bold">Message Broker</text>
            </svg>
        </div>
    );

    const codeSnippet = `// 1. CAPA DE DOMINIO (El Corazón)
namespace HexagonalApp.Domain {
    public class Order {
        public Guid Id { get; private set; }
        public decimal Amount { get; private set; }
        public Order(decimal amount) {
            if (amount <= 0) throw new Exception("Monto inválido");
            Id = Guid.NewGuid(); Amount = amount;
        }
    }
    // PUERTO: El dominio define la necesidad
    public interface IOrderRepository { void Save(Order order); }
}

// 2. CAPA DE APLICACIÓN (Casos de Uso)
namespace HexagonalApp.Application {
    public class CreateOrderUseCase {
        private readonly IOrderRepository _repository;
        public CreateOrderUseCase(IOrderRepository repo) => _repository = repo;
        
        public void Execute(decimal amount) {
            var order = new Order(amount); // Regla de Dominio
            _repository.Save(order);       // Invocación a Puerto
        }
    }
}

// 3. CAPA DE INFRAESTRUCTURA (Adaptadores)
namespace HexagonalApp.Infrastructure {
    public class SqlOrderAdapter : IOrderRepository {
        public void Save(Order o) => /* Persistencia real en SQL */;
    }
}`;

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-20">
            {/* Hero Section */}
            <header className="bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 text-white py-20 px-4 text-center shadow-2xl mb-12 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
                    <Globe size={400} className="absolute -top-20 -left-20" />
                </div>
                <div className="relative z-10">
                    <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">Arquitecturas Limpias Avanzadas</h1>
                    <div className="w-24 h-1.5 bg-indigo-500 mx-auto mb-6 rounded-full"></div>
                    <p className="text-indigo-100 max-w-3xl mx-auto text-lg md:text-xl font-medium leading-relaxed">
                        Principios de diseño para sistemas desacoplados, testables y resilientes al cambio tecnológico y de negocio.
                    </p>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-6 space-y-20">

                {/* Section 1: Foundations */}
                <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-3 flex items-center gap-4 mb-2">
                        <div className="p-3 bg-indigo-600 rounded-2xl text-white shadow-lg shadow-indigo-200">
                            <Compass size={28} />
                        </div>
                        <h2 className="text-3xl font-black text-slate-800 tracking-tight">1. Fundamentos Estratégicos</h2>
                    </div>

                    <div className="bg-white p-8 rounded-3xl shadow-xl border-t-8 border-indigo-500 transition-all hover:translate-y-[-4px]">
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <Lightbulb className="text-amber-500" /> Diseño Evolutivo
                        </h3>
                        <div className="space-y-6">
                            <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                                <span className="font-bold text-indigo-800 text-xs uppercase tracking-widest block mb-2">Arquitectura Intencional</span>
                                <p className="text-sm text-slate-600 leading-relaxed">
                                    Decisiones estratégicas (North Star) tomadas para asegurar atributos de calidad como escalabilidad y seguridad.
                                </p>
                            </div>
                            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100">
                                <span className="font-bold text-amber-800 text-xs uppercase tracking-widest block mb-2">Arquitectura Emergente</span>
                                <p className="text-sm text-slate-600 leading-relaxed">
                                    Diseño que surge del desarrollo ágil. Permite que la estructura evolucione según las necesidades reales del código.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-3xl shadow-xl border-t-8 border-rose-500 transition-all hover:translate-y-[-4px]">
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <Scale className="text-rose-500" /> Separación de Lógica
                        </h3>
                        <div className="space-y-6">
                            <div className="border-l-4 border-yellow-400 pl-4 py-1">
                                <span className="text-xs font-black text-yellow-700 uppercase tracking-widest">Capa de Dominio</span>
                                <p className="text-sm text-slate-600 mt-2">
                                    <strong>Independencia total:</strong> Contiene las reglas del negocio. No conoce bases de datos, APIs ni frameworks.
                                </p>
                            </div>
                            <div className="border-l-4 border-rose-400 pl-4 py-1">
                                <span className="text-xs font-black text-rose-700 uppercase tracking-widest">Capa de Aplicación</span>
                                <p className="text-sm text-slate-600 mt-2">
                                    <strong>Orquestación:</strong> Implementa los Casos de Uso. Coordina el flujo: entrada → validación → persistencia.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-2xl border-t-8 border-green-500 transition-all hover:translate-y-[-4px]">
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-green-400">
                            <TestTube2 /> Calidad y Testing
                        </h3>
                        <div className="space-y-6">
                            <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                                <div className="flex items-center gap-2 text-green-400 mb-2">
                                    <CheckCircle2 size={18} /> <span className="text-sm font-bold uppercase tracking-tighter">Unit Testing (Dominio/Aplicación)</span>
                                </div>
                                <p className="text-xs text-slate-400 leading-relaxed">
                                    Capa ideal para cobertura total. Tests ultrarrápidos que validan la lógica de negocio pura sin efectos secundarios.
                                </p>
                            </div>
                            <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                                <div className="flex items-center gap-2 text-blue-400 mb-2">
                                    <CheckCircle2 size={18} /> <span className="text-sm font-bold uppercase tracking-tighter">Integration Testing</span>
                                </div>
                                <p className="text-xs text-slate-400 leading-relaxed">
                                    Validación de Adaptadores. Asegura que la comunicación con sistemas externos (SQL, SMTP) sea correcta.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section 2: Hexagonal & Coding */}
                <section className="space-y-12">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-teal-600 rounded-2xl text-white shadow-lg shadow-teal-200">
                            <Layers size={28} />
                        </div>
                        <h2 className="text-3xl font-black text-slate-800 tracking-tight">2. Estructura Hexagonal (Ports & Adapters)</h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                        <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100 flex flex-col items-center">
                            <HexagonalDiagram />
                            <div className="mt-8 grid grid-cols-2 gap-4 w-full">
                                <div className="p-3 bg-sky-50 rounded-xl text-center border border-sky-100">
                                    <span className="text-[10px] font-black text-sky-700 uppercase flex items-center justify-center gap-1">
                                        <Info size={12} /> Driving (Entrada)
                                    </span>
                                    <p className="text-[9px] text-slate-500 mt-1">HTTP, UI, Tests, CLI</p>
                                </div>
                                <div className="p-3 bg-slate-50 rounded-xl text-center border border-slate-200">
                                    <span className="text-[10px] font-black text-slate-700 uppercase flex items-center justify-center gap-1">
                                        <Info size={12} /> Driven (Salida)
                                    </span>
                                    <p className="text-[9px] text-slate-500 mt-1">DBs, Mail, Message Broker</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col space-y-6">
                            <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl flex-grow">
                                <div className="bg-slate-800 px-6 py-4 flex items-center justify-between border-b border-slate-700">
                                    <div className="flex items-center gap-3">
                                        <div className="p-1.5 bg-indigo-500 rounded text-white"><Code2 size={16} /></div>
                                        <span className="text-slate-300 font-mono text-sm tracking-tight">Código C# (Clean Example)</span>
                                    </div>
                                    <Terminal size={14} className="text-slate-500" />
                                </div>
                                <div className="p-8 overflow-x-auto">
                                    <pre className="text-indigo-300 font-mono text-xs leading-relaxed">
                                        {codeSnippet}
                                    </pre>
                                </div>
                            </div>
                            <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
                                <h4 className="font-bold text-indigo-900 flex items-center gap-2 mb-2">
                                    <Info size={18} /> Inversión de Dependencia
                                </h4>
                                <p className="text-sm text-indigo-800 leading-relaxed">
                                    La capa de Aplicación depende de la interfaz <code className="bg-indigo-200/50 px-1 rounded">IOrderRepository</code> definida en el Dominio. Esto permite que el adaptador SQL sea un "detalle" intercambiable.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section 3: Distribution */}
                <section className="space-y-12">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-600 rounded-2xl text-white shadow-lg shadow-blue-200">
                            <Server size={28} />
                        </div>
                        <h2 className="text-3xl font-black text-slate-800 tracking-tight">3. Microservicios y Eventos</h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        <div className="lg:col-span-5 space-y-6">
                            <div className="bg-blue-600 text-white p-10 rounded-[3rem] shadow-xl relative overflow-hidden h-full flex flex-col justify-center">
                                <Activity className="absolute -bottom-10 -right-10 opacity-10 text-white" size={240} />
                                <h4 className="text-2xl font-black mb-6 tracking-tight">Principios de Microservicios</h4>
                                <div className="grid grid-cols-2 gap-4">
                                    {[
                                        { i: Target, t: "Responsabilidad Única", d: "Enfoque en una sola tarea." },
                                        { i: Database, t: "Datos Propios", d: "DB por servicio." },
                                        { i: Unplug, t: "Desacoplamiento", d: "Bounded Contexts." },
                                        { i: ShieldAlert, t: "Resiliencia", d: "Aislamiento de fallos." },
                                    ].map((item, idx) => {
                                        const Icon = item.i;
                                        return (
                                            <div key={idx} className="bg-white/10 p-4 rounded-2xl border border-white/20 backdrop-blur-md">
                                                <Icon size={20} className="text-blue-200 mb-2" />
                                                <div className="text-xs font-black uppercase tracking-tighter leading-tight mb-1">{item.t}</div>
                                                <div className="text-[10px] text-blue-100/70 leading-snug">{item.d}</div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-7 bg-orange-50 border-2 border-orange-100 rounded-[3rem] p-10 relative flex flex-col justify-between">
                            <div>
                                <div className="flex items-center justify-between mb-8">
                                    <h3 className="text-2xl font-black text-orange-900 flex items-center gap-3">
                                        <Zap className="text-orange-500" /> Arquitectura EDA
                                    </h3>
                                    <span className="bg-orange-200 text-orange-800 text-[10px] font-black px-4 py-1 rounded-full uppercase">Event Driven</span>
                                </div>

                                <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
                                    <div className="w-full md:w-1/3 bg-white p-6 rounded-3xl shadow-md border-2 border-orange-200 text-center">
                                        <Workflow size={24} className="mx-auto mb-2 text-orange-500" />
                                        <span className="font-black text-xs uppercase text-slate-400 block mb-1">Publisher</span>
                                        <div className="text-xs font-bold text-slate-700">"Orden Creada"</div>
                                    </div>

                                    <div className="w-full md:w-1/4 flex flex-col items-center">
                                        <div className="bg-slate-800 text-white p-6 rounded-2xl shadow-lg border-t-4 border-orange-500 w-full text-center">
                                            <MessageSquare size={20} className="mx-auto mb-2 text-orange-400" />
                                            <span className="text-[10px] font-mono font-bold tracking-tighter uppercase">Broker</span>
                                        </div>
                                    </div>

                                    <div className="w-full md:w-1/3 space-y-3">
                                        {['Inventario', 'Contabilidad', 'Notificaciones'].map((s, i) => (
                                            <div key={i} className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-3 text-xs font-bold text-slate-700">
                                                <div className="w-2 h-2 rounded-full bg-orange-400"></div> {s}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="p-4 bg-orange-100/50 rounded-2xl border border-orange-200 mt-auto text-xs text-orange-900 italic">
                                <strong>Desacoplamiento Temporal:</strong> El sistema es reactivo; los consumidores procesan la información a su propio ritmo sin bloquear al emisor.
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section 4: References */}
                <section className="bg-slate-100 border-2 border-slate-200 rounded-[3rem] p-12">
                    <h2 className="text-3xl font-black text-slate-800 flex items-center gap-4 mb-10">
                        <BookOpen className="text-slate-600" /> Referencias Bibliográficas
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <div className="space-y-4">
                            <h5 className="font-black text-xs text-slate-400 uppercase tracking-widest border-b border-slate-300 pb-2">Arquitectura Limpia</h5>
                            <ul className="text-xs space-y-3 text-slate-600 font-medium">
                                <li className="flex gap-2">
                                    <ChevronRight size={14} className="text-indigo-500 shrink-0 mt-0.5" />
                                    <a
                                        href="https://www.oreilly.com/library/view/clean-architecture-a/9780134494272/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group hover:text-indigo-700 transition-colors"
                                    >
                                        <strong className="group-hover:underline">Clean Architecture</strong>
                                        <br />
                                        <span className="text-slate-400">Robert C. Martin (2017)</span>
                                        <span className="ml-1 inline-block opacity-0 group-hover:opacity-100 transition-opacity"><ArrowRight size={10} className="inline text-indigo-500" /></span>
                                    </a>
                                </li>
                                <li className="flex gap-2">
                                    <ChevronRight size={14} className="text-indigo-500 shrink-0 mt-0.5" />
                                    <a
                                        href="https://alistair.cockburn.us/hexagonal-architecture/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group hover:text-indigo-700 transition-colors"
                                    >
                                        <strong className="group-hover:underline">Hexagonal Architecture</strong>
                                        <br />
                                        <span className="text-slate-400">Alistair Cockburn (2005)</span>
                                        <span className="ml-1 inline-block opacity-0 group-hover:opacity-100 transition-opacity"><ArrowRight size={10} className="inline text-indigo-500" /></span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div className="space-y-4">
                            <h5 className="font-black text-xs text-slate-400 uppercase tracking-widest border-b border-slate-300 pb-2">Dominios y Diseño</h5>
                            <ul className="text-xs space-y-3 text-slate-600 font-medium">
                                <li className="flex gap-2">
                                    <ChevronRight size={14} className="text-yellow-500 shrink-0 mt-0.5" />
                                    <a
                                        href="https://www.oreilly.com/library/view/domain-driven-design-tackling/0321125215/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group hover:text-yellow-700 transition-colors"
                                    >
                                        <strong className="group-hover:underline">Domain-Driven Design</strong>
                                        <br />
                                        <span className="text-slate-400">Eric Evans (2003)</span>
                                        <span className="ml-1 inline-block opacity-0 group-hover:opacity-100 transition-opacity"><ArrowRight size={10} className="inline text-yellow-500" /></span>
                                    </a>
                                </li>
                                <li className="flex gap-2">
                                    <ChevronRight size={14} className="text-yellow-500 shrink-0 mt-0.5" />
                                    <a
                                        href="https://www.oreilly.com/library/view/implementing-domain-driven-design/9780133039900/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group hover:text-yellow-700 transition-colors"
                                    >
                                        <strong className="group-hover:underline">Implementing DDD</strong>
                                        <br />
                                        <span className="text-slate-400">Vaughn Vernon (2013)</span>
                                        <span className="ml-1 inline-block opacity-0 group-hover:opacity-100 transition-opacity"><ArrowRight size={10} className="inline text-yellow-500" /></span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div className="space-y-4">
                            <h5 className="font-black text-xs text-slate-400 uppercase tracking-widest border-b border-slate-300 pb-2">Sistemas Distribuidos</h5>
                            <ul className="text-xs space-y-3 text-slate-600 font-medium">
                                <li className="flex gap-2">
                                    <ChevronRight size={14} className="text-blue-500 shrink-0 mt-0.5" />
                                    <a
                                        href="https://www.oreilly.com/library/view/building-microservices-2nd/9781492034018/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group hover:text-blue-700 transition-colors"
                                    >
                                        <strong className="group-hover:underline">Building Microservices</strong>
                                        <br />
                                        <span className="text-slate-400">Sam Newman (2015)</span>
                                        <span className="ml-1 inline-block opacity-0 group-hover:opacity-100 transition-opacity"><ArrowRight size={10} className="inline text-blue-500" /></span>
                                    </a>
                                </li>
                                <li className="flex gap-2">
                                    <ChevronRight size={14} className="text-blue-500 shrink-0 mt-0.5" />
                                    <a
                                        href="https://www.oreilly.com/library/view/designing-data-intensive-applications/9781491903063/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group hover:text-blue-700 transition-colors"
                                    >
                                        <strong className="group-hover:underline">Designing Data-Intensive Apps</strong>
                                        <br />
                                        <span className="text-slate-400">Martin Kleppmann (2017)</span>
                                        <span className="ml-1 inline-block opacity-0 group-hover:opacity-100 transition-opacity"><ArrowRight size={10} className="inline text-blue-500" /></span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div className="space-y-4">
                            <h5 className="font-black text-xs text-slate-400 uppercase tracking-widest border-b border-slate-300 pb-2">Patrones Empresariales</h5>
                            <ul className="text-xs space-y-3 text-slate-600 font-medium">
                                <li className="flex gap-2">
                                    <ChevronRight size={14} className="text-orange-500 shrink-0 mt-0.5" />
                                    <a
                                        href="https://www.oreilly.com/library/view/patterns-of-enterprise/0321127420/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group hover:text-orange-700 transition-colors"
                                    >
                                        <strong className="group-hover:underline">Patterns of Enterprise App Arch</strong>
                                        <br />
                                        <span className="text-slate-400">Martin Fowler (2002)</span>
                                        <span className="ml-1 inline-block opacity-0 group-hover:opacity-100 transition-opacity"><ArrowRight size={10} className="inline text-orange-500" /></span>
                                    </a>
                                </li>
                                <li className="flex gap-2">
                                    <ChevronRight size={14} className="text-orange-500 shrink-0 mt-0.5" />
                                    <a
                                        href="https://www.oreilly.com/library/view/microservices-patterns/9781617294549/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group hover:text-orange-700 transition-colors"
                                    >
                                        <strong className="group-hover:underline">Microservices Patterns</strong>
                                        <br />
                                        <span className="text-slate-400">Chris Richardson (2018)</span>
                                        <span className="ml-1 inline-block opacity-0 group-hover:opacity-100 transition-opacity"><ArrowRight size={10} className="inline text-orange-500" /></span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="mt-12 flex justify-center">
                        <div className="inline-flex items-center gap-3 text-[10px] font-black text-slate-500 bg-white px-6 py-3 rounded-full border border-slate-200 shadow-sm uppercase tracking-widest">
                            <Link size={14} /> Guía técnica para Arquitectos de Software Modernos
                        </div>
                    </div>
                </section>
            </div>

            <footer className="max-w-7xl mx-auto mt-20 text-center text-slate-400 text-[10px] uppercase tracking-[0.3em] border-t border-slate-200 pt-12 px-6">
                <p>Desarrollado como recurso educativo para la comunidad de ingeniería de software</p>
            </footer>
        </div>
    );
};

export default App;