import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, DollarSign, TrendingUp, LogOut, Clock, Users, AlertCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { useLocation } from "wouter";

interface StaffSession {
  id: number;
  name: string;
  position: string;
  loginTime: string;
}

interface Appointment {
  id: number;
  customerName: string;
  service: string;
  time: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  amount: number;
}

export default function StaffDashboard() {
  const [, setLocation] = useLocation();
  const [staffSession, setStaffSession] = useState<StaffSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const session = localStorage.getItem("staffSession");
    if (!session) {
      setLocation("/staff-login");
      return;
    }
    setStaffSession(JSON.parse(session));
    setIsLoading(false);
  }, [setLocation]);

  if (isLoading || !staffSession) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin">
          <Clock className="w-12 h-12 text-blue-500" />
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    localStorage.removeItem("staffSession");
    toast.success("Çıkış yapıldı");
    setLocation("/staff-login");
  };

  // Örnek veri
  const staffInfo = {
    name: staffSession.name,
    position: staffSession.position,
    todayIncome: 450,
    monthlyIncome: 12500,
    totalAppointments: 45,
    todayAppointments: 5,
    commission: 20,
  };

  const todayAppointments: Appointment[] = [
    {
      id: 1,
      customerName: "Fatih Kaya",
      service: "Saç Kesimi",
      time: "09:00",
      status: "completed",
      amount: 50,
    },
    {
      id: 2,
      customerName: "Mehmet Demir",
      service: "Saç + Sakal",
      time: "10:00",
      status: "completed",
      amount: 75,
    },
    {
      id: 3,
      customerName: "Ali Yıldız",
      service: "Sakal Traşı",
      time: "11:30",
      status: "confirmed",
      amount: 30,
    },
    {
      id: 4,
      customerName: "Hasan Usta",
      service: "Saç Boyası",
      time: "14:00",
      status: "pending",
      amount: 100,
    },
    {
      id: 5,
      customerName: "Kemal Bey",
      service: "Masaj",
      time: "15:30",
      status: "pending",
      amount: 40,
    },
  ];

  const monthlyData = [
    { day: 1, appointments: 5, income: 250 },
    { day: 2, appointments: 6, income: 300 },
    { day: 3, appointments: 4, income: 200 },
    { day: 4, appointments: 7, income: 350 },
    { day: 5, appointments: 5, income: 250 },
    { day: 6, appointments: 8, income: 400 },
    { day: 7, appointments: 6, income: 300 },
  ];

  const endOfDayReport = {
    totalSales: 450,
    cash: 300,
    iban: 100,
    debt: 50,
    completedAppointments: 2,
    pendingAppointments: 3,
    cancelledAppointments: 0,
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 md:py-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="bg-white rounded-lg shadow-sm p-4 md:p-6 mb-8">
          <div className="flex justify-between items-start gap-4">
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900">{staffInfo.name}</h1>
              <p className="text-slate-600 text-sm md:text-base">{staffInfo.position}</p>
              <p className="text-xs text-slate-500 mt-1">
                Giriş Saati: {new Date(staffSession.loginTime).toLocaleTimeString("tr-TR")}
              </p>
            </div>
            <Button
              variant="outline"
              onClick={handleLogout}
              className="gap-2 text-sm md:text-base whitespace-nowrap"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden md:inline">Çıkış Yap</span>
            </Button>
          </div>
        </header>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-8">
          <Card>
            <CardHeader className="pb-2 md:pb-3">
              <CardTitle className="text-xs md:text-sm font-medium text-slate-600">
                Bugünün Geliri
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl md:text-3xl font-bold text-green-600">
                ₺{staffInfo.todayIncome}
              </div>
              <p className="text-xs text-slate-500 mt-1">{staffInfo.todayAppointments} randevu</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2 md:pb-3">
              <CardTitle className="text-xs md:text-sm font-medium text-slate-600">
                Aylık Gelir
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl md:text-3xl font-bold text-blue-600">
                ₺{staffInfo.monthlyIncome}
              </div>
              <p className="text-xs text-slate-500 mt-1">{staffInfo.totalAppointments} randevu</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2 md:pb-3">
              <CardTitle className="text-xs md:text-sm font-medium text-slate-600">
                Komisyon
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl md:text-3xl font-bold text-slate-900">
                %{staffInfo.commission}
              </div>
              <p className="text-xs text-slate-500 mt-1">Hizmet başına</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2 md:pb-3">
              <CardTitle className="text-xs md:text-sm font-medium text-slate-600">
                Bugün Kalan
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl md:text-3xl font-bold text-orange-600">
                {staffInfo.todayAppointments}
              </div>
              <p className="text-xs text-slate-500 mt-1">randevu</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="today" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="today" className="gap-2 text-xs md:text-sm">
              <Calendar className="w-4 h-4" />
              Bugün
            </TabsTrigger>
            <TabsTrigger value="monthly" className="gap-2 text-xs md:text-sm">
              <TrendingUp className="w-4 h-4" />
              Aylık
            </TabsTrigger>
            <TabsTrigger value="endofday" className="gap-2 text-xs md:text-sm">
              <DollarSign className="w-4 h-4" />
              Gün Sonu
            </TabsTrigger>
          </TabsList>

          {/* Bugün Tab */}
          <TabsContent value="today" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base md:text-lg">Bugünün Randevuları</CardTitle>
                <CardDescription className="text-xs md:text-sm">
                  {new Date().toLocaleDateString("tr-TR")}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {todayAppointments.length === 0 ? (
                  <p className="text-slate-600 text-sm">Bugün randevu yok</p>
                ) : (
                  todayAppointments.map((apt) => (
                    <div
                      key={apt.id}
                      className="flex items-center justify-between p-3 md:p-4 bg-slate-50 rounded-lg border border-slate-200 gap-2"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-slate-900 text-sm md:text-base break-words">
                          {apt.customerName}
                        </p>
                        <p className="text-xs md:text-sm text-slate-600">{apt.service}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1 flex-shrink-0">
                        <p className="font-semibold text-slate-900 text-sm md:text-base">{apt.time}</p>
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${
                            apt.status === "completed"
                              ? "bg-green-100 text-green-700"
                              : apt.status === "confirmed"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {apt.status === "completed"
                            ? "Tamamlandı"
                            : apt.status === "confirmed"
                            ? "Onaylı"
                            : "Beklemede"}
                        </span>
                        <p className="text-xs font-bold text-green-600">₺{apt.amount}</p>
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Aylık Tab */}
          <TabsContent value="monthly" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base md:text-lg">Aylık İstatistikler</CardTitle>
                <CardDescription className="text-xs md:text-sm">Kasım 2025</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Grafik */}
                <div className="flex items-end justify-between h-48 md:h-64 gap-1 md:gap-2">
                  {monthlyData.map((data) => (
                    <div key={data.day} className="flex-1 flex flex-col items-center">
                      <div
                        className="w-full bg-blue-500 rounded-t-lg transition-all hover:bg-blue-600"
                        style={{ height: `${(data.appointments / 8) * 100}%` }}
                        title={`${data.appointments} randevu`}
                      ></div>
                      <span className="text-xs text-slate-600 mt-2">{data.day}</span>
                    </div>
                  ))}
                </div>

                {/* Detaylar */}
                <div className="space-y-3">
                  {monthlyData.map((data) => (
                    <div
                      key={data.day}
                      className="flex justify-between items-center p-3 bg-slate-50 rounded-lg"
                    >
                      <div>
                        <p className="font-semibold text-slate-900 text-sm md:text-base">
                          {new Date(2025, 10, data.day).toLocaleDateString("tr-TR", {
                            weekday: "short",
                            day: "numeric",
                          })}
                        </p>
                        <p className="text-xs md:text-sm text-slate-600">{data.appointments} randevu</p>
                      </div>
                      <p className="font-semibold text-green-600 text-sm md:text-base">₺{data.income}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Gün Sonu Tab */}
          <TabsContent value="endofday" className="space-y-4">
            <Card className="border-blue-200 bg-blue-50">
              <CardHeader>
                <CardTitle className="text-base md:text-lg flex items-center gap-2">
                  <DollarSign className="w-5 h-5" />
                  Gün Sonu Raporu
                </CardTitle>
                <CardDescription className="text-xs md:text-sm">
                  {new Date().toLocaleDateString("tr-TR")}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Toplam Gelir */}
                <div className="p-4 bg-white rounded-lg border-2 border-green-500">
                  <p className="text-sm text-slate-600 mb-1">Toplam Gelir</p>
                  <p className="text-3xl md:text-4xl font-bold text-green-600">
                    ₺{endOfDayReport.totalSales}
                  </p>
                </div>

                {/* Ödeme Yöntemi Dağılımı */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="p-3 bg-white rounded-lg">
                    <p className="text-xs text-slate-600">Nakit</p>
                    <p className="text-lg md:text-xl font-bold text-slate-900">
                      ₺{endOfDayReport.cash}
                    </p>
                  </div>
                  <div className="p-3 bg-white rounded-lg">
                    <p className="text-xs text-slate-600">IBAN</p>
                    <p className="text-lg md:text-xl font-bold text-slate-900">
                      ₺{endOfDayReport.iban}
                    </p>
                  </div>
                  <div className="p-3 bg-white rounded-lg">
                    <p className="text-xs text-slate-600">Borç</p>
                    <p className="text-lg md:text-xl font-bold text-slate-900">
                      ₺{endOfDayReport.debt}
                    </p>
                  </div>
                </div>

                {/* Randevu Özeti */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="p-3 bg-white rounded-lg">
                    <p className="text-xs text-slate-600">Tamamlanan</p>
                    <p className="text-lg font-bold text-green-600">
                      {endOfDayReport.completedAppointments}
                    </p>
                  </div>
                  <div className="p-3 bg-white rounded-lg">
                    <p className="text-xs text-slate-600">Beklemede</p>
                    <p className="text-lg font-bold text-yellow-600">
                      {endOfDayReport.pendingAppointments}
                    </p>
                  </div>
                  <div className="p-3 bg-white rounded-lg">
                    <p className="text-xs text-slate-600">İptal</p>
                    <p className="text-lg font-bold text-red-600">
                      {endOfDayReport.cancelledAppointments}
                    </p>
                  </div>
                </div>

                {/* Bilgi */}
                <div className="p-3 bg-white rounded-lg flex gap-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-blue-900">
                    <p className="font-medium">Gün Sonu Raporu</p>
                    <p className="text-xs mt-1">
                      Bu rapor salon sahibi tarafından da görülebilir. Doğru bilgileri girdiğinizden emin olun.
                    </p>
                  </div>
                </div>

                {/* Gün Sonu Kapat Butonu */}
                <Button className="w-full bg-green-600 hover:bg-green-700 text-sm md:text-base">
                  Gün Sonunu Kapat
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
