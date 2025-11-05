import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart3, TrendingUp, Clock, Calendar, Filter } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

const DAYS = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
const HOURS = Array.from({ length: 10 }, (_, i) => i + 9);

export default function Statistics() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [paymentFilter, setPaymentFilter] = useState("all");

  if (!user) {
    setLocation("/");
    return null;
  }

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

  // Örnek veri
  const busyHours = [14, 15, 13, 16, 11];
  const busyDays = [3, 5, 4, 2, 6];
  const hourlyData = [8, 12, 15, 18, 22, 20, 16, 14, 10, 8];
  const dailyData = [18, 22, 20, 25, 28, 30, 15];

  // Ödeme yöntemi dağılımı
  const paymentData = {
    cash: 45000,
    bank: 35000,
    debt: 8000,
  };

  const totalPayment = paymentData.cash + paymentData.bank + paymentData.debt;

  const getPaymentPercentage = (amount: number) => {
    return ((amount / totalPayment) * 100).toFixed(1);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2 flex items-center gap-2">
            <BarChart3 className="w-8 h-8" />
            İstatistikler
          </h1>
          <p className="text-slate-600">Aylık analiz ve iş yoğunluğu raporları</p>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Filtreler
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
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Ödeme Yöntemi</label>
                <select
                  value={paymentFilter}
                  onChange={(e) => setPaymentFilter(e.target.value)}
                  className="px-3 py-2 border border-slate-300 rounded-md"
                >
                  <option value="all">Tümü</option>
                  <option value="cash">Nakit</option>
                  <option value="bank">IBAN</option>
                  <option value="debt">Borç</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="busy" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="busy" className="gap-2">
              <TrendingUp className="w-4 h-4" />
              Yoğunluk
            </TabsTrigger>
            <TabsTrigger value="payment" className="gap-2">
              💳
              Ödeme
            </TabsTrigger>
            <TabsTrigger value="services" className="gap-2">
              ✂️
              Hizmetler
            </TabsTrigger>
          </TabsList>

          {/* Yoğunluk Tab */}
          <TabsContent value="busy" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* En Yoğun Saatler */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    En Yoğun Saatler
                  </CardTitle>
                  <CardDescription>Randevu yoğunluğu saatlere göre</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {busyHours.map((hour, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium text-slate-700">{hour}:00 - {hour + 1}:00</span>
                        <span className="text-sm font-semibold text-slate-900">{hourlyData[hour - 9]} randevu</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ width: `${(hourlyData[hour - 9] / 30) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* En Yoğun Günler */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    En Yoğun Günler
                  </CardTitle>
                  <CardDescription>Randevu yoğunluğu günlere göre</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {busyDays.map((day, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium text-slate-700">{DAYS[day]}</span>
                        <span className="text-sm font-semibold text-slate-900">{dailyData[day]} randevu</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: `${(dailyData[day] / 30) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Saatlik Dağılım Grafiği */}
            <Card>
              <CardHeader>
                <CardTitle>Saatlik Randevu Dağılımı</CardTitle>
                <CardDescription>Günlük ortalama randevu sayısı</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-end justify-between h-64 gap-2">
                  {hourlyData.map((value, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center">
                      <div
                        className="w-full bg-blue-500 rounded-t-lg transition-all hover:bg-blue-600"
                        style={{ height: `${(value / 30) * 100}%` }}
                        title={`${value} randevu`}
                      ></div>
                      <span className="text-xs text-slate-600 mt-2">{idx + 9}:00</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Günlük Dağılım Grafiği */}
            <Card>
              <CardHeader>
                <CardTitle>Haftalık Randevu Dağılımı</CardTitle>
                <CardDescription>Gün bazında ortalama randevu sayısı</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-end justify-between h-64 gap-2">
                  {dailyData.map((value, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center">
                      <div
                        className="w-full bg-green-500 rounded-t-lg transition-all hover:bg-green-600"
                        style={{ height: `${(value / 30) * 100}%` }}
                        title={`${value} randevu`}
                      ></div>
                      <span className="text-xs text-slate-600 mt-2">{DAYS[idx].substring(0, 3)}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Ödeme Yöntemi Tab */}
          <TabsContent value="payment" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Ödeme Dağılımı */}
              <Card>
                <CardHeader>
                  <CardTitle>Ödeme Yöntemi Dağılımı</CardTitle>
                  <CardDescription>{months[selectedMonth - 1]} {selectedYear}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-slate-700">💵 Nakit</span>
                      <span className="font-semibold text-slate-900">₺{(paymentData.cash / 100).toFixed(2)}</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-3">
                      <div
                        className="bg-green-500 h-3 rounded-full"
                        style={{ width: `${getPaymentPercentage(paymentData.cash)}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{getPaymentPercentage(paymentData.cash)}%</p>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-slate-700">🏦 IBAN Transferi</span>
                      <span className="font-semibold text-slate-900">₺{(paymentData.bank / 100).toFixed(2)}</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-3">
                      <div
                        className="bg-blue-500 h-3 rounded-full"
                        style={{ width: `${getPaymentPercentage(paymentData.bank)}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{getPaymentPercentage(paymentData.bank)}%</p>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-slate-700">📌 Borç</span>
                      <span className="font-semibold text-slate-900">₺{(paymentData.debt / 100).toFixed(2)}</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-3">
                      <div
                        className="bg-red-500 h-3 rounded-full"
                        style={{ width: `${getPaymentPercentage(paymentData.debt)}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{getPaymentPercentage(paymentData.debt)}%</p>
                  </div>

                  <div className="border-t border-slate-200 pt-4">
                    <div className="flex justify-between">
                      <span className="font-semibold text-slate-900">Toplam</span>
                      <span className="font-bold text-slate-900">₺{(totalPayment / 100).toFixed(2)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Ödeme İstatistikleri */}
              <Card>
                <CardHeader>
                  <CardTitle>Ödeme İstatistikleri</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <p className="text-sm text-green-900 font-medium">Ortalama Nakit Ödeme</p>
                    <p className="text-2xl font-bold text-green-600 mt-1">₺{(paymentData.cash / 100 / 15).toFixed(2)}</p>
                    <p className="text-xs text-green-700 mt-1">Günlük ortalama</p>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm text-blue-900 font-medium">Ortalama IBAN Transferi</p>
                    <p className="text-2xl font-bold text-blue-600 mt-1">₺{(paymentData.bank / 100 / 8).toFixed(2)}</p>
                    <p className="text-xs text-blue-700 mt-1">Transfer başına ortalama</p>
                  </div>

                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-sm text-red-900 font-medium">Toplam Borç</p>
                    <p className="text-2xl font-bold text-red-600 mt-1">₺{(paymentData.debt / 100).toFixed(2)}</p>
                    <p className="text-xs text-red-700 mt-1">Tahsil edilmesi gereken</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Hizmetler Tab */}
          <TabsContent value="services" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>En Çok Tercih Edilen Hizmetler</CardTitle>
                <CardDescription>{months[selectedMonth - 1]} {selectedYear}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { name: "Saç Kesimi", count: 45, revenue: 22500 },
                  { name: "Saç + Sakal", count: 32, revenue: 24000 },
                  { name: "Sakal Traşı", count: 28, revenue: 8400 },
                  { name: "Saç Boyası", count: 15, revenue: 15000 },
                  { name: "Masaj", count: 12, revenue: 7200 },
                ].map((service, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-slate-700">{service.name}</span>
                      <div className="text-right">
                        <p className="font-semibold text-slate-900">{service.count} randevu</p>
                        <p className="text-xs text-slate-500">₺{(service.revenue / 100).toFixed(2)}</p>
                      </div>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div
                        className="bg-purple-500 h-2 rounded-full"
                        style={{ width: `${(service.count / 45) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
