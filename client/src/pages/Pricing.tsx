import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, X, Zap } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Pricing() {
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<"free" | "premium">("free");

  const handleStartTrial = async () => {
    setIsLoading(true);
    try {
      // Stripe checkout sayfasına yönlendir
      // Gerçekte: window.location.href = '/api/stripe/checkout-session'
      toast.success("Ücretsiz deneme başlatıldı! 30 gün boyunca tüm özellikleri kullanabilirsiniz.");
      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 1500);
    } catch (error) {
      toast.error("Bir hata oluştu. Lütfen tekrar deneyin.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubscribe = async () => {
    setIsLoading(true);
    try {
      // Stripe checkout sayfasına yönlendir
      // Gerçekte: window.location.href = '/api/stripe/checkout-session?plan=premium'
      toast.success("Ödeme sayfasına yönlendiriliyorsunuz...");
      setTimeout(() => {
        // Stripe checkout URL
        window.location.href = "https://buy.stripe.com/test"; // Test URL
      }, 1500);
    } catch (error) {
      toast.error("Bir hata oluştu. Lütfen tekrar deneyin.");
    } finally {
      setIsLoading(false);
    }
  };

  const features = {
    free: [
      { name: "Randevu Yönetimi", included: true },
      { name: "Müşteri Yönetimi (5 müşteri)", included: true },
      { name: "Hizmet Yönetimi", included: true },
      { name: "Temel Raporlar", included: true },
      { name: "Çalışan Yönetimi", included: false },
      { name: "Gelir Takibi", included: false },
      { name: "İstatistikler", included: false },
      { name: "Ay Sonu Raporları", included: false },
      { name: "WhatsApp Entegrasyonu", included: false },
      { name: "Müşteri Linki & QR Kod", included: false },
      { name: "Kasa Yönetimi", included: false },
      { name: "Öncelikli Destek", included: false },
    ],
    premium: [
      { name: "Randevu Yönetimi", included: true },
      { name: "Müşteri Yönetimi (Sınırsız)", included: true },
      { name: "Hizmet Yönetimi", included: true },
      { name: "Temel Raporlar", included: true },
      { name: "Çalışan Yönetimi", included: true },
      { name: "Gelir Takibi", included: true },
      { name: "İstatistikler", included: true },
      { name: "Ay Sonu Raporları", included: true },
      { name: "WhatsApp Entegrasyonu", included: true },
      { name: "Müşteri Linki & QR Kod", included: true },
      { name: "Kasa Yönetimi", included: true },
      { name: "Öncelikli Destek", included: true },
    ],
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            KesKes Fiyatlandırma
          </h1>
          <p className="text-xl text-slate-600 mb-2">
            Salon işletmelerinizi dijitalleştirin
          </p>
          <p className="text-slate-600">
            30 gün ücretsiz deneme, sonra aylık 299 TL
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Free Plan */}
          <Card className="relative">
            <CardHeader>
              <CardTitle className="text-2xl">Ücretsiz Deneme</CardTitle>
              <CardDescription>30 gün boyunca tüm özellikleri deneyin</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <p className="text-4xl font-bold text-slate-900">₺0</p>
                <p className="text-slate-600 text-sm">30 gün sonra ₺299/ay</p>
              </div>

              <Button
                onClick={handleStartTrial}
                disabled={isLoading}
                className="w-full py-6 text-lg"
                variant="outline"
              >
                {isLoading ? "Yükleniyor..." : "Ücretsiz Deneyin"}
              </Button>

              <div className="space-y-3">
                <p className="font-semibold text-slate-900">Ücretsiz Deneme İçeriyor:</p>
                {features.free.map((feature) => (
                  <div key={feature.name} className="flex items-center gap-3">
                    {feature.included ? (
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    ) : (
                      <X className="w-5 h-5 text-slate-300 flex-shrink-0" />
                    )}
                    <span
                      className={
                        feature.included ? "text-slate-900" : "text-slate-400 line-through"
                      }
                    >
                      {feature.name}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Premium Plan */}
          <Card className="relative border-blue-500 border-2 shadow-xl">
            <div className="absolute -top-4 right-6 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-2">
              <Zap className="w-4 h-4" />
              ÖNERİLEN
            </div>
            <CardHeader>
              <CardTitle className="text-2xl">Premium</CardTitle>
              <CardDescription>Tüm özelliklere erişim</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <p className="text-4xl font-bold text-blue-600">₺299</p>
                <p className="text-slate-600 text-sm">/ay (30 gün sonra)</p>
              </div>

              <Button
                onClick={handleSubscribe}
                disabled={isLoading}
                className="w-full py-6 text-lg bg-blue-600 hover:bg-blue-700"
              >
                {isLoading ? "Yükleniyor..." : "Aboneliğe Başla"}
              </Button>

              <div className="space-y-3">
                <p className="font-semibold text-slate-900">Premium İçeriyor:</p>
                {features.premium.map((feature) => (
                  <div key={feature.name} className="flex items-center gap-3">
                    {feature.included ? (
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    ) : (
                      <X className="w-5 h-5 text-slate-300 flex-shrink-0" />
                    )}
                    <span
                      className={
                        feature.included ? "text-slate-900" : "text-slate-400 line-through"
                      }
                    >
                      {feature.name}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* FAQ */}
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-sm p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Sık Sorulan Sorular</h2>

          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">
                Ücretsiz deneme süresi sonunda ne olur?
              </h3>
              <p className="text-slate-600">
                Deneme süresi sonunda Premium aboneliğe geçmeniz gerekir. Aksi takdirde
                hesabınız devre dışı bırakılır.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-slate-900 mb-2">
                Aboneliği istediğim zaman iptal edebilir miyim?
              </h3>
              <p className="text-slate-600">
                Evet, aboneliğinizi istediğiniz zaman iptal edebilirsiniz. Ödediğiniz
                tutar geri ödenmez.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-slate-900 mb-2">
                Hangi ödeme yöntemlerini kabul ediyorsunuz?
              </h3>
              <p className="text-slate-600">
                Kredi kartı, banka kartı ve dijital cüzdanlar (Apple Pay, Google Pay)
                kabul ediyoruz.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-slate-900 mb-2">
                Teknik destek alabilir miyim?
              </h3>
              <p className="text-slate-600">
                Evet, Premium abonelerimiz 24/7 teknik destek alabilirler. Email veya
                canlı sohbet üzerinden bize ulaşabilirsiniz.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12">
          <p className="text-slate-600">
            Sorularınız mı var?{" "}
            <a href="mailto:support@keskes.com" className="text-blue-600 hover:underline">
              Bize yazın
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
