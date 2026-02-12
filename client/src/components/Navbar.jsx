import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { LayoutDashboard, FilePlus, List, LogOut, User } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (!user) return null;

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <div className="flex items-center gap-8">
                    <Link to="/dashboard" className="flex items-center gap-2 text-xl font-bold tracking-tight hover:text-primary transition-colors">
                        <div className="rounded-lg bg-primary p-1">
                            <LayoutDashboard className="h-5 w-5 text-primary-foreground" />
                        </div>
                        Smart Campus
                    </Link>
                    <div className="hidden md:flex items-center gap-6">
                        <Link
                            to="/dashboard"
                            className={`text-sm font-medium transition-colors hover:text-primary ${isActive('/dashboard') ? 'text-primary' : 'text-muted-foreground'}`}
                        >
                            Dashboard
                        </Link>
                        {user.role === 'Student' && (
                            <>
                                <Link
                                    to="/create-report"
                                    className={`text-sm font-medium transition-colors hover:text-primary ${isActive('/create-report') ? 'text-primary' : 'text-muted-foreground'}`}
                                >
                                    Report Issue
                                </Link>
                                <Link
                                    to="/my-reports"
                                    className={`text-sm font-medium transition-colors hover:text-primary ${isActive('/my-reports') ? 'text-primary' : 'text-muted-foreground'}`}
                                >
                                    My Reports
                                </Link>
                            </>
                        )}
                        {(user.role === 'FacilitiesStaff' || user.role === 'Lecturer') && (
                            <Link
                                to="/staff-dashboard"
                                className={`text-sm font-medium transition-colors hover:text-primary ${isActive('/staff-dashboard') ? 'text-primary' : 'text-muted-foreground'}`}
                            >
                                Staff Dashboard
                            </Link>
                        )}
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-3 border-r pr-4 mr-2">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-medium leading-none">{user.username}</p>
                            <p className="text-xs text-muted-foreground">{user.role}</p>
                        </div>
                        <Avatar>
                            <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`} />
                            <AvatarFallback>{user.username[0].toUpperCase()}</AvatarFallback>
                        </Avatar>
                    </div>
                    <Button variant="ghost" size="icon" onClick={handleLogout} title="Logout">
                        <LogOut className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
