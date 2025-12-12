import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import {
  BookOpen,
  Zap,
  Users,
  Brain,
  MessageSquare,
  Layers,
  TrendingUp,
  ArrowRight,
  CheckCircle,
  Sparkles,
  BarChart3,
  Mic,
} from "lucide-react";

export default function Index() {
  const features = [
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Kimlik ve Güvenlik",
      description: "Güvenli kayıt, giriş ve doğrulama sistemi. JWT Refresh Token ile 1 yıl boyunca oturum yönetimi.",
      titleEn: "Authentication",
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Akıllı Onboarding",
      description: "Profil sihirbazı ile okuma hedefleri, favori türler ve günlük hedef ayarlama.",
      titleEn: "Smart Onboarding",
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Kütüphane Yönetimi",
      description: "3 akıllı raf: Şu an okuyorum, Okuyacaklarım, Bitenler. Google Books API ile kitap arama.",
      titleEn: "Library Management",
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Planlama ve Takip",
      description: "Günlük hedef sistemi, tahmini bitiş hesaplayıcısı, ilerleme çubuğu ve seri takibi.",
      titleEn: "Planner & Tracking",
    },
    {
      icon: <Mic className="w-6 h-6" />,
      title: "Aktif Okuma Stüdyosu",
      description: "Sesli notlar, görsel kanıt, metin notları ve zaman tüneli ile okuma deneyimi.",
      titleEn: "Reading Mode",
    },
    {
      icon: <Layers className="w-6 h-6" />,
      title: "Sınıf ve Eğitim Modülü",
      description: "Öğretmen ve öğrenci rolleri, sınıf oluşturma, ödev takibi ve risk analizi.",
      titleEn: "Classroom",
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Sosyal Etkileşim",
      description: "Her kitap için tartışma alanları, profil paylaşımı ve gizlilik kontrolleri.",
      titleEn: "Social",
    },
    {
      icon: <Brain className="w-6 h-6" />,
      title: "AI Öneri Motoru",
      description: '"Bunu sevdiysen şunu da sevebilirsin" - Akıllı kitap önerileri sistemi.',
      titleEn: "AI Recommendations",
    },
  ];

  return (
    <Layout hideNav={true}>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-background to-background">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 right-20 w-72 h-72 bg-primary rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-72 h-72 bg-secondary rounded-full blur-3xl" />
        </div>

        <div className="relative container max-w-7xl mx-auto px-4 py-20 md:py-32">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 animate-fade-in">
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                <Zap className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">Intelligent Reading Platform</span>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                📚 Okuma Alışkanlıklarınızı{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Dönüştürün
                </span>
              </h1>

              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                BookMedia, akıllı okuma hedefleri, AI önerileri ve sosyal etkileşim ile okuma yolculuğunuzu kişiselleştirir. Web ve mobil de mükemmel deneyim.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link
                  to="/onboarding"
                  className="inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
                >
                  Başla
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <button className="inline-flex items-center justify-center px-8 py-3 border border-primary/20 text-foreground rounded-lg font-semibold hover:bg-primary/5 transition-colors">
                  Demo İzle
                </button>
              </div>

              <div className="flex flex-col sm:flex-row gap-8">
                {[
                  { label: "100K+ Kullanıcı", icon: "👥" },
                  { label: "50K+ Kitap", icon: "📖" },
                  { label: "4.8★ Rating", icon: "⭐" },
                ].map((stat) => (
                  <div key={stat.label} className="flex items-center gap-3">
                    <span className="text-2xl">{stat.icon}</span>
                    <div>
                      <p className="font-semibold">{stat.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 animate-slide-in-right">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-2xl" />
                <div className="relative bg-gradient-to-br from-primary to-accent rounded-3xl p-1 shadow-2xl">
                  <div className="bg-background rounded-3xl p-8 space-y-4">
                    <div className="h-12 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg" />
                    <div className="space-y-3">
                      <div className="h-3 bg-primary/10 rounded w-3/4" />
                      <div className="h-3 bg-primary/10 rounded" />
                      <div className="h-3 bg-primary/10 rounded w-5/6" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-32 border-t border-border">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Tüm İhtiyacınız İçin{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                8 Güçlü Özellik
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              BookMedia, okuma yolculuğunuzu kolaylaştırmak için tasarlanan kapsamlı bir platformdur.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative bg-card border border-border rounded-2xl p-6 hover:border-primary/50 hover:shadow-lg transition-all duration-300 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent p-2 mb-4 text-white group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Benefits Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-primary/5 to-accent/5">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: "🎯",
                title: "Kişiselleştirilmiş Hedefler",
                description:
                  "Okuma alışkanlığınıza göre akıllı hedefler ve tahmin edilen bitiş tarihleri.",
              },
              {
                icon: "🚀",
                title: "Motivasyon ve Streakler",
                description:
                  "Seri takibi ve rozetler ile okuma motivasyonunuzu canlı tutun.",
              },
              {
                icon: "👥",
                title: "Sosyal ve İşbirlikçi",
                description:
                  "Öğretmenler, öğrenciler ve okuyucular bir araya gelsin, tartış ve paylaş.",
              },
            ].map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 border-t border-border">
        <div className="container max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Okuma Alışkanlığınız Değişmeye Hazır Mı?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            BookMedia ile bugün başlayın ve akıllı okuma deneyiminin gücünü keşfedin.
          </p>
          <Link
            to="/onboarding"
            className="inline-flex items-center justify-center px-12 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-lg font-semibold text-lg hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            Şimdi Başla
            <ArrowRight className="w-6 h-6 ml-2" />
          </Link>
        </div>
      </section>

      {/* Header */}
      <div className="border-t border-border">
        <div className="container max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl">
            <div className="bg-gradient-to-br from-primary to-accent rounded-lg p-2">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span>BookMedia</span>
          </Link>
        </div>
      </div>
    </Layout>
  );
}
