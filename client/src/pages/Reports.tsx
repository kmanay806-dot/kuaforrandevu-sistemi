import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { BarChart3, Download, Share2, TrendingUp, DollarSign, Users, Calendar } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useLocation } from "wouter";

export default function Reports() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  const monthlyReport = trpc.barber.getMonthlyReport.useQuery({
    year: selectedYear,
    month: selectedMonth,
  });

  if (!user) {
    setLocation("/");
    return null;
  }

  const report = monthlyReport.data;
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

  const handleDownloadPDF = () => {
    if (!report) return;

    const content = `
KesKes - Ay Sonu Raporu
${months[selectedMonth - 1]} ${selectedYear}

ÖZET
─────────────────────────────────────
Nakit Gelir: ₺${(report.cash / 100).toFixed(2)}
IBAN Transferi: ₺${(report.bankTransfer / 100).toFixed(2)}
Borç: ₺${(report.debt / 100).toFixed(2)}

TOPLAM GELİR: ₺${(report.total / 100).toFixed(2)}

Rapor Tarihi: ${new Date().toLocaleDateString("tr-TR")}
    `;

    const element = document.createElement("a");
    element.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(content));
    element.setAttribute("download", `keskes-rapor-${selectedMonth}-${selectedYear}.txt`);
    element.style.display = "none";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    toast.success("Rapor indirildi!");
  };

  const handleShareWhatsApp = () => {
    if (!report) return;

    const message = `📊 KesKes Ay Sonu Raporu - ${months[selectedMonth - 1]} ${selectedYear}

💰 Nakit Gelir: ₺${(report.cash / 100).toFixed(2)}
🏦 IBAN Transferi: ₺${(report.bankTransfer / 100).toFixed(2)}
📌 Borç: ₺${(report.debt / 100).toFixed(2)}

💵 TOPLAM GELİR: ₺${(report.total / 100).toFixed(2)}`;

    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2 flex items-center gap-2">
            <BarChart3 className="w-8 h-8" />
            Ay Sonu Raporları
          </h1>
          <p className="text-slate-600">Aylık gelir, gider ve müşteri analizi</p>
        </div>

        {/* Month/Year Selection */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Rapor Dönemi Seçin</CardTitle>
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

        {/* Report Summary */}
        {monthlyReport.isLoading ? (
          <div className="text-center py-12">
            <p className="text-slate-600">Rapor yükleniyor...</p>
          </div>
        ) : report ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <Card className="border-l-4 border-l-green-500">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-green-500" />
                    Nakit Gelir
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-slate-900">
                    ₺{(report.cash / 100).toFixed(2)}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-blue-500">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-blue-500" />
                    IBAN Transferi
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-slate-900">
                    ₺{(report.bankTransfer / 100).toFixed(2)}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-red-500">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-red-500" />
                    Borç
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-slate-900">
                    ₺{(report.debt / 100).toFixed(2)}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Total */}
            <Card className="mb-8 bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200">
              <CardHeader>
                <CardTitle className="text-slate-900">Toplam Gelir</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-5xl font-bold text-blue-600">
                  ₺{(report.total / 100).toFixed(2)}
                </div>
                <p className="text-slate-600 mt-2">
                  {months[selectedMonth - 1]} {selectedYear} ayı toplam geliri
                </p>
              </CardContent>
            </Card>

            {/* Breakdown */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Gelir Dağılımı</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-slate-700">Nakit</span>
                      <span className="text-sm font-semibold text-slate-900">
                        {report.total > 0 ? ((report.cash / report.total) * 100).toFixed(1) : 0}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{
                          width: report.total > 0 ? `${(report.cash / report.total) * 100}%` : "0%",
                        }}
                      ></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-slate-700">IBAN Transferi</span>
                      <span className="text-sm font-semibold text-slate-900">
                        {report.total > 0 ? ((report.bankTransfer / report.total) * 100).toFixed(1) : 0}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{
                          width: report.total > 0 ? `${(report.bankTransfer / report.total) * 100}%` : "0%",
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex gap-4 flex-wrap">
              <Button onClick={handleDownloadPDF} className="gap-2 flex-1 md:flex-initial">
                <Download className="w-4 h-4" />
                Raporu İndir
              </Button>
              <Button onClick={handleShareWhatsApp} variant="outline" className="gap-2 flex-1 md:flex-initial bg-green-50">
                <Share2 className="w-4 h-4" />
                WhatsApp ile Paylaş
              </Button>
            </div>
          </>
        ) : (
          <Card>
            <CardContent className="py-8 text-center text-slate-600">
              Bu dönem için rapor verisi bulunamadı
            </CardContent>
          </Card>
        )}

        {/* Tips */}
        <Card className="mt-8 bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-900">💡 İpuçları</CardTitle>
          </CardHeader>
          <CardContent className="text-blue-900 space-y-2">
            <p>• Raporları her ay sonunda indirip arşivleyin</p>
            <p>• Müşterilerinizle borç raporlarını paylaşın</p>
            <p>• Gelir trendlerini takip ederek işinizi geliştirebilirsiniz</p>
            <p>• Vergi danışmanınıza raporları gösterebilirsiniz</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
