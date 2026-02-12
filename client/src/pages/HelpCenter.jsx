import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Mail, Phone, MessageSquare } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const HelpCenter = () => {
    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-10">
            {/* Header Section */}
            <div className="text-center space-y-4">
                <h1 className="text-3xl font-bold tracking-tight">Bagaimana kami dapat membantu Anda?</h1>
                <div className="relative max-w-lg mx-auto">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                        placeholder="Cari jawaban..."
                        className="pl-10 h-12 rounded-full border-muted bg-background shadow-sm"
                    />
                </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                        <div className="p-2 bg-primary/10 rounded-full">
                            <MessageSquare className="h-6 w-6 text-primary" />
                        </div>
                        <CardTitle className="text-base font-semibold">Obrolan Langsung</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">Ngobrol dengan tim dukungan kami secara real-time.</p>
                    </CardContent>
                </Card>
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                        <div className="p-2 bg-primary/10 rounded-full">
                            <Mail className="h-6 w-6 text-primary" />
                        </div>
                        <CardTitle className="text-base font-semibold">Dukungan Email</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">Dapatkan respons dalam 24 jam.</p>
                    </CardContent>
                </Card>
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                        <div className="p-2 bg-primary/10 rounded-full">
                            <Phone className="h-6 w-6 text-primary" />
                        </div>
                        <CardTitle className="text-base font-semibold">Dukungan Telepon</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">Hubungi kami langsung untuk masalah mendesak.</p>
                    </CardContent>
                </Card>
            </div>

            {/* FAQ Section */}
            <div className="space-y-4">
                <h2 className="text-2xl font-bold tracking-tight">Pertanyaan yang Sering Diajukan</h2>
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger>Bagaimana cara mengirimkan laporan fasilitas baru?</AccordionTrigger>
                        <AccordionContent>
                            Navigasi ke halaman "Buat Laporan" dari menu samping. Isi detail yang diperlukan termasuk lokasi, jenis masalah, dan deskripsi. Anda juga dapat melampirkan foto untuk membantu kami mengidentifikasi masalah lebih cepat.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>Bagaimana cara melacak status laporan saya?</AccordionTrigger>
                        <AccordionContent>
                            Anda dapat melihat semua laporan yang Anda kirimkan di bagian "Laporan Saya". Status setiap laporan (Menunggu, Sedang Diproses, Terselesaikan) akan diperbarui oleh staf fasilitas saat mereka mengerjakannya.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger>Apa yang harus saya lakukan jika lupa kata sandi?</AccordionTrigger>
                        <AccordionContent>
                            Saat ini, silakan hubungi meja administrasi TI untuk meminta reset kata sandi. Kami sedang mengerjakan fitur reset kata sandi mandiri segera.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                        <AccordionTrigger>Bisakah saya memperbarui laporan setelah mengirimkannya?</AccordionTrigger>
                        <AccordionContent>
                            Setelah dikirim, Anda tidak dapat mengedit detail laporan secara langsung. Namun, Anda dapat menambahkan komentar atau menghubungi dukungan jika Anda perlu memberikan informasi tambahan.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>

            <div className="text-center pt-8 space-y-4">
                <p className="text-muted-foreground">Masih tidak dapat menemukan yang Anda cari?</p>
                <Button>Hubungi Tim Dukungan</Button>
            </div>
        </div>
    );
};

export default HelpCenter;
