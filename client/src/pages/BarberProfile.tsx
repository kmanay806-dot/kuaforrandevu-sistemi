import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Instagram, Facebook, MessageCircle, Globe, Save, Clock, AlertCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useLocation } from "wouter";

const DAYS = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];

export default function BarberProfile() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("social");

  // Sosyal medya state
  const [socialLinks, setSocialLinks] = useState({
    instagram: "@keskes_barber",
    facebook: "KesKes Barber Shop",
    tiktok: "@keskes_barber",
    twitter: "@keskes_barber",
    whatsapp: "+905551234567",
    website: "www.keskes.com",
  });

  // Çalışma saatleri state
  const [workingHours, setWorkingHours] = useState([
    { day: 0, isOpen: false, openTime: "09:00", closeTime: "18:00", breakStart: "12:00", breakEnd: "13:00" },
    { day: 1, isOpen: true, openTime: "09:00", closeTime: "18:00", breakStart: "12:00", breakEnd: "13:00" },
    { day: 2, isOpen: true, openTime: "09:00", closeTime: "18:00", breakStart: "12:00", breakEnd: "13:00" },
    { day: 3, isOpen: true, openTime: "09:00", closeTime: "18:00", breakStart: "12:00", breakEnd: "13:00" },
    { day: 4, isOpen: true, openTime: "09:00", closeTime: "18:00", breakStart: "12:00", breakEnd: "13:00" },
    { day: 5, isOpen: true, openTime: "09:00", closeTime: "18:00", breakStart: "12:00", breakEnd: "13:00" },
    { day: 6, isOpen: true, openTime: "10:00", closeTime: "17:00", breakStart: "13:00", breakEnd: "14:00" },
  ]);

  if (!user) {
    setLocation("/");
    return null;
  }

  const handleSocialChange = (field: string, value: string) => {
    setSocialLinks((prev) => ({ ...prev, [field]: value }));
  };

  const handleWorkingHourChange = (dayIndex: number, field: string, value: any) => {
    setWorkingHours((prev) =>
      prev.map((day, idx) => (idx === dayIndex ? { ...day, [field]: value } : day))
    );
  };

  const handleSaveSocial = () => {
    toast.success("Sosyal medya linkleri kaydedildi!");
  };

  const handleSaveWorkingHours = () => {
    toast.success("Çalışma saatleri kaydedildi!");
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Profil Ayarları</h1>
          <p className="text-slate-600">Salon bilgilerinizi ve çalışma saatlerinizi yönetin</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="social" className="gap-2">
              <Globe className="w-4 h-4" />
              Sosyal Medya
            </TabsTrigger>
            <TabsTrigger value="hours" className="gap-2">
              <Clock className="w-4 h-4" />
              Çalışma Saatleri
            </TabsTrigger>
          </TabsList>

          {/* Sosyal Medya Tab */}
          <TabsContent value="social" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="w-5 h-5" />
                  Sosyal Medya Linkleri
                </CardTitle>
                <CardDescription>Müşterilerinizin sizi sosyal medyada bulmasını sağlayın</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Instagram */}
                <div>
                  <Label className="flex items-center gap-2 mb-2">
                    <Instagram className="w-4 h-4 text-pink-600" />
                    Instagram Kullanıcı Adı
                  </Label>
                  <Input
                    value={socialLinks.instagram}
                    onChange={(e) => handleSocialChange("instagram", e.target.value)}
                    placeholder="@keskes_barber"
                  />
                  <p className="text-xs text-slate-500 mt-1">Örn: @keskes_barber</p>
                </div>

                {/* Facebook */}
                <div>
                  <Label className="flex items-center gap-2 mb-2">
                    <Facebook className="w-4 h-4 text-blue-600" />
                    Facebook Sayfası
                  </Label>
                  <Input
                    value={socialLinks.facebook}
                    onChange={(e) => handleSocialChange("facebook", e.target.value)}
                    placeholder="KesKes Barber Shop"
                  />
                  <p className="text-xs text-slate-500 mt-1">Sayfanızın adı veya URL'si</p>
                </div>

                {/* TikTok */}
                <div>
                  <Label className="flex items-center gap-2 mb-2">
                    <span className="text-black font-bold">TT</span>
                    TikTok Kullanıcı Adı
                  </Label>
                  <Input
                    value={socialLinks.tiktok}
                    onChange={(e) => handleSocialChange("tiktok", e.target.value)}
                    placeholder="@keskes_barber"
                  />
                </div>

                {/* Twitter */}
                <div>
                  <Label className="flex items-center gap-2 mb-2">
                    <span className="text-blue-400 font-bold">𝕏</span>
                    Twitter/X Kullanıcı Adı
                  </Label>
                  <Input
                    value={socialLinks.twitter}
                    onChange={(e) => handleSocialChange("twitter", e.target.value)}
                    placeholder="@keskes_barber"
                  />
                </div>

                {/* WhatsApp */}
                <div>
                  <Label className="flex items-center gap-2 mb-2">
                    <MessageCircle className="w-4 h-4 text-green-600" />
                    WhatsApp Numarası
                  </Label>
                  <Input
                    value={socialLinks.whatsapp}
                    onChange={(e) => handleSocialChange("whatsapp", e.target.value)}
                    placeholder="+905551234567"
                  />
                  <p className="text-xs text-slate-500 mt-1">Ülke kodu ile başlayın: +90...</p>
                </div>

                {/* Website */}
                <div>
                  <Label className="flex items-center gap-2 mb-2">
                    <Globe className="w-4 h-4 text-slate-600" />
                    Web Sitesi
                  </Label>
                  <Input
                    value={socialLinks.website}
                    onChange={(e) => handleSocialChange("website", e.target.value)}
                    placeholder="www.keskes.com"
                  />
                </div>

                <Button onClick={handleSaveSocial} className="w-full gap-2">
                  <Save className="w-4 h-4" />
                  Kaydet
                </Button>
              </CardContent>
            </Card>

            {/* Preview */}
            <Card className="bg-blue-50 border-blue-200">
              <CardHeader>
                <CardTitle className="text-blue-900">Önizleme</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-sm text-blue-800">
                  Bu bilgiler müşteri profil sayfasında gösterilecektir
                </p>
                <div className="flex gap-3 flex-wrap mt-4">
                  {socialLinks.instagram && (
                    <a href={`https://instagram.com/${socialLinks.instagram.replace("@", "")}`} target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:underline text-sm">
                      📷 Instagram
                    </a>
                  )}
                  {socialLinks.facebook && (
                    <a href={`https://facebook.com/${socialLinks.facebook}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-sm">
                      👍 Facebook
                    </a>
                  )}
                  {socialLinks.whatsapp && (
                    <a href={`https://wa.me/${socialLinks.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="text-green-600 hover:underline text-sm">
                      💬 WhatsApp
                    </a>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Çalışma Saatleri Tab */}
          <TabsContent value="hours" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Haftalık Çalışma Saatleri
                </CardTitle>
                <CardDescription>Her gün için açılış ve kapanış saatlerini belirleyin</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {workingHours.map((day, idx) => (
                  <div key={idx} className="border border-slate-200 rounded-lg p-4 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-slate-900">{DAYS[day.day]}</h3>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={day.isOpen}
                          onChange={(e) => handleWorkingHourChange(idx, "isOpen", e.target.checked)}
                          className="w-4 h-4 rounded"
                        />
                        <span className="text-sm text-slate-600">Açık</span>
                      </label>
                    </div>

                    {day.isOpen && (
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className="text-xs mb-1 block">Açılış Saati</Label>
                          <Input
                            type="time"
                            value={day.openTime}
                            onChange={(e) => handleWorkingHourChange(idx, "openTime", e.target.value)}
                          />
                        </div>
                        <div>
                          <Label className="text-xs mb-1 block">Kapanış Saati</Label>
                          <Input
                            type="time"
                            value={day.closeTime}
                            onChange={(e) => handleWorkingHourChange(idx, "closeTime", e.target.value)}
                          />
                        </div>
                        <div>
                          <Label className="text-xs mb-1 block">Ara Başlangıcı</Label>
                          <Input
                            type="time"
                            value={day.breakStart}
                            onChange={(e) => handleWorkingHourChange(idx, "breakStart", e.target.value)}
                          />
                        </div>
                        <div>
                          <Label className="text-xs mb-1 block">Ara Bitişi</Label>
                          <Input
                            type="time"
                            value={day.breakEnd}
                            onChange={(e) => handleWorkingHourChange(idx, "breakEnd", e.target.value)}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                <Button onClick={handleSaveWorkingHours} className="w-full gap-2">
                  <Save className="w-4 h-4" />
                  Kaydet
                </Button>
              </CardContent>
            </Card>

            {/* Info */}
            <Card className="bg-amber-50 border-amber-200">
              <CardContent className="pt-6 flex gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-amber-900">
                  <p className="font-medium mb-1">Müşteri Randevu Sayfasında Kullanılır</p>
                  <p>Müşteriler bu saatlere göre uygun randevu saatlerini görecekler. Ara saatleri de ayarlayarak müşterilerin ara saatlerinde randevu almasını engelleyebilirsiniz.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
