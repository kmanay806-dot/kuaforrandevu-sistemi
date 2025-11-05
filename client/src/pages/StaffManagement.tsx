import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Users, Plus, Edit2, Trash2, CheckCircle, XCircle, TrendingUp } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useLocation } from "wouter";

interface StaffMember {
  id: number;
  name: string;
  position: string;
  phone: string;
  joinDate: string;
  isActive: boolean;
  commissionPercentage: number;
  monthlyIncome: number;
  appointmentCount: number;
}

export default function StaffManagement() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [staff, setStaff] = useState<StaffMember[]>([
    {
      id: 1,
      name: "Ahmet Yılmaz",
      position: "Kuaför",
      phone: "05551234567",
      joinDate: "2024-01-15",
      isActive: true,
      commissionPercentage: 20,
      monthlyIncome: 15000,
      appointmentCount: 45,
    },
    {
      id: 2,
      name: "Mehmet Kaya",
      position: "Kuaför",
      phone: "05552345678",
      joinDate: "2024-03-20",
      isActive: true,
      commissionPercentage: 20,
      monthlyIncome: 12000,
      appointmentCount: 35,
    },
    {
      id: 3,
      name: "Fatih Demir",
      position: "Usta",
      phone: "05553456789",
      joinDate: "2024-02-10",
      isActive: true,
      commissionPercentage: 25,
      monthlyIncome: 18000,
      appointmentCount: 52,
    },
  ]);

  const [newStaff, setNewStaff] = useState({
    name: "",
    position: "Kuaför",
    phone: "",
    commissionPercentage: "20",
  });

  const [editingId, setEditingId] = useState<number | null>(null);

  if (!user) {
    setLocation("/");
    return null;
  }

  const handleAddStaff = () => {
    if (!newStaff.name || !newStaff.phone) {
      toast.error("Lütfen tüm alanları doldurun");
      return;
    }

    const staffMember: StaffMember = {
      id: Math.max(...staff.map((s) => s.id), 0) + 1,
      name: newStaff.name,
      position: newStaff.position,
      phone: newStaff.phone,
      joinDate: new Date().toISOString().split("T")[0],
      isActive: true,
      commissionPercentage: parseInt(newStaff.commissionPercentage),
      monthlyIncome: 0,
      appointmentCount: 0,
    };

    setStaff([...staff, staffMember]);
    setNewStaff({ name: "", position: "Kuaför", phone: "", commissionPercentage: "20" });
    toast.success("Çalışan eklendi!");
  };

  const handleDeleteStaff = (id: number) => {
    setStaff(staff.filter((s) => s.id !== id));
    toast.success("Çalışan silindi!");
  };

  const handleToggleActive = (id: number) => {
    setStaff(
      staff.map((s) => (s.id === id ? { ...s, isActive: !s.isActive } : s))
    );
  };

  const totalIncome = staff.reduce((sum, s) => sum + s.monthlyIncome, 0);
  const totalAppointments = staff.reduce((sum, s) => sum + s.appointmentCount, 0);

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 md:py-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2 flex items-center gap-2">
            <Users className="w-6 md:w-8 h-6 md:h-8" />
            Çalışan Yönetimi
          </h1>
          <p className="text-slate-600 text-sm md:text-base">Salon çalışanlarını yönetin ve gelirlerini takip edin</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 mb-8">
          <Card>
            <CardHeader className="pb-2 md:pb-3">
              <CardTitle className="text-xs md:text-sm font-medium text-slate-600">Toplam Çalışan</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl md:text-3xl font-bold text-slate-900">{staff.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2 md:pb-3">
              <CardTitle className="text-xs md:text-sm font-medium text-slate-600">Toplam Randevu</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl md:text-3xl font-bold text-slate-900">{totalAppointments}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2 md:pb-3">
              <CardTitle className="text-xs md:text-sm font-medium text-slate-600">Toplam Gelir</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl md:text-3xl font-bold text-slate-900">₺{(totalIncome / 100).toFixed(0)}</div>
            </CardContent>
          </Card>
        </div>

        {/* Add Staff Dialog */}
        <Dialog>
          <DialogTrigger asChild>
            <Button className="w-full md:w-auto gap-2 mb-8">
              <Plus className="w-4 h-4" />
              Çalışan Ekle
            </Button>
          </DialogTrigger>
          <DialogContent className="w-[95vw] md:w-full">
            <DialogHeader>
              <DialogTitle>Yeni Çalışan Ekle</DialogTitle>
              <DialogDescription>Salon çalışanlarınızı sisteme ekleyin</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label className="text-sm">Ad Soyad</Label>
                <Input
                  value={newStaff.name}
                  onChange={(e) => setNewStaff({ ...newStaff, name: e.target.value })}
                  placeholder="Ahmet Yılmaz"
                  className="text-sm"
                />
              </div>
              <div>
                <Label className="text-sm">Pozisyon</Label>
                <select
                  value={newStaff.position}
                  onChange={(e) => setNewStaff({ ...newStaff, position: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm"
                >
                  <option>Kuaför</option>
                  <option>Usta</option>
                  <option>Asistan</option>
                </select>
              </div>
              <div>
                <Label className="text-sm">Telefon</Label>
                <Input
                  value={newStaff.phone}
                  onChange={(e) => setNewStaff({ ...newStaff, phone: e.target.value })}
                  placeholder="05551234567"
                  className="text-sm"
                />
              </div>
              <div>
                <Label className="text-sm">Komisyon Yüzdesi (%)</Label>
                <Input
                  type="number"
                  value={newStaff.commissionPercentage}
                  onChange={(e) => setNewStaff({ ...newStaff, commissionPercentage: e.target.value })}
                  placeholder="20"
                  className="text-sm"
                />
              </div>
              <Button onClick={handleAddStaff} className="w-full text-sm">
                Ekle
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Staff List */}
        <div className="space-y-3 md:space-y-4">
          {staff.map((member) => (
            <Card key={member.id} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-4 md:pt-6">
                <div className="space-y-3 md:space-y-4">
                  {/* Header Row */}
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-slate-900 text-sm md:text-base break-words">{member.name}</h3>
                      <p className="text-xs md:text-sm text-slate-600">{member.position}</p>
                    </div>
                    <div className="flex gap-1 flex-shrink-0">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleToggleActive(member.id)}
                        className="h-8 w-8 p-0"
                      >
                        {member.isActive ? (
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        ) : (
                          <XCircle className="w-4 h-4 text-red-600" />
                        )}
                      </Button>
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDeleteStaff(member.id)}
                        className="h-8 w-8 p-0"
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </Button>
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3 text-xs md:text-sm">
                    <div>
                      <p className="text-slate-500">Telefon</p>
                      <p className="font-medium text-slate-900">{member.phone}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">Komisyon</p>
                      <p className="font-medium text-slate-900">%{member.commissionPercentage}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">Randevu</p>
                      <p className="font-medium text-slate-900">{member.appointmentCount}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">Aylık Gelir</p>
                      <p className="font-medium text-green-600">₺{(member.monthlyIncome / 100).toFixed(0)}</p>
                    </div>
                  </div>

                  {/* Join Date */}
                  <p className="text-xs text-slate-500">
                    Katılma: {new Date(member.joinDate).toLocaleDateString("tr-TR")}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tips */}
        <Card className="mt-8 bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-sm md:text-base text-blue-900">💡 İpuçları</CardTitle>
          </CardHeader>
          <CardContent className="text-blue-900 space-y-1 text-xs md:text-sm">
            <p>• Çalışanların komisyon yüzdesini ayarlayarak gelirlerini kontrol edin</p>
            <p>• Aktif/Pasif durumunu değiştirerek çalışanları yönetin</p>
            <p>• Her çalışanın randevuları ve geliri otomatik takip edilir</p>
            <p>• Çalışan raporlarını ay sonu rapor sayfasında görebilirsiniz</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
