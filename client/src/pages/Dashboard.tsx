import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { trpc } from "@/lib/trpc";
import { Calendar, Users, DollarSign, Plus, Edit2, Trash2, Check, X, Phone, Share2, BarChart3, LogOut, Link as LinkIcon, QrCode, Settings, UserCheck, Lock } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("appointments");

  // Queries
  const barberProfile = trpc.barber.getProfile.useQuery();
  const todayAppointments = trpc.barber.getTodayAppointments.useQuery();
  const customers = trpc.customers.list.useQuery();
  const services = trpc.services.list.useQuery();

  // Mutations
  const createCustomer = trpc.customers.create.useMutation({
    onSuccess: () => {
      toast.success("Müşteri eklendi");
      customers.refetch();
    },
  });

  const createService = trpc.services.create.useMutation({
    onSuccess: () => {
      toast.success("Hizmet eklendi");
      services.refetch();
    },
  });

  const createAppointment = trpc.appointments.create.useMutation({
    onSuccess: () => {
      toast.success("Randevu oluşturuldu");
      todayAppointments.refetch();
    },
  });

  const updateAppointmentStatus = trpc.appointments.updateStatus.useMutation({
    onSuccess: () => {
      toast.success("Randevu güncellendi");
      todayAppointments.refetch();
    },
  });

  const handleLogout = async () => {
    await logout();
    setLocation("/");
  };

  if (!user) {
    setLocation("/");
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">KesKes Dashboard</h1>
              <p className="text-slate-600">{barberProfile.data?.salonName || "Salon"}</p>
            </div>
            <Button variant="outline" onClick={handleLogout} className="gap-2">
              <LogOut className="w-4 h-4" />
              Çıkış Yap
            </Button>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setLocation("/customer-link")}
              className="gap-2"
            >
              <LinkIcon className="w-4 h-4" />
              Müşteri Linki
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setLocation("/reports")}
              className="gap-2"
            >
              <BarChart3 className="w-4 h-4" />
              Raporlar
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setLocation("/statistics")}
              className="gap-2"
            >
              <BarChart3 className="w-4 h-4" />
              İstatistikler
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setLocation("/cash-control")}
              className="gap-2"
            >
              <DollarSign className="w-4 h-4" />
              Kasa Kontrol
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setLocation("/profile")}
              className="gap-2"
            >
              <Settings className="w-4 h-4" />
              Profil
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setLocation("/staff")}
              className="gap-2"
            >
              <UserCheck className="w-4 h-4" />
              Çalışanlar
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setLocation("/staff-login")}
              className="gap-2"
            >
              <Lock className="w-4 h-4" />
              Çalışan Giriş
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Bugün Randevu</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">{todayAppointments.data?.length || 0}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Toplam Müşteri</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">{customers.data?.length || 0}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Hizmetler</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">{services.data?.length || 0}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Müşteri Linki</CardTitle>
            </CardHeader>
            <CardContent>
              <Button
                size="sm"
                variant="outline"
                className="w-full gap-2"
                onClick={() => setLocation("/customer-link")}
              >
                <Share2 className="w-4 h-4" />
                Paylaş
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="appointments" className="gap-2">
              <Calendar className="w-4 h-4" />
              Randevular
            </TabsTrigger>
            <TabsTrigger value="customers" className="gap-2">
              <Users className="w-4 h-4" />
              Müşteriler
            </TabsTrigger>
            <TabsTrigger value="services" className="gap-2">
              <Scissors className="w-4 h-4" />
              Hizmetler
            </TabsTrigger>
            <TabsTrigger value="reports" className="gap-2">
              <BarChart3 className="w-4 h-4" />
              Raporlar
            </TabsTrigger>
          </TabsList>

          {/* Appointments Tab */}
          <TabsContent value="appointments" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-900">Bugünün Randevuları</h2>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="gap-2">
                    <Plus className="w-4 h-4" />
                    Randevu Ekle
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Yeni Randevu</DialogTitle>
                    <DialogDescription>Müşteri için yeni randevu oluşturun</DialogDescription>
                  </DialogHeader>
                  <AppointmentForm
                    customers={customers.data || []}
                    services={services.data || []}
                    onSubmit={(data) => {
                      createAppointment.mutate(data);
                    }}
                  />
                </DialogContent>
              </Dialog>
            </div>

            <div className="space-y-3">
              {todayAppointments.isLoading ? (
                <div className="text-center py-8 text-slate-600">Yükleniyor...</div>
              ) : todayAppointments.data?.length === 0 ? (
                <Card>
                  <CardContent className="py-8 text-center text-slate-600">
                    Bugün randevu yok
                  </CardContent>
                </Card>
              ) : (
                todayAppointments.data?.map((apt) => (
                  <Card key={apt.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="pt-6">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold text-slate-900">
                            {new Date(apt.startTime).toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" })}
                          </p>
                          <p className="text-slate-600">Müşteri ID: {apt.customerId}</p>
                          <p className="text-sm text-slate-500 mt-1">{apt.notes}</p>
                        </div>
                        <div className="flex gap-2">
                          {apt.status === "pending" && (
                            <>
                              <Button
                                size="sm"
                                className="gap-1 bg-green-600 hover:bg-green-700"
                                onClick={() =>
                                  updateAppointmentStatus.mutate({
                                    appointmentId: apt.id,
                                    status: "confirmed",
                                  })
                                }
                              >
                                <Check className="w-4 h-4" />
                                Onayla
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="gap-1"
                                onClick={() =>
                                  updateAppointmentStatus.mutate({
                                    appointmentId: apt.id,
                                    status: "cancelled",
                                  })
                                }
                              >
                                <X className="w-4 h-4" />
                                İptal
                              </Button>
                            </>
                          )}
                          {apt.status === "confirmed" && (
                            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                              Onaylandı
                            </span>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          {/* Customers Tab */}
          <TabsContent value="customers" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-900">Müşteriler</h2>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="gap-2">
                    <Plus className="w-4 h-4" />
                    Müşteri Ekle
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Yeni Müşteri</DialogTitle>
                    <DialogDescription>Müşteri bilgilerini girin</DialogDescription>
                  </DialogHeader>
                  <CustomerForm
                    onSubmit={(data) => {
                      createCustomer.mutate(data);
                    }}
                  />
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid gap-3">
              {customers.isLoading ? (
                <div className="text-center py-8 text-slate-600">Yükleniyor...</div>
              ) : customers.data?.length === 0 ? (
                <Card>
                  <CardContent className="py-8 text-center text-slate-600">
                    Henüz müşteri eklenmedi
                  </CardContent>
                </Card>
              ) : (
                customers.data?.map((customer) => (
                  <Card key={customer.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="pt-6">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold text-slate-900">{customer.name}</p>
                          <p className="text-slate-600 flex items-center gap-1">
                            <Phone className="w-4 h-4" />
                            {customer.phone}
                          </p>
                          {customer.email && <p className="text-slate-500 text-sm">{customer.email}</p>}
                          <div className="flex gap-4 mt-2 text-sm">
                            <span className="text-slate-600">Toplam: ₺{((customer.totalSpent ?? 0) / 100).toFixed(2)}</span>
                            {(customer.debt ?? 0) > 0 && <span className="text-red-600">Borç: ₺{((customer.debt ?? 0) / 100).toFixed(2)}</span>}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Edit2 className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline" className="text-red-600">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          {/* Services Tab */}
          <TabsContent value="services" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-900">Hizmetler</h2>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="gap-2">
                    <Plus className="w-4 h-4" />
                    Hizmet Ekle
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Yeni Hizmet</DialogTitle>
                    <DialogDescription>Hizmet bilgilerini girin</DialogDescription>
                  </DialogHeader>
                  <ServiceForm
                    onSubmit={(data) => {
                      createService.mutate(data);
                    }}
                  />
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid gap-3">
              {services.isLoading ? (
                <div className="text-center py-8 text-slate-600">Yükleniyor...</div>
              ) : services.data?.length === 0 ? (
                <Card>
                  <CardContent className="py-8 text-center text-slate-600">
                    Henüz hizmet eklenmedi
                  </CardContent>
                </Card>
              ) : (
                services.data?.map((service) => (
                  <Card key={service.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="pt-6">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold text-slate-900">{service.name}</p>
                          <div className="flex gap-4 mt-2 text-sm text-slate-600">
                            <span>Süre: {service.duration} dk</span>
                            <span>Fiyat: ₺{(service.price / 100).toFixed(2)}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Edit2 className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline" className="text-red-600">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-900">Ay Sonu Raporları</h2>
              <Button onClick={() => setLocation("/reports")} className="gap-2">
                <BarChart3 className="w-4 h-4" />
                Detaylı Raporlar
              </Button>
            </div>
            <Card>
              <CardHeader>
                <CardTitle>Raporlar</CardTitle>
                <CardDescription>Aylık kazanç, borç ve müşteri analizi</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">Detaylı raporlar için "Detaylı Raporlar" butonuna tıklayın</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

// Form Components
function CustomerForm({ onSubmit }: { onSubmit: (data: any) => void }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({ name, phone, email });
        setName("");
        setPhone("");
        setEmail("");
      }}
      className="space-y-4"
    >
      <div>
        <Label>Ad Soyad</Label>
        <Input value={name} onChange={(e) => setName(e.target.value)} required />
      </div>
      <div>
        <Label>Telefon</Label>
        <Input value={phone} onChange={(e) => setPhone(e.target.value)} required />
      </div>
      <div>
        <Label>Email (Opsiyonel)</Label>
        <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <Button type="submit" className="w-full">
        Ekle
      </Button>
    </form>
  );
}

function ServiceForm({ onSubmit }: { onSubmit: (data: any) => void }) {
  const [name, setName] = useState("");
  const [duration, setDuration] = useState("30");
  const [price, setPrice] = useState("5000");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({
          name,
          duration: parseInt(duration),
          price: parseInt(price) * 100,
        });
        setName("");
        setDuration("30");
        setPrice("5000");
      }}
      className="space-y-4"
    >
      <div>
        <Label>Hizmet Adı</Label>
        <Input value={name} onChange={(e) => setName(e.target.value)} required />
      </div>
      <div>
        <Label>Süre (dakika)</Label>
        <Input type="number" value={duration} onChange={(e) => setDuration(e.target.value)} required />
      </div>
      <div>
        <Label>Fiyat (₺)</Label>
        <Input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
      </div>
      <Button type="submit" className="w-full">
        Ekle
      </Button>
    </form>
  );
}

function AppointmentForm({
  customers,
  services,
  onSubmit,
}: {
  customers: any[];
  services: any[];
  onSubmit: (data: any) => void;
}) {
  const [customerId, setCustomerId] = useState("");
  const [serviceId, setServiceId] = useState("");
  const [startTime, setStartTime] = useState("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({
          customerId: parseInt(customerId),
          serviceId: parseInt(serviceId),
          startTime: new Date(startTime),
        });
        setCustomerId("");
        setServiceId("");
        setStartTime("");
      }}
      className="space-y-4"
    >
      <div>
        <Label>Müşteri</Label>
        <select
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
          required
          className="w-full px-3 py-2 border border-slate-300 rounded-md"
        >
          <option value="">Seçin</option>
          {customers.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <Label>Hizmet</Label>
        <select
          value={serviceId}
          onChange={(e) => setServiceId(e.target.value)}
          required
          className="w-full px-3 py-2 border border-slate-300 rounded-md"
        >
          <option value="">Seçin</option>
          {services.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name} - {s.duration} dk
            </option>
          ))}
        </select>
      </div>
      <div>
        <Label>Başlangıç Saati</Label>
        <Input type="datetime-local" value={startTime} onChange={(e) => setStartTime(e.target.value)} required />
      </div>
      <Button type="submit" className="w-full">
        Randevu Oluştur
      </Button>
    </form>
  );
}

// Icon import
import { Scissors } from "lucide-react";

// Add setLocation import
declare const setLocation: any;
