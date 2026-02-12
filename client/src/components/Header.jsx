import { Search, Bell, PanelLeft, Sun, Moon } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuth } from '../context/AuthContext';
import { Input } from '@/components/ui/input';
import { useTheme } from './theme-provider';

const Header = ({ onToggleSidebar }) => {
    const { user } = useAuth();
    const { theme, setTheme } = useTheme();

    // Mock notifications - you can replace this with real data
    const notifications = [
        { id: 1, title: 'Laporan baru ditugaskan', message: 'AC rusak di Ruang 304', time: '5 menit lalu', unread: true },
        { id: 2, title: 'Laporan diselesaikan', message: 'Masalah pipa diperbaiki', time: '1 jam lalu', unread: true },
        { id: 3, title: 'Pembaruan sistem', message: 'Fitur baru tersedia', time: '2 jam lalu', unread: false },
    ];

    const unreadCount = notifications.filter(n => n.unread).length;

    return (
        <header className="h-20 bg-background flex items-center justify-between px-8 sticky top-0 z-10 border-border/50">
            {/* Left Side - Menu Toggle */}
            <Button
                variant="ghost"
                size="icon"
                onClick={onToggleSidebar}
                className="text-muted-foreground hover:text-foreground"
            >
                <PanelLeft className="h-5 w-5" />
            </Button>

            {/* Right Side Actions */}
            <div className="flex items-center gap-6">
                {/* Pill-shaped Theme Toggle */}
                <div
                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                    className="relative w-16 h-8 bg-muted rounded-full cursor-pointer transition-colors hover:bg-muted/80 border border-border/50"
                >
                    <div className={`absolute top-0.5 ${theme === "dark" ? "left-0.5" : "left-[calc(100%-2rem+0.125rem)]"} w-7 h-7 bg-background rounded-full shadow-sm transition-all duration-300 flex items-center justify-center border border-border/50`}>
                        {theme === "dark" ? (
                            <Moon className="h-3.5 w-3.5 text-foreground" />
                        ) : (
                            <Sun className="h-3.5 w-3.5 text-foreground" />
                        )}
                    </div>
                </div>

                {/* Notification Dropdown */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="relative">
                            <Bell className="h-5 w-5" />
                            {unreadCount > 0 && (
                                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-destructive ring-2 ring-background"></span>
                            )}
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-80">
                        <DropdownMenuLabel className="flex items-center justify-between">
                            <span>Notifikasi</span>
                            {unreadCount > 0 && (
                                <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                                    {unreadCount} baru
                                </span>
                            )}
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        {notifications.length > 0 ? (
                            notifications.map((notification) => (
                                <DropdownMenuItem key={notification.id} className="flex flex-col items-start gap-1 p-3 cursor-pointer">
                                    <div className="flex items-start justify-between w-full">
                                        <span className="font-semibold text-sm">{notification.title}</span>
                                        {notification.unread && (
                                            <span className="h-2 w-2 rounded-full bg-primary mt-1"></span>
                                        )}
                                    </div>
                                    <span className="text-xs text-muted-foreground">{notification.message}</span>
                                    <span className="text-xs text-muted-foreground/60">{notification.time}</span>
                                </DropdownMenuItem>
                            ))
                        ) : (
                            <div className="p-4 text-center text-sm text-muted-foreground">
                                Tidak ada notifikasi
                            </div>
                        )}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="justify-center text-primary cursor-pointer">
                            Lihat semua notifikasi
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>

                <div className="flex items-center gap-3 pl-6 border-l">
                    <Avatar className="h-10 w-10 border-2 border-background shadow-sm cursor-pointer">
                        <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${user?.username}`} />
                        <AvatarFallback>{user?.username?.[0]?.toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="hidden md:block">
                        <p className="text-sm font-semibold text-foreground">{user?.username}</p>
                        <p className="text-xs text-muted-foreground capitalize">{user?.role}</p>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
