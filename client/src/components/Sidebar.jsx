import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, FilePlus, List, LogOut, Settings, HelpCircle, ChevronLeft, ChevronRight, Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useTheme } from './theme-provider';
import logo from '../assets/logo.png';

const Sidebar = ({ isCollapsed, onToggle }) => {
    const { user, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    const isActive = (path) => location.pathname === path;

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <aside
            className={cn(
                "bg-background/95 backdrop-blur-sm border-none h-screen hidden md:flex flex-col flex-shrink-0 sticky top-0 transition-all duration-300 relative z-50",
                isCollapsed ? "w-20 items-center" : "w-72" // Made sidebar slightly wider for better pill proportions
            )}
        >


            {/* Logo Area - Simplified */}
            <div className={cn("px-6 py-6 flex items-center mb-4", isCollapsed ? "justify-center px-0" : "justify-start")}>
                <Link to={user.role === 'Student' ? "/my-reports" : "/staff-dashboard"} className="flex items-center gap-3 overflow-hidden outline-none focus:outline-none group">
                    <img src={logo} alt="SmartCampus Logo" className={cn("object-contain", isCollapsed ? "h-10 w-10" : "h-12 w-12")} />
                    {!isCollapsed && (
                        <div className="flex flex-col">
                            <span className="text-base font-bold tracking-tight leading-tight">Smart</span>
                            <span className="text-base font-bold tracking-tight text-primary leading-tight">Campus</span>
                        </div>
                    )}
                </Link>
            </div>

            <div className="flex-1 overflow-y-auto overflow-x-hidden py-2 px-4 space-y-8 w-full scrollbar-none">
                {/* Main Menu */}
                <div className="w-full">
                    {!isCollapsed && <h3 className="mb-3 px-4 text-[10px] font-bold uppercase tracking-wider text-muted-foreground/60">Menu</h3>}
                    <nav className="space-y-1 w-full">

                        {(user.role === 'Student' || user.role === 'Lecturer') && (
                            <>
                                <Link to="/create-report" title="Buat Laporan" className="block w-full">
                                    <Button
                                        variant="ghost"
                                        className={cn(
                                            "w-full justify-start h-12 rounded-full px-4 mb-1 transition-all duration-200",
                                            isActive('/create-report')
                                                ? "bg-primary/10 text-primary font-bold hover:bg-primary/15"
                                                : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
                                            isCollapsed && "justify-center px-0 w-12 mx-auto"
                                        )}
                                    >
                                        <FilePlus className={cn("h-5 w-5", !isCollapsed && "mr-3")} />
                                        {!isCollapsed && "Buat Laporan"}
                                    </Button>
                                </Link>
                                <Link to="/my-reports" title="Laporan Saya" className="block w-full">
                                    <Button
                                        variant="ghost"
                                        className={cn(
                                            "w-full justify-start h-12 rounded-full px-4 mb-1 transition-all duration-200",
                                            isActive('/my-reports')
                                                ? "bg-primary/10 text-primary font-bold hover:bg-primary/15"
                                                : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
                                            isCollapsed && "justify-center px-0 w-12 mx-auto"
                                        )}
                                    >
                                        <List className={cn("h-5 w-5", !isCollapsed && "mr-3")} />
                                        {!isCollapsed && "Laporan Saya"}
                                    </Button>
                                </Link>
                            </>
                        )}

                        {user.role === 'FacilitiesStaff' && (
                            <Link to="/staff-dashboard" title="Dasbor" className="block w-full">
                                <Button
                                    variant="ghost"
                                    className={cn(
                                        "w-full justify-start h-12 rounded-full px-4 mb-1 transition-all duration-200",
                                        isActive('/staff-dashboard')
                                            ? "bg-primary/10 text-primary font-bold hover:bg-primary/15"
                                            : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
                                        isCollapsed && "justify-center px-0 w-12 mx-auto"
                                    )}
                                >
                                    <LayoutDashboard className={cn("h-5 w-5", !isCollapsed && "mr-3")} />
                                    {!isCollapsed && "Dasbor"}
                                </Button>
                            </Link>
                        )}
                    </nav>
                </div>

                {/* Settings & Support */}
                <div className="w-full">
                    {!isCollapsed && <h3 className="mb-3 px-4 text-[10px] font-bold uppercase tracking-wider text-muted-foreground/60">Bantuan</h3>}
                    <nav className="space-y-1 w-full">


                        <Link to="/settings" title="Pengaturan" className="block w-full">
                            <Button variant="ghost" className={cn(
                                "w-full justify-start h-12 rounded-full px-4 mb-1 transition-all duration-200",
                                isActive('/settings')
                                    ? "bg-primary/10 text-primary font-bold hover:bg-primary/15"
                                    : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
                                isCollapsed && "justify-center px-0 w-12 mx-auto"
                            )}>
                                <Settings className={cn("h-5 w-5", !isCollapsed && "mr-3")} />
                                {!isCollapsed && "Pengaturan"}
                            </Button>
                        </Link>
                        <Link to="/help-center" title="Pusat Bantuan" className="block w-full">
                            <Button variant="ghost" className={cn(
                                "w-full justify-start h-12 rounded-full px-4 mb-1 transition-all duration-200",
                                isActive('/help-center')
                                    ? "bg-primary/10 text-primary font-bold hover:bg-primary/15"
                                    : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
                                isCollapsed && "justify-center px-0 w-12 mx-auto"
                            )}>
                                <HelpCircle className={cn("h-5 w-5", !isCollapsed && "mr-3")} />
                                {!isCollapsed && "Pusat Bantuan"}
                            </Button>
                        </Link>

                        <div className="pt-4 mt-4 border-t border-border/50">
                            <Button
                                variant="ghost"
                                className={cn(
                                    "w-full justify-start h-12 rounded-full px-4 mb-1 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all duration-200",
                                    isCollapsed && "justify-center px-0 w-12 mx-auto"
                                )}
                                onClick={handleLogout}
                                title="Keluar"
                            >
                                <LogOut className={cn("h-5 w-5", !isCollapsed && "mr-3")} />
                                {!isCollapsed && "Keluar"}
                            </Button>
                        </div>
                    </nav>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
