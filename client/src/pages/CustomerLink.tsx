import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { trpc } from "@/lib/trpc";
import { Copy, Download, Share2, QrCode, Link as LinkIcon, MessageCircle } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
const QRCode = QRCodeSVG;
import { useRef, useState } from "react";
import { toast } from "sonner";
import { useLocation } from "wouter";

export default function CustomerLink() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const barberProfile = trpc.barber.getProfile.useQuery();
  const qrRef = useRef<HTMLDivElement>(null);
  const [customSlug, setCustomSlug] = useState("");

  if (!user) {
    setLocation("/");
    return null;
  }

  const baseUrl = window.location.origin;
  const barberSlug = customSlug || barberProfile.data?.salonName?.toLowerCase().replace(/\s+/g, "-") || "salon";
  const customerLink = `${baseUrl}/${barberSlug}/book`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(customerLink);
    toast.success("Link kopyalandı!");
  };

  const handleDownloadQR = () => {
    const canvas = qrRef.current?.querySelector("canvas") as HTMLCanvasElement;
    if (canvas) {
      const url = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = url;
      link.download = `${barberSlug}-qr-code.png`;
      link.click();
      toast.success("QR kod indirildi!");
    }
  };

  const handleShareWhatsApp = () => {
    const message = `💈 Randevu almak için tıklayın:\n${customerLink}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  const handlePrintQR = () => {
    const canvas = qrRef.current?.querySelector("canvas") as HTMLCanvasElement;
    if (canvas) {
      const url = canvas.toDataURL("image/png");
      const printWindow = window.open("", "", "width=600,height=600");
      if (printWindow) {
        printWindow.document.write(`
          <html>
            <head>
              <title>QR Kod - ${barberProfile.data?.salonName}</title>
              <style>
                body { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; font-family: Arial; }
                img { max-width: 400px; margin-bottom: 20px; }
                h1 { margin: 0 0 10px 0; }
                p { margin: 0; color: #666; }
              </style>
            </head>
            <body>
              <h1>📅 Randevu Alın</h1>
              <img src="${url}" />
              <p>${barberProfile.data?.salonName}</p>
            </body>
          </html>
        `);
        printWindow.document.close();
        printWindow.print();
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Müşteri Linki & QR Kod</h1>
          <p className="text-slate-600">
            Müşterilerinize randevu alma linkini paylaşın. WhatsApp, Instagram veya salon içinde kullanabilirsiniz.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Link Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <LinkIcon className="w-5 h-5" />
                Müşteri Linki
              </CardTitle>
              <CardDescription>Müşterilerinizle paylaşın</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-sm font-medium mb-2 block">Kişisel Slug (Opsiyonel)</Label>
                <div className="flex gap-2">
                  <div className="flex-1 flex items-center bg-slate-100 rounded-md px-3 py-2 text-sm">
                    <span className="text-slate-600">{baseUrl}/</span>
                    <input
                      type="text"
                      value={customSlug}
                      onChange={(e) => setCustomSlug(e.target.value.toLowerCase().replace(/\s+/g, "-"))}
                      placeholder={barberSlug}
                      className="bg-transparent flex-1 outline-none"
                    />
                    <span className="text-slate-600">/book</span>
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium mb-2 block">Tam Link</Label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customerLink}
                    readOnly
                    className="flex-1 px-3 py-2 border border-slate-300 rounded-md text-sm bg-slate-50"
                  />
                  <Button size="sm" variant="outline" onClick={handleCopyLink} className="gap-2">
                    <Copy className="w-4 h-4" />
                    Kopyala
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium">Hızlı Paylaş</Label>
                <div className="grid grid-cols-2 gap-2">
                  <Button onClick={handleShareWhatsApp} className="gap-2 bg-green-600 hover:bg-green-700">
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </Button>
                  <Button variant="outline" className="gap-2">
                    <Share2 className="w-4 h-4" />
                    Instagram Bio
                  </Button>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-900">
                <p className="font-medium mb-1">💡 İpucu:</p>
                <p>
                  Bu linki WhatsApp Business hızlı yanıt olarak ekleyin. Müşteriler "Randevu alabilir miyim?" dediğinde
                  otomatik olarak gönderilir.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* QR Code Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <QrCode className="w-5 h-5" />
                QR Kod
              </CardTitle>
              <CardDescription>Salon içinde kullanın</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-white border-2 border-slate-200 rounded-lg p-6 flex justify-center">
                <div ref={qrRef} className="bg-white p-4">
                  <QRCode
                    value={customerLink}
                    size={200}
                    level="H"
                    includeMargin={true}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium">İşlemler</Label>
                <div className="grid grid-cols-2 gap-2">
                  <Button onClick={handleDownloadQR} variant="outline" className="gap-2">
                    <Download className="w-4 h-4" />
                    İndir
                  </Button>
                  <Button onClick={handlePrintQR} variant="outline" className="gap-2">
                    <Share2 className="w-4 h-4" />
                    Yazdır
                  </Button>
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm text-amber-900">
                <p className="font-medium mb-1">📍 Kullanım Yerleri:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Ayna yanına yapıştırın</li>
                  <li>Kasa masasının yanına koyun</li>
                  <li>Kartvizitlere basın</li>
                  <li>Sosyal medyada paylaşın</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Preview Section */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Müşteri Deneyimi</CardTitle>
            <CardDescription>Müşteriler bu sayfayı görecekler</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg p-6 text-center">
              <div className="inline-block bg-blue-600 text-white rounded-full p-3 mb-4">
                <QrCode className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Randevu Sayfası</h3>
              <p className="text-slate-600 mb-4">
                Müşteriler linke tıkladığında veya QR kodu okuttuktan sonra randevu alma sayfasını görecekler.
              </p>
              <Button disabled className="gap-2">
                <LinkIcon className="w-4 h-4" />
                Sayfayı Görüntüle
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">0</div>
                <p className="text-sm text-slate-600">Link Tıklaması</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">0</div>
                <p className="text-sm text-slate-600">QR Kod Taraması</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">0</div>
                <p className="text-sm text-slate-600">Randevu Oluşturuldu</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
