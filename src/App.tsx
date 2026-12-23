import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Star,
  ArrowRight,
  Zap,
  TrendingUp,
  BookOpen,
  Gift,
  Mail,
  CheckCircle,
  ExternalLink,
  Menu,
  X,
  DollarSign,
  Target,
  Award,
  Clock,
  Users,
  ChevronRight,
  Heart,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';

// ==================== HEADER ====================
function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">MonetizaHub</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#productos" className="text-gray-600 hover:text-indigo-600 transition font-medium">Productos</a>
            <a href="#recursos" className="text-gray-600 hover:text-indigo-600 transition font-medium">Recursos</a>
            <a href="#blog" className="text-gray-600 hover:text-indigo-600 transition font-medium">Blog</a>
            <a href="#newsletter" className="text-gray-600 hover:text-indigo-600 transition font-medium">Newsletter</a>
            <a href="#premium" className="bg-indigo-600 text-white px-5 py-2 rounded-full hover:bg-indigo-700 transition font-medium">
              Premium ✨
            </a>
          </nav>

          <button
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-t px-4 py-4 space-y-3"
        >
          <a href="#productos" className="block text-gray-600 hover:text-indigo-600 py-2">Productos</a>
          <a href="#recursos" className="block text-gray-600 hover:text-indigo-600 py-2">Recursos</a>
          <a href="#blog" className="block text-gray-600 hover:text-indigo-600 py-2">Blog</a>
          <a href="#newsletter" className="block text-gray-600 hover:text-indigo-600 py-2">Newsletter</a>
          <a href="#premium" className="block bg-indigo-600 text-white px-5 py-2 rounded-full text-center">Premium ✨</a>
        </motion.div>
      )}
    </header>
  );
}

// ==================== HERO ====================
function Hero() {
  return (
    <section className="gradient-hero pt-24 pb-20 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-400 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-yellow-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              +10,000 personas ya monetizan con nosotros
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6"
          >
            Transforma tu conocimiento en{' '}
            <span className="gradient-text">ingresos reales</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-indigo-100 mb-10 max-w-2xl mx-auto"
          >
            Descubre las mejores herramientas, cursos y recursos para crear fuentes de ingreso online. 
            Guías probadas, herramientas recomendadas y estrategias que funcionan.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="#premium"
              className="bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg hover:shadow-yellow-400/30 transition-all flex items-center justify-center gap-2"
            >
              Empezar Ahora <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#productos"
              className="bg-white/10 backdrop-blur-sm text-white border border-white/20 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center gap-2"
            >
              Ver Productos <ShoppingBag className="w-5 h-5" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 flex flex-wrap justify-center gap-8 text-indigo-200"
          >
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span>Sin experiencia previa</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span>Resultados en 30 días</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span>Soporte incluido</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ==================== STATS ====================
function Stats() {
  const stats = [
    { icon: Users, value: '10,000+', label: 'Usuarios activos' },
    { icon: DollarSign, value: '$2.5M+', label: 'Generados por usuarios' },
    { icon: Award, value: '50+', label: 'Herramientas curadas' },
    { icon: Clock, value: '24/7', label: 'Soporte disponible' },
  ];

  return (
    <section className="py-12 bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <stat.icon className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
              <div className="text-2xl sm:text-3xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== AD BANNER ====================
function AdBanner() {
  return (
    <section className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="ad-banner rounded-xl p-6 text-center border border-yellow-200 relative overflow-hidden">
          <span className="absolute top-2 right-3 text-xs text-yellow-700/60 font-medium">Publicidad</span>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-900 text-lg">🚀 Plataforma #1 de Inversiones</p>
                <p className="text-gray-600 text-sm">Abre tu cuenta gratis y recibe $50 de bienvenida</p>
              </div>
            </div>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700 transition whitespace-nowrap">
              Registrarse Gratis →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==================== PRODUCTOS RECOMENDADOS (AFILIADOS) ====================
function AffiliateProducts() {
  const products = [
    {
      name: 'Curso Completo de Marketing Digital',
      description: 'Aprende SEO, SEM, Social Media y Email Marketing desde cero hasta avanzado.',
      price: '$47',
      originalPrice: '$197',
      rating: 4.9,
      reviews: 2340,
      badge: 'Más vendido',
      category: 'Marketing',
      link: '#',
    },
    {
      name: 'Pack de Plantillas para Redes Sociales',
      description: '+500 plantillas editables en Canva para Instagram, TikTok y más.',
      price: '$27',
      originalPrice: '$97',
      rating: 4.8,
      reviews: 1856,
      badge: 'Oferta limitada',
      category: 'Diseño',
      link: '#',
    },
    {
      name: 'Herramienta de Email Marketing Pro',
      description: 'Envía emails ilimitados, automatiza campañas y aumenta tus ventas.',
      price: '$19/mes',
      originalPrice: '$49/mes',
      rating: 4.7,
      reviews: 3210,
      badge: 'Recomendado',
      category: 'Herramienta',
      link: '#',
    },
    {
      name: 'Masterclass de E-commerce',
      description: 'Crea tu tienda online y vende productos digitales o físicos con éxito.',
      price: '$67',
      originalPrice: '$297',
      rating: 4.9,
      reviews: 1420,
      badge: 'Nuevo',
      category: 'Negocios',
      link: '#',
    },
    {
      name: 'Suite de IA para Creadores',
      description: 'Genera contenido, imágenes y copy con inteligencia artificial en segundos.',
      price: '$29/mes',
      originalPrice: '$79/mes',
      rating: 4.8,
      reviews: 4500,
      badge: 'Trending',
      category: 'IA',
      link: '#',
    },
    {
      name: 'Comunidad Premium de Emprendedores',
      description: 'Networking, mentorías semanales y recursos exclusivos para crecer tu negocio.',
      price: '$37/mes',
      originalPrice: '$97/mes',
      rating: 4.9,
      reviews: 890,
      badge: 'Exclusivo',
      category: 'Comunidad',
      link: '#',
    },
  ];

  return (
    <section id="productos" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <Star className="w-4 h-4" /> Recomendados
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Productos y Herramientas que Recomendamos
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Solo promovemos productos que usamos y amamos. Cada compra nos ayuda a seguir creando contenido gratuito.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 card-hover border border-gray-100 relative"
            >
              <span className="absolute top-4 right-4 bg-indigo-600 text-white text-xs px-3 py-1 rounded-full font-medium">
                {product.badge}
              </span>
              <span className="inline-block bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full font-medium mb-4">
                {product.category}
              </span>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{product.name}</h3>
              <p className="text-gray-500 text-sm mb-4">{product.description}</p>

              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <span className="text-sm text-gray-500">
                  {product.rating} ({product.reviews.toLocaleString()})
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <span className="text-2xl font-bold text-indigo-600">{product.price}</span>
                  <span className="text-sm text-gray-400 line-through ml-2">{product.originalPrice}</span>
                </div>
                <a
                  href={product.link}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition flex items-center gap-1"
                >
                  Ver Oferta <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-xs text-gray-400 mt-8">
          * Algunos enlaces son de afiliados. Si compras a través de ellos, recibimos una comisión sin costo adicional para ti.
        </p>
      </div>
    </section>
  );
}

// ==================== RECURSOS GRATUITOS ====================
function FreeResources() {
  const resources = [
    {
      icon: BookOpen,
      title: 'Guía: 10 Formas de Monetizar tu Blog',
      description: 'Descarga gratis nuestra guía con las mejores estrategias probadas.',
      cta: 'Descargar PDF',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Target,
      title: 'Checklist: Lanza tu Negocio Online',
      description: '50 pasos esenciales para empezar tu negocio digital desde cero.',
      cta: 'Obtener Checklist',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Gift,
      title: 'Kit de Herramientas Gratuitas',
      description: 'Las 25 mejores herramientas gratuitas para emprendedores digitales.',
      cta: 'Ver Herramientas',
      color: 'from-green-500 to-emerald-500',
    },
  ];

  return (
    <section id="recursos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <Gift className="w-4 h-4" /> 100% Gratis
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Recursos Gratuitos para Empezar
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Descarga nuestras guías y herramientas sin costo. Deja tu email y te los enviamos al instante.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {resources.map((resource, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="text-center p-8 rounded-2xl bg-gray-50 border border-gray-100 card-hover"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${resource.color} rounded-2xl flex items-center justify-center mx-auto mb-6`}>
                <resource.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{resource.title}</h3>
              <p className="text-gray-500 mb-6">{resource.description}</p>
              <button className="text-indigo-600 font-semibold hover:text-indigo-700 transition flex items-center gap-1 mx-auto">
                {resource.cta} <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== NEWSLETTER ====================
function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
    }
  };

  return (
    <section id="newsletter" className="py-20 bg-gradient-to-br from-indigo-600 to-purple-700 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-yellow-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-pink-400 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Mail className="w-12 h-12 text-yellow-300 mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Únete a +10,000 emprendedores
          </h2>
          <p className="text-lg text-indigo-100 mb-8 max-w-xl mx-auto">
            Recibe cada semana las mejores estrategias, herramientas y oportunidades para monetizar online. 
            <strong className="text-yellow-300"> 100% gratis, sin spam.</strong>
          </p>

          {subscribed ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-md mx-auto"
            >
              <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">¡Bienvenido/a!</h3>
              <p className="text-indigo-100">Revisa tu email para confirmar la suscripción y recibir tu regalo de bienvenida 🎁</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                className="flex-1 px-6 py-4 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-indigo-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-lg"
                required
              />
              <button
                type="submit"
                className="bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg hover:shadow-yellow-400/30 transition-all whitespace-nowrap"
              >
                Suscribirme 🚀
              </button>
            </form>
          )}

          <p className="text-indigo-200 text-sm mt-4">
            🔒 Tu información está segura. Puedes darte de baja en cualquier momento.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// ==================== BLOG ====================
function BlogSection() {
  const posts = [
    {
      title: 'Cómo Ganar $1,000/mes con un Blog en 2024',
      excerpt: 'La guía definitiva para crear un blog rentable desde cero. Incluye estrategia de contenido, SEO y monetización.',
      date: '15 Dic 2024',
      readTime: '8 min',
      category: 'Blog',
    },
    {
      title: 'Las 5 Mejores Plataformas de Afiliados para Principiantes',
      excerpt: 'Compara comisiones, productos y facilidad de uso de las principales redes de afiliados del mercado.',
      date: '12 Dic 2024',
      readTime: '6 min',
      category: 'Afiliados',
    },
    {
      title: 'Crear y Vender Cursos Online: Guía Completa',
      excerpt: 'Todo lo que necesitas saber para crear un curso online exitoso: plataforma, pricing, marketing y ventas.',
      date: '10 Dic 2024',
      readTime: '12 min',
      category: 'Cursos',
    },
  ];

  return (
    <section id="blog" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <BookOpen className="w-4 h-4" /> Blog
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Últimos Artículos
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Contenido gratuito con estrategias probadas para monetizar tu presencia online.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden card-hover border border-gray-100"
            >
              <div className={`h-48 bg-gradient-to-br ${
                i === 0 ? 'from-indigo-400 to-purple-500' :
                i === 1 ? 'from-green-400 to-teal-500' :
                'from-orange-400 to-red-500'
              } flex items-center justify-center`}>
                <BookOpen className="w-16 h-16 text-white/50" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-indigo-100 text-indigo-700 text-xs px-2.5 py-1 rounded-full font-medium">
                    {post.category}
                  </span>
                  <span className="text-xs text-gray-400">{post.readTime} lectura</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">{post.title}</h3>
                <p className="text-gray-500 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">{post.date}</span>
                  <button className="text-indigo-600 font-medium text-sm hover:text-indigo-700 flex items-center gap-1">
                    Leer más <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== PREMIUM ====================
function PremiumSection() {
  const plans = [
    {
      name: 'Básico',
      price: '$9',
      period: '/mes',
      features: [
        'Acceso a guías básicas',
        'Newsletter semanal',
        'Comunidad general',
        '1 recurso gratuito/mes',
      ],
      cta: 'Empezar Gratis',
      popular: false,
    },
    {
      name: 'Pro',
      price: '$29',
      period: '/mes',
      features: [
        'Todo del plan Básico',
        'Cursos completos ilimitados',
        'Mentorías grupales semanales',
        'Recursos premium exclusivos',
        'Acceso anticipado a nuevos productos',
        'Descuentos exclusivos en herramientas',
      ],
      cta: 'Hacerse Pro',
      popular: true,
    },
    {
      name: 'Business',
      price: '$79',
      period: '/mes',
      features: [
        'Todo del plan Pro',
        'Mentoría 1-a-1 mensual',
        'Auditoría de tu negocio',
        'Acceso a masterminds privados',
        'Networking con emprendedores top',
        'Soporte prioritario 24/7',
      ],
      cta: 'Contactar Ventas',
      popular: false,
    },
  ];

  return (
    <section id="premium" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4 pulse-badge">
            <Sparkles className="w-4 h-4" /> Premium
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Acelera tus Resultados con Premium
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Acceso ilimitado a cursos, mentorías y recursos exclusivos para crecer más rápido.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`rounded-2xl p-8 ${
                plan.popular
                  ? 'bg-gradient-to-br from-indigo-600 to-purple-700 text-white relative scale-105 shadow-xl'
                  : 'bg-gray-50 border border-gray-200'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 text-xs px-4 py-1 rounded-full font-bold">
                  MÁS POPULAR
                </span>
              )}
              <h3 className={`text-xl font-bold mb-2 ${plan.popular ? 'text-white' : 'text-gray-900'}`}>
                {plan.name}
              </h3>
              <div className="mb-6">
                <span className={`text-4xl font-extrabold ${plan.popular ? 'text-white' : 'text-gray-900'}`}>
                  {plan.price}
                </span>
                <span className={plan.popular ? 'text-indigo-200' : 'text-gray-500'}>{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-2">
                    <CheckCircle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${plan.popular ? 'text-yellow-300' : 'text-green-500'}`} />
                    <span className={plan.popular ? 'text-indigo-100' : 'text-gray-600'}>{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 rounded-xl font-bold transition ${
                  plan.popular
                    ? 'bg-white text-indigo-600 hover:bg-indigo-50'
                    : 'bg-indigo-600 text-white hover:bg-indigo-700'
                }`}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== TESTIMONIOS ====================
function Testimonials() {
  const testimonials = [
    {
      name: 'María García',
      role: 'Blogger de Viajes',
      text: 'Gracias a las herramientas recomendadas, pasé de $0 a $3,000/mes en mi blog en solo 6 meses.',
      avatar: '👩‍💼',
    },
    {
      name: 'Carlos Rodríguez',
      role: 'Creador de Cursos',
      text: 'La comunidad premium me dio la claridad y el apoyo que necesitaba para lanzar mi primer curso.',
      avatar: '👨‍💻',
    },
    {
      name: 'Ana Martínez',
      role: 'Freelancer',
      text: 'Los recursos gratuitos me ayudaron a entender el marketing digital. Ahora facturo $5,000/mes.',
      avatar: '👩‍🎨',
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Lo que dicen nuestros usuarios
          </h2>
          <p className="text-lg text-gray-600">Miles de personas ya están monetizando con nuestra ayuda.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-8 border border-gray-100"
            >
              <div className="flex mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic">"{testimonial.text}"</p>
              <div className="flex items-center gap-3">
                <span className="text-3xl">{testimonial.avatar}</span>
                <div>
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== SECOND AD BANNER ====================
function AdBanner2() {
  return (
    <section className="py-6 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-6 text-center border border-emerald-200 relative">
          <span className="absolute top-2 right-3 text-xs text-emerald-700/60 font-medium">Publicidad</span>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-900 text-lg">💰 Hosting Web Premium - 70% OFF</p>
                <p className="text-gray-600 text-sm">El hosting más rápido para tu blog o tienda online</p>
              </div>
            </div>
            <button className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-emerald-700 transition whitespace-nowrap">
              Ver Oferta →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==================== FOOTER ====================
function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">MonetizaHub</span>
            </div>
            <p className="text-sm text-gray-400">
              Tu plataforma de confianza para aprender a monetizar tu conocimiento y crear ingresos online.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Recursos</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">Blog</a></li>
              <li><a href="#" className="hover:text-white transition">Guías Gratuitas</a></li>
              <li><a href="#" className="hover:text-white transition">Herramientas</a></li>
              <li><a href="#" className="hover:text-white transition">Podcast</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Productos</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">Cursos</a></li>
              <li><a href="#" className="hover:text-white transition">Membresía Pro</a></li>
              <li><a href="#" className="hover:text-white transition">Plantillas</a></li>
              <li><a href="#" className="hover:text-white transition">Afiliados</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">Política de Privacidad</a></li>
              <li><a href="#" className="hover:text-white transition">Términos de Uso</a></li>
              <li><a href="#" className="hover:text-white transition">Aviso de Afiliados</a></li>
              <li><a href="#" className="hover:text-white transition">Cookies</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © 2024 MonetizaHub. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-gray-400 hover:text-white transition">
              <Heart className="w-5 h-5" />
            </a>
            <p className="text-xs text-gray-500">
              Algunos enlaces son de afiliados. Esto nos ayuda a mantener el contenido gratuito.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ==================== APP ====================
export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Stats />
      <AdBanner />
      <AffiliateProducts />
      <FreeResources />
      <AdBanner2 />
      <BlogSection />
      <Testimonials />
      <Newsletter />
      <PremiumSection />
      <Footer />
    </div>
  );
}
