import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { Calendar, Users, DollarSign, Share2, Scissors, ArrowRight } from "lucide-react";
import { useLocation } from "wouter";

export default function Home() {
  const { user, loading, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="animate-spin">
          <Scissors className="w-12 h-12 text-blue-500" />
        </div>
      </div>
    );
  }

  if (isAuthenticated) {
    setLocation("/dashboard");
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
              <Scissors className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white">{APP_TITLE}</span>
          </div>
          <a href={getLoginUrl()} className="text-slate-300 hover:text-white transition-colors">
            Giriş Yap
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight">
              Kuaför Salonları İçin
	              <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent"> Akıllı Yönetim Sistemi</span>
            </h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
	              KesKes, kuaför salonlarının randevu, müşteri ilişkileri ve finansal takibini tek bir platformda birleştiren, yapay zeka destekli bir yönetim çözümüdür. İşletmenizi bir üst seviyeye taşıyın.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={getLoginUrl()}>
                <Button size="lg" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white">
                  Başlayın <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </a>
	              <a href="/pricing">
	                <Button size="lg" variant="outline" className="w-full sm:w-auto border-slate-600 text-white hover:bg-slate-800">
	                  Fiyatlandırma
	                </Button>
	              </a>
            </div>
          </div>

          {/* Feature Cards Preview */}
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            <Card className="bg-slate-800 border-slate-700 hover:border-blue-500 transition-colors">
              <CardHeader className="pb-2 md:pb-3">
                <Calendar className="w-6 md:w-8 h-6 md:h-8 text-blue-400 mb-2" />
                <CardTitle className="text-white text-xs md:text-sm">Randevu</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-400 text-xs">Günlük randevuları kolayca yönetin</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700 hover:border-blue-500 transition-colors">
              <CardHeader className="pb-2 md:pb-3">
                <Users className="w-6 md:w-8 h-6 md:h-8 text-green-400 mb-2" />
                <CardTitle className="text-white text-xs md:text-sm">Müşteriler</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-400 text-xs">Müşteri geçmişini takip edin</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700 hover:border-blue-500 transition-colors">
              <CardHeader className="pb-2 md:pb-3">
                <DollarSign className="w-6 md:w-8 h-6 md:h-8 text-yellow-400 mb-2" />
                <CardTitle className="text-white text-xs md:text-sm">Kasa</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-400 text-xs">Nakit ve ödemeleri yönetin</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700 hover:border-blue-500 transition-colors">
              <CardHeader className="pb-2 md:pb-3">
                <Share2 className="w-6 md:w-8 h-6 md:h-8 text-purple-400 mb-2" />
                <CardTitle className="text-white text-xs md:text-sm">Paylaşım</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-400 text-xs">WhatsApp ile link gönder</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-slate-800/50 border-y border-slate-700 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-8 md:mb-12 text-center">Neden KesKes?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                icon: Calendar,
                title: "Hızlı Randevu Alma",
	                description: "Müşterileriniz için zahmetsiz randevu deneyimi. Randevular otomatik onaylanır ve kuaförün takviminde anında görünür.",
              },
              {
                icon: DollarSign,
                title: "Kasa Yönetimi",
                description: "Nakit, IBAN ve borçları tek yerden takip edin. Gün sonu otomatik raporlar alın.",
              },
              {
                icon: Users,
                title: "Müşteri Takibi",
                description: "Her müşterinin geçmişini, toplam harcamasını ve borçlarını kaydedin.",
              },
              {
                icon: Share2,
                title: "WhatsApp Entegrasyonu",
                description: "Müşterilere randevu linkini WhatsApp ile gönderin. Otomatik hatırlatmalar alın.",
              },
              {
                icon: Scissors,
                title: "Hizmet Yönetimi",
                description: "Hizmet türlerini, sürelerini ve fiyatlarını özelleştirin.",
              },
              {
                icon: ArrowRight,
	                title: "Detaylı Finansal Raporlama",
	                description: "Gelir, gider, komisyon ve kasa farkı raporlarını anlık takip edin. Ay sonu raporlarını PDF olarak indirin.",
              },
            ].map((feature, idx) => (
              <Card key={idx} className="bg-slate-700/50 border-slate-600 hover:border-blue-500 transition-all hover:shadow-lg hover:shadow-blue-500/10">
                <CardHeader>
                  <feature.icon className="w-6 md:w-8 h-6 md:h-8 text-blue-400 mb-3" />
                  <CardTitle className="text-white text-sm md:text-base">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300 text-xs md:text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 md:p-12 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 md:mb-6">Salonunuzu Dijitalleştirin</h2>
          <p className="text-sm sm:text-base md:text-xl text-blue-100 mb-6 md:mb-8 max-w-2xl mx-auto">
            KesKes ile randevu yönetimi, müşteri takibi ve kasa işlemleri artık çok daha kolay. Hemen başlayın!
          </p>
          <a href={getLoginUrl()}>
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 font-semibold text-sm md:text-base">
              Ücretsiz Dene <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700 bg-slate-900/50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <Scissors className="w-5 h-5 text-blue-400" />
              <span className="text-slate-300">{APP_TITLE}</span>
            </div>
            <p className="text-slate-400 text-sm">© 2025 KesKes. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
