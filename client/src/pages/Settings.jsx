import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { useAuth } from '../context/AuthContext';
import { User, Bell, Shield, Moon } from 'lucide-react';
import { useTheme } from '../components/theme-provider';

const Settings = () => {
    const { user } = useAuth();
    const { theme, setTheme } = useTheme();
    const [activeTab, setActiveTab] = useState('profile');

    return (
        <div className="space-y-6 max-w-4xl mx-auto pb-10">
            <div className="space-y-0.5">
                <h2 className="text-2xl font-bold tracking-tight">Pengaturan</h2>
                <p className="text-muted-foreground">
                    Kelola pengaturan akun Anda dan atur preferensi email.
                </p>
            </div>
            <Separator />

            <div className="flex flex-col md:flex-row lg:space-x-12 lg:space-y-0 space-y-6">
                <aside className="-mx-4 lg:w-1/5 overflow-x-auto md:overflow-visible">
                    <nav className="flex md:flex-col space-x-2 md:space-x-0 md:space-y-1 px-4 md:px-0">
                        <Button
                            variant={activeTab === 'profile' ? "secondary" : "ghost"}
                            className="justify-start"
                            onClick={() => setActiveTab('profile')}
                        >
                            <User className="mr-2 h-4 w-4" />
                            Profil
                        </Button>
                        <Button
                            variant={activeTab === 'account' ? "secondary" : "ghost"}
                            className="justify-start"
                            onClick={() => setActiveTab('account')}
                        >
                            <Shield className="mr-2 h-4 w-4" />
                            Akun
                        </Button>
                        <Button
                            variant={activeTab === 'appearance' ? "secondary" : "ghost"}
                            className="justify-start"
                            onClick={() => setActiveTab('appearance')}
                        >
                            <Moon className="mr-2 h-4 w-4" />
                            Tampilan
                        </Button>
                        <Button
                            variant={activeTab === 'notifications' ? "secondary" : "ghost"}
                            className="justify-start"
                            onClick={() => setActiveTab('notifications')}
                        >
                            <Bell className="mr-2 h-4 w-4" />
                            Notifikasi
                        </Button>
                    </nav>
                </aside>

                <div className="flex-1 lg:max-w-2xl">
                    {activeTab === 'profile' && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-medium">Profil</h3>
                                <p className="text-sm text-muted-foreground mb-4">
                                    Ini adalah cara orang lain melihat Anda di situs ini.
                                </p>
                                <Separator className="my-4" />
                            </div>

                            <div className="space-y-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="username">Nama Pengguna</Label>
                                    <Input id="username" defaultValue={user?.username} readOnly className="bg-muted" />
                                    <p className="text-[0.8rem] text-muted-foreground">
                                        Ini adalah nama tampilan publik Anda. Bisa nama asli atau nama samaran.
                                    </p>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input id="email" defaultValue={user?.email || "user@example.com"} />
                                    <p className="text-[0.8rem] text-muted-foreground">
                                        Anda dapat mengelola alamat email terverifikasi di pengaturan email Anda.
                                    </p>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="bio">Bio</Label>
                                    <Input id="bio" placeholder="Ceritakan sedikit tentang diri Anda" />
                                </div>
                            </div>
                            <div className="flex justify-end">
                                <Button>Simpan perubahan</Button>
                            </div>
                        </div>
                    )}

                    {activeTab === 'appearance' && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-medium">Tampilan</h3>
                                <p className="text-sm text-muted-foreground mb-4">
                                    Sesuaikan tampilan dan nuansa aplikasi. Beralih otomatis antara tema siang dan malam.
                                </p>
                                <Separator className="my-4" />
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between rounded-lg border p-4">
                                    <div className="space-y-0.5">
                                        <Label className="text-base">Mode Gelap</Label>
                                        <p className="text-sm text-muted-foreground">
                                            Aktifkan mode gelap untuk pengalaman menonton yang lebih baik di malam hari.
                                        </p>
                                    </div>
                                    <Switch
                                        checked={theme === 'dark'}
                                        onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'notifications' && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-medium">Notifikasi</h3>
                                <p className="text-sm text-muted-foreground mb-4">
                                    Konfigurasikan cara Anda menerima notifikasi.
                                </p>
                                <Separator className="my-4" />
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between rounded-lg border p-4">
                                    <div className="space-y-0.5">
                                        <Label className="text-base">Email Komunikasi</Label>
                                        <p className="text-sm text-muted-foreground">
                                            Terima email tentang aktivitas akun.
                                        </p>
                                    </div>
                                    <Switch defaultChecked />
                                </div>
                                <div className="flex items-center justify-between rounded-lg border p-4">
                                    <div className="space-y-0.5">
                                        <Label className="text-base">Email Pemasaran</Label>
                                        <p className="text-sm text-muted-foreground">
                                            Terima email tentang produk baru, fitur, dan lainnya.
                                        </p>
                                    </div>
                                    <Switch />
                                </div>
                            </div>
                        </div>
                    )}
                    {activeTab === 'account' && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-medium">Akun</h3>
                                <p className="text-sm text-muted-foreground mb-4">
                                    Perbarui pengaturan akun Anda. Atur bahasa dan zona waktu pilihan Anda.
                                </p>
                                <Separator className="my-4" />
                            </div>
                            <div className="space-y-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="role">Peran</Label>
                                    <Input id="role" defaultValue={user?.role} readOnly className="bg-muted" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="language">Bahasa</Label>
                                    <Input id="language" defaultValue="Bahasa Indonesia" />
                                </div>
                            </div>
                            <div className="flex justify-end">
                                <Button variant="destructive">Hapus Akun</Button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Settings;
