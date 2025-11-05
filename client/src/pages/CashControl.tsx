import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DollarSign, Plus, AlertTriangle, TrendingDown, Calendar } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useLocation } from "wouter";

interface CashControl {
  id: number;
  date: string;
  expectedAmount: number;
  actualAmount: number;
  difference: number;
  notes: string;
}

export default function CashControl() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [cashControls, setCashControls] = useState<CashControl[]>([
    {
      id: 1,
      date: "2025-11-05",
      expectedAmount: 50000,
      actualAmount: 49500,
      difference: -500,
      notes: "Bir müşteri para üstü vermedi",
    },
  ]);

  const [newControl, setNewControl] = useState({
    expectedAmount: "",
    actualAmount: "",
    notes: "",
  });

  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  if (!user) {
    setLocation("/");
    return null;
  }

  const handleAddControl = () => {
    if (!newControl.expectedAmount || !newControl.actualAmount) {
      toast.error("Lütfen beklenen ve gerçek tutarları girin");
      return;
    }

    const expected = parseInt(newControl.expectedAmount);
    const actual = parseInt(newControl.actualAmount);
    const difference = actual - expected;

    const control: CashControl = {
      id: cashControls.length + 1,
      date: new Date().toISOString().split("T")[0],
      expectedAmount: expected,
      actualAmount: actual,
      difference: difference,
      notes: newControl.notes,
    };

    setCashControls([control, ...cashControls]);
    setNewControl({ expectedAmount: "", actualAmount: "", notes: "" });
    toast.success("Kasa kontrol kaydedildi!");
  };

  const totalDifference = cashControls.reduce((sum, control) => sum + control.difference, 0);
  const hasDeficit = totalDifference < 0;

  const filteredControls = cashControls.filter((control) => {
    const controlDate = new Date(control.date);
    return controlDate.getMonth() + 1 === selectedMonth && controlDate.getFullYear() === selectedYear;
  });

  const months = [
    "Ocak",
    "Şubat",
    "Mart",
    "Nisan",
    "Mayıs",
    "Haziran",
    "Temmuz",
    "Ağustos",
    "Eylül",
    "Ekim",
    "Kasım",
    "Aralık",
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2 flex items-center gap-2">
            <DollarSign className="w-8 h-8" />
            Kasa Kontrol
          </h1>
          <p className="text-slate-600">Günlük kasa farkını kontrol edin ve eksik parayı takip edin</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Toplam Kontrol</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">{filteredControls.length}</div>
              <p className="text-xs text-slate-500 mt-1">{months[selectedMonth - 1]} ayı</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Toplam Beklenen</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">
                ₺{(filteredControls.reduce((sum, c) => sum + c.expectedAmount, 0) / 100).toFixed(2)}
              </div>
            </CardContent>
          </Card>

          <Card className={hasDeficit ? "border-l-4 border-l-red-500" : "border-l-4 border-l-green-500"}>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
                {hasDeficit ? <AlertTriangle className="w-4 h-4 text-red-600" /> : <TrendingDown className="w-4 h-4 text-green-600" />}
                Toplam Fark
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`text-3xl font-bold ${hasDeficit ? "text-red-600" : "text-green-600"}`}>
                {hasDeficit ? "-" : "+"}₺{Math.abs(totalDifference / 100).toFixed(2)}
              </div>
              <p className="text-xs text-slate-500 mt-1">{hasDeficit ? "Eksik" : "Fazla"} para</p>
            </CardContent>
          </Card>
        </div>

        {/* Add New Control */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Yeni Kasa Kontrol</CardTitle>
            <CardDescription>Günün sonunda kasa kontrolü yapın</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="mb-2 block">Beklenen Tutar (₺)</Label>
                <Input
                  type="number"
                  value={newControl.expectedAmount}
                  onChange={(e) => setNewControl({ ...newControl, expectedAmount: e.target.value })}
                  placeholder="50000"
                />
              </div>
              <div>
                <Label className="mb-2 block">Gerçek Tutar (₺)</Label>
                <Input
                  type="number"
                  value={newControl.actualAmount}
                  onChange={(e) => setNewControl({ ...newControl, actualAmount: e.target.value })}
                  placeholder="49500"
                />
              </div>
            </div>
            <div>
              <Label className="mb-2 block">Notlar (Opsiyonel)</Label>
              <Input
                value={newControl.notes}
                onChange={(e) => setNewControl({ ...newControl, notes: e.target.value })}
                placeholder="Eksik paranın sebebini yazın..."
              />
            </div>
            <Button onClick={handleAddControl} className="w-full gap-2">
              <Plus className="w-4 h-4" />
              Kontrol Ekle
            </Button>
          </CardContent>
        </Card>

        {/* Filter */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Dönem Seçin
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4 flex-wrap">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Ay</label>
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
                  className="px-3 py-2 border border-slate-300 rounded-md"
                >
                  {months.map((month, idx) => (
                    <option key={idx} value={idx + 1}>
                      {month}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Yıl</label>
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                  className="px-3 py-2 border border-slate-300 rounded-md"
                >
                  {[2023, 2024, 2025].map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Controls List */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">
            {months[selectedMonth - 1]} {selectedYear} - Kasa Kontrolleri
          </h2>

          {filteredControls.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-slate-600">
                Bu dönem için kasa kontrol kaydı bulunmamaktadır
              </CardContent>
            </Card>
          ) : (
            filteredControls.map((control) => (
              <Card key={control.id} className={control.difference < 0 ? "border-l-4 border-l-red-500" : "border-l-4 border-l-green-500"}>
                <CardContent className="pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    <div>
                      <p className="text-xs text-slate-500 mb-1">Tarih</p>
                      <p className="font-semibold text-slate-900">
                        {new Date(control.date).toLocaleDateString("tr-TR")}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-1">Beklenen</p>
                      <p className="font-semibold text-slate-900">₺{(control.expectedAmount / 100).toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-1">Gerçek</p>
                      <p className="font-semibold text-slate-900">₺{(control.actualAmount / 100).toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-1">Fark</p>
                      <p className={`font-semibold ${control.difference < 0 ? "text-red-600" : "text-green-600"}`}>
                        {control.difference < 0 ? "-" : "+"}₺{Math.abs(control.difference / 100).toFixed(2)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-1">Notlar</p>
                      <p className="text-sm text-slate-600">{control.notes || "-"}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* Tips */}
        <Card className="mt-8 bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-900">💡 İpuçları</CardTitle>
          </CardHeader>
          <CardContent className="text-blue-900 space-y-2">
            <p>• Her gün kapanış saatinde kasa kontrolü yapın</p>
            <p>• Eksik para varsa sebebini notlara yazın</p>
            <p>• Ay sonu raporlarda tüm kasa farkları gösterilecektir</p>
            <p>• Müşteri iadesi veya hata durumlarında notları kullanın</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
