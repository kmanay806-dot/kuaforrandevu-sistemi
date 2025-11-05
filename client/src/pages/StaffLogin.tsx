import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Lock, User, AlertCircle } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";

interface Staff {
  id: number;
  name: string;
  pin: string;
  position: string;
}

// Örnek çalışan verileri - Gerçekte veritabanından gelecek
const STAFF_DATA: Staff[] = [
  { id: 1, name: "Ahmet Yılmaz", pin: "1234", position: "Kuaför" },
  { id: 2, name: "Mehmet Demir", pin: "5678", position: "Kuaför" },
  { id: 3, name: "Ali Kaya", pin: "9012", position: "Kuaför" },
];

export default function StaffLogin() {
  const [, setLocation] = useLocation();
  const [staffName, setStaffName] = useState("");
  const [pin, setPin] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");

    if (!staffName || !pin) {
      setError("Lütfen adınız ve PIN'i girin");
      return;
    }

    setIsLoading(true);

    // Simüle edilmiş giriş kontrolü
    setTimeout(() => {
      const staff = STAFF_DATA.find(
        (s) => s.name.toLowerCase() === staffName.toLowerCase() && s.pin === pin
      );

      if (staff) {
        // localStorage'a çalışan bilgisini kaydet
        localStorage.setItem(
          "staffSession",
          JSON.stringify({
            id: staff.id,
            name: staff.name,
            position: staff.position,
            loginTime: new Date().toISOString(),
          })
        );

        toast.success(`Hoş geldiniz, ${staff.name}!`);
        setLocation("/staff-dashboard");
      } else {
        setError("Adınız veya PIN yanlış. Lütfen tekrar deneyin.");
        toast.error("Giriş başarısız");
      }

      setIsLoading(false);
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleLogin();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-block bg-blue-600 text-white rounded-full p-4 mb-4">
            <Lock className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">KesKes</h1>
          <p className="text-slate-600">Çalışan Giriş</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Hoş Geldiniz</CardTitle>
            <CardDescription>Adınız ve PIN'i girerek giriş yapın</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Error Message */}
            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-900">{error}</p>
              </div>
            )}

            {/* Staff Name */}
            <div className="space-y-2">
              <Label htmlFor="staffName" className="flex items-center gap-2">
                <User className="w-4 h-4" />
                Adınız
              </Label>
              <select
                value={staffName}
                onChange={(e) => setStaffName(e.target.value)}
                onKeyPress={handleKeyPress}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Adınızı seçin</option>
                {STAFF_DATA.map((staff) => (
                  <option key={staff.id} value={staff.name}>
                    {staff.name} - {staff.position}
                  </option>
                ))}
              </select>
            </div>

            {/* PIN */}
            <div className="space-y-2">
              <Label htmlFor="pin" className="flex items-center gap-2">
                <Lock className="w-4 h-4" />
                PIN
              </Label>
              <Input
                id="pin"
                type="password"
                placeholder="PIN'inizi girin"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                onKeyPress={handleKeyPress}
                maxLength={4}
                className="text-center text-2xl tracking-widest"
              />
            </div>

            {/* Info Box */}
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-900">
                <strong>Demo Hesaplar:</strong>
              </p>
              <ul className="text-xs text-blue-800 mt-2 space-y-1">
                <li>👤 Ahmet Yılmaz - PIN: 1234</li>
                <li>👤 Mehmet Demir - PIN: 5678</li>
                <li>👤 Ali Kaya - PIN: 9012</li>
              </ul>
            </div>

            {/* Login Button */}
            <Button
              onClick={handleLogin}
              disabled={isLoading || !staffName || !pin}
              className="w-full py-6 text-lg font-semibold"
            >
              {isLoading ? "Giriş yapılıyor..." : "Giriş Yap"}
            </Button>

            {/* Footer */}
            <p className="text-xs text-center text-slate-600">
              PIN'inizi unuttunuz mu? Salon sahibine başvurun.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
