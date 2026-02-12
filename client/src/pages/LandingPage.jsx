import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Shield, CheckCircle, Zap } from 'lucide-react';
import logo from '../assets/logo.png';

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-background flex flex-col">
            {/* Header */}
            <header className="px-6 h-20 flex items-center justify-between border-b border-border/40 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
                <div className="flex items-center gap-2">
                    <img src={logo} alt="SmartCampus Logo" className="h-10 w-10 object-contain" />
                    <span className="text-xl font-bold tracking-tight">SmartCampus</span>
                </div>
                <div className="flex items-center gap-4">
                    <Link to="/login">
                        <Button variant="ghost" className="font-medium">Sign In</Button>
                    </Link>
                    <Link to="/register">
                        <Button className="rounded-full px-6">Get Started</Button>
                    </Link>
                </div>
            </header>


            {/* Hero Section */}
            <main className="flex-1 relative overflow-hidden">
                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: "url('/hero.png')" }}
                ></div>

                {/* Dark overlay for better text readability - reduced opacity */}
                <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-black/40 to-purple-900/50"></div>

                {/* Floating Decorative Elements */}
                <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

                <section className="relative z-10 py-24 px-6 text-center max-w-6xl mx-auto space-y-10">
                    {/* Badge */}
                    <div className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold transition-all hover:scale-105 border-white/20 bg-white/10 text-white hover:bg-white/15 shadow-sm backdrop-blur-sm">
                        <span className="relative flex h-2 w-2 mr-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                        </span>
                        Fitur Baru: Dukungan Mode Gelap
                    </div>

                    {/* Main Heading with Gradient */}
                    <h1 className="text-6xl md:text-8xl font-bold tracking-tighter">
                        <span className="block text-white mb-2">Manajemen kampus,</span>
                        <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient">
                            disederhanakan.
                        </span>
                    </h1>

                    {/* Subheading */}
                    <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
                        Laporkan masalah fasilitas, lacak permintaan, dan kelola operasi kampus dalam satu platform terpadu.
                        <span className="block mt-2 font-medium text-white/90">Dirancang untuk mahasiswa, staf, dan dosen.</span>
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
                        <Link to="/register">
                            <Button size="lg" className="rounded-full h-14 px-10 text-base font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105 group bg-primary text-primary-foreground hover:bg-primary/90">
                                Mulai bergabung
                                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                        <Link to="/login">
                            <Button size="lg" variant="outline" className="rounded-full h-14 px-10 text-base font-semibold border-2 bg-white/95 text-black hover:bg-white backdrop-blur-sm transition-all hover:scale-105 border-white">
                                Masuk
                            </Button>
                        </Link>
                    </div>

                    {/* Trust Indicators */}
                    <div className="flex items-center justify-center gap-8 pt-8 text-sm text-gray-300">
                        <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-400" />
                            <span>Realtime</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Shield className="h-4 w-4 text-blue-400" />
                            <span>Aman & Privat</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Zap className="h-4 w-4 text-yellow-400" />
                            <span>Sangat cepat</span>
                        </div>
                    </div>
                </section>
            </main>

            {/* Features Grid - Separate section with normal background */}
            <section className="py-16 px-6 max-w-6xl mx-auto grid md:grid-cols-3 gap-8 bg-background">
                <div className="bg-card border rounded-3xl p-8 space-y-4 hover:shadow-lg transition-shadow">
                    <div className="h-12 w-12 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600">
                        <Zap className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold">Pelaporan Instan</h3>
                    <p className="text-muted-foreground">Ambil foto, tandai lokasi, dan kirim laporan dalam hitungan detik.</p>
                </div>
                <div className="bg-card border rounded-3xl p-8 space-y-4 hover:shadow-lg transition-shadow">
                    <div className="h-12 w-12 rounded-2xl bg-green-100 flex items-center justify-center text-green-600">
                        <CheckCircle className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold">Pelacakan Real-time</h3>
                    <p className="text-muted-foreground">Pantau status permintaan Anda dari pengajuan hingga penyelesaian.</p>
                </div>
                <div className="bg-card border rounded-3xl p-8 space-y-4 hover:shadow-lg transition-shadow">
                    <div className="h-12 w-12 rounded-2xl bg-purple-100 flex items-center justify-center text-purple-600">
                        <Shield className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold">Aman & Berbasis Peran</h3>
                    <p className="text-muted-foreground">Dasbor khusus untuk mahasiswa, dosen, dan staf fasilitas.</p>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-8 text-center text-sm text-muted-foreground border-t">
                <p>&copy; 2026 Smart Campus Facilities. Hak cipta dilindungi.</p>
            </footer>
        </div>
    );
};

export default LandingPage;
