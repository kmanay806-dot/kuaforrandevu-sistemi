import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle, Clock } from "lucide-react";

interface SubscriptionStatus {
  isActive: boolean;
  plan: "free" | "premium";
  daysRemaining: number;
  trialEndDate: string | null;
  subscriptionEndDate: string | null;
}

interface SubscriptionGuardProps {
  children: React.ReactNode;
  requiredPlan?: "free" | "premium";
}

export function SubscriptionGuard({
  children,
  requiredPlan = "free",
}: SubscriptionGuardProps) {
  const [, setLocation] = useLocation();
  const [subscriptionStatus, setSubscriptionStatus] = useState<SubscriptionStatus | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // localStorage'dan abonelik durumunu kontrol et
    const subscription = localStorage.getItem("subscription");

    if (!subscription) {
      // Abonelik yok, Pricing sayfasına yönlendir
      setLocation("/pricing");
      return;
    }

    try {
      const status = JSON.parse(subscription) as SubscriptionStatus;
      setSubscriptionStatus(status);

      // Deneme süresi kontrol et
      if (status.plan === "free" && status.trialEndDate) {
        const trialEnd = new Date(status.trialEndDate);
        const now = new Date();

        if (now > trialEnd) {
          // Deneme süresi bitti
          setLocation("/pricing");
          return;
        }

        // Deneme süresi 3 gün kala uyar
        const daysRemaining = Math.ceil(
          (trialEnd.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
        );
        if (daysRemaining <= 3) {
          // Uyarı göster
          console.warn(`Deneme süresi ${daysRemaining} gün kaldı`);
        }
      }

      // Plan kontrolü
      if (requiredPlan === "premium" && status.plan !== "premium") {
        setLocation("/pricing");
        return;
      }

      setIsLoading(false);
    } catch (error) {
      console.error("Abonelik bilgisi okunamadı:", error);
      setLocation("/pricing");
    }
  }, [requiredPlan, setLocation]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin">
          <Clock className="w-12 h-12 text-blue-500" />
        </div>
      </div>
    );
  }

  if (!subscriptionStatus || subscriptionStatus.isActive === false) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-orange-600" />
              Abonelik Gerekli
            </CardTitle>
            <CardDescription>
              Bu özelliğe erişmek için abonelik gereklidir
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-slate-600">
              Ücretsiz 30 günlük deneme süresi ile başlayın veya hemen Premium'a geçin.
            </p>
            <Button
              onClick={() => window.location.href = "/pricing"}
              className="w-full"
            >
              Fiyatlandırmaya Git
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Deneme süresi 3 gün kala uyarı
  if (
    subscriptionStatus.plan === "free" &&
    subscriptionStatus.daysRemaining <= 3 &&
    subscriptionStatus.daysRemaining > 0
  ) {
    return (
      <div>
        <div className="bg-orange-50 border border-orange-200 p-4 mb-4 rounded-lg">
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-orange-600" />
            <div>
              <p className="font-semibold text-orange-900">
                Deneme Süresi Sona Yaklaşıyor
              </p>
              <p className="text-sm text-orange-800">
                {subscriptionStatus.daysRemaining} gün kaldı. Premium'a geçmek için
                <a href="/pricing" className="font-semibold underline ml-1">
                  buraya tıklayın
                </a>
              </p>
            </div>
          </div>
        </div>
        {children}
      </div>
    );
  }

  return <>{children}</>;
}
