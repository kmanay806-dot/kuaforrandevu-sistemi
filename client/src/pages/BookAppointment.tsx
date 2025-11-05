import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar, Clock, User, Phone, Mail, CheckCircle, MessageCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const DAYS = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
const HOURS = Array.from({ length: 10 }, (_, i) => `${(i + 9).toString().padStart(2, "0")}:00`);

interface TimeSlot {
  time: string;
  available: boolean;
}

export default function BookAppointment() {
  const [step, setStep] = useState<"calendar" | "service" | "customer" | "confirm">("calendar");
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [selectedService, setSelectedService] = useState<string>("");
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    phone: "",
    email: "",
    notes: "",
  });

  // Örnek veriler
  const services = [
    { id: 1, name: "Saç Kesimi", duration: 30, price: 50 },
    { id: 2, name: "Saç + Sakal", duration: 45, price: 75 },
    { id: 3, name: "Sakal Traşı", duration: 20, price: 30 },
    { id: 4, name: "Saç Boyası", duration: 60, price: 100 },
    { id: 5, name: "Masaj", duration: 30, price: 40 },
  ];

  const salonName = "KesKes Barber Shop";

  // Boş saatleri al
  const getAvailableSlots = (): TimeSlot[] => {
    return HOURS.map((time) => ({
      time,
      available: Math.random() > 0.3, // %70 ihtimalle boş
    }));
  };

  // Gelecek 14 günü al
  const getAvailableDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 14; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() + i);
      const dateStr = date.toISOString().split("T")[0];
      const dayName = DAYS[date.getDay()];
      dates.push({
        date: dateStr,
        day: dayName,
        dayNum: date.getDate(),
        month: date.getMonth() + 1,
      });
    }
    return dates;
  };

  const handleBookAppointment = () => {
    if (!customerInfo.name || !customerInfo.phone) {
      toast.error("Lütfen adınız ve telefon numaranızı girin");
      return;
    }

    // WhatsApp mesajı oluştur
    const service = services.find((s) => s.id === parseInt(selectedService));
    const dateObj = new Date(selectedDate);
    const dateStr = dateObj.toLocaleDateString("tr-TR");
    
    const message = `Merhaba! ${salonName}'de randevu almak istiyorum.\n\n📅 Tarih: ${dateStr}\n🕐 Saat: ${selectedTime}\n✂️ Hizmet: ${service?.name}\n👤 Adım: ${customerInfo.name}\n📞 Telefon: ${customerInfo.phone}${customerInfo.notes ? `\n📝 Not: ${customerInfo.notes}` : ""}`;

    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");

    toast.success("Randevu talebiniz WhatsApp ile gönderildi!");
    setTimeout(() => {
      setStep("calendar");
      setSelectedDate("");
      setSelectedTime("");
      setSelectedService("");
      setCustomerInfo({ name: "", phone: "", email: "", notes: "" });
    }, 2000);
  };

  const availableDates = getAvailableDates();
  const availableSlots = getAvailableSlots();
  const selectedServiceData = services.find((s) => s.id === parseInt(selectedService));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4 md:py-12">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">{salonName}</h1>
          <p className="text-slate-600 text-sm md:text-base">Kolayca randevu alın</p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-between mb-8 gap-2">
          {[
            { id: "calendar", label: "Tarih" },
            { id: "service", label: "Hizmet" },
            { id: "customer", label: "Bilgi" },
            { id: "confirm", label: "Onay" },
          ].map((s, idx) => (
            <div key={s.id} className="flex-1">
              <div
                className={`text-xs md:text-sm font-medium text-center p-2 md:p-3 rounded-lg transition-all ${
                  step === s.id
                    ? "bg-blue-500 text-white"
                    : ["calendar", "service", "customer"].includes(step) &&
                      ["calendar", "service", "customer", "confirm"].indexOf(step) >=
                        ["calendar", "service", "customer", "confirm"].indexOf(s.id)
                    ? "bg-green-500 text-white"
                    : "bg-slate-200 text-slate-600"
                }`}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Step 1: Calendar */}
        {step === "calendar" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
                <Calendar className="w-5 h-5" />
                Tarih Seçin
              </CardTitle>
              <CardDescription className="text-xs md:text-sm">Uygun bir tarih ve saati seçin</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Tarih Seçimi */}
              <div>
                <Label className="text-sm md:text-base mb-3 block font-semibold">Tarih</Label>
                <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                  {availableDates.map((d) => (
                    <button
                      key={d.date}
                      onClick={() => setSelectedDate(d.date)}
                      className={`p-2 md:p-3 rounded-lg text-xs md:text-sm font-medium transition-all ${
                        selectedDate === d.date
                          ? "bg-blue-500 text-white"
                          : "bg-slate-100 text-slate-900 hover:bg-slate-200"
                      }`}
                    >
                      <div className="text-xs">{d.day.substring(0, 3)}</div>
                      <div className="text-lg md:text-xl font-bold">{d.dayNum}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Saat Seçimi */}
              {selectedDate && (
                <div>
                  <Label className="text-sm md:text-base mb-3 block font-semibold flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Saat
                  </Label>
                  <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
                    {availableSlots.map((slot) => (
                      <button
                        key={slot.time}
                        onClick={() => slot.available && setSelectedTime(slot.time)}
                        disabled={!slot.available}
                        className={`p-2 md:p-3 rounded-lg text-xs md:text-sm font-medium transition-all ${
                          !slot.available
                            ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                            : selectedTime === slot.time
                            ? "bg-blue-500 text-white"
                            : "bg-slate-100 text-slate-900 hover:bg-slate-200"
                        }`}
                      >
                        {slot.time}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Devam Butonu */}
              <Button
                onClick={() => setStep("service")}
                disabled={!selectedDate || !selectedTime}
                className="w-full text-sm md:text-base"
              >
                Devam Et
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Service */}
        {step === "service" && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg md:text-xl">✂️ Hizmet Seçin</CardTitle>
              <CardDescription className="text-xs md:text-sm">Hangi hizmeti almak istiyorsunuz?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {services.map((service) => (
                <button
                  key={service.id}
                  onClick={() => setSelectedService(service.id.toString())}
                  className={`w-full p-3 md:p-4 rounded-lg border-2 transition-all text-left ${
                    selectedService === service.id.toString()
                      ? "border-blue-500 bg-blue-50"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <p className="font-semibold text-slate-900 text-sm md:text-base">{service.name}</p>
                      <p className="text-xs md:text-sm text-slate-600">{service.duration} dakika</p>
                    </div>
                    <p className="font-bold text-blue-600 text-sm md:text-base whitespace-nowrap">₺{service.price}</p>
                  </div>
                </button>
              ))}

              <div className="flex gap-2 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setStep("calendar")}
                  className="flex-1 text-sm md:text-base"
                >
                  Geri
                </Button>
                <Button
                  onClick={() => setStep("customer")}
                  disabled={!selectedService}
                  className="flex-1 text-sm md:text-base"
                >
                  Devam Et
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Customer Info */}
        {step === "customer" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
                <User className="w-5 h-5" />
                Bilgileriniz
              </CardTitle>
              <CardDescription className="text-xs md:text-sm">Lütfen iletişim bilgilerinizi girin</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Ad Soyad *</Label>
                <Input
                  value={customerInfo.name}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                  placeholder="Adınızı girin"
                  className="text-sm"
                />
              </div>

              <div>
                <Label className="text-sm font-medium">Telefon *</Label>
                <Input
                  value={customerInfo.phone}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                  placeholder="05551234567"
                  className="text-sm"
                />
              </div>

              <div>
                <Label className="text-sm font-medium">Email (Opsiyonel)</Label>
                <Input
                  value={customerInfo.email}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                  placeholder="example@mail.com"
                  type="email"
                  className="text-sm"
                />
              </div>

              <div>
                <Label className="text-sm font-medium">Notlar (Opsiyonel)</Label>
                <textarea
                  value={customerInfo.notes}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, notes: e.target.value })}
                  placeholder="Özel istekleriniz varsa yazın..."
                  className="w-full p-2 border border-slate-300 rounded-md text-sm"
                  rows={3}
                />
              </div>

              <div className="flex gap-2 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setStep("service")}
                  className="flex-1 text-sm"
                >
                  Geri
                </Button>
                <Button
                  onClick={() => setStep("confirm")}
                  disabled={!customerInfo.name || !customerInfo.phone}
                  className="flex-1 text-sm"
                >
                  Devam Et
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Confirm */}
        {step === "confirm" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
                <CheckCircle className="w-5 h-5 text-green-600" />
                Randevu Özeti
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Özet Bilgiler */}
              <div className="space-y-4">
                <div className="p-3 md:p-4 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-600 mb-1 font-medium">Tarih ve Saat</p>
                  <p className="text-sm md:text-base font-semibold text-slate-900">
                    {new Date(selectedDate).toLocaleDateString("tr-TR", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}{" "}
                    - {selectedTime}
                  </p>
                </div>

                <div className="p-3 md:p-4 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-600 mb-1 font-medium">Hizmet</p>
                  <p className="text-sm md:text-base font-semibold text-slate-900">{selectedServiceData?.name}</p>
                  <p className="text-xs text-slate-600">{selectedServiceData?.duration} dakika</p>
                </div>

                <div className="p-3 md:p-4 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-600 mb-1 font-medium">Müşteri Bilgisi</p>
                  <p className="text-sm md:text-base font-semibold text-slate-900">{customerInfo.name}</p>
                  <p className="text-xs text-slate-600">{customerInfo.phone}</p>
                </div>

                <div className="p-3 md:p-4 bg-blue-50 border border-blue-200 rounded-lg flex gap-3">
                  <MessageCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-blue-900">
                    <p className="font-medium">Randevu onayı WhatsApp ile gönderilecektir</p>
                    <p className="text-xs mt-1">Lütfen telefon numaranızın doğru olduğundan emin olun</p>
                  </div>
                </div>
              </div>

              {/* Butonlar */}
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => setStep("customer")}
                  className="flex-1 text-sm md:text-base"
                >
                  Geri
                </Button>
                <Button
                  onClick={handleBookAppointment}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-sm md:text-base gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp ile Gönder
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Footer */}
        <div className="mt-8 text-center text-xs md:text-sm text-slate-600">
          <p className="font-medium">{salonName}</p>
          <p>📞 Telefon: 0555 123 45 67</p>
        </div>
      </div>
    </div>
  );
}
