import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ChevronRight, Users, Calendar, Clock, BadgeCheck, Search as SearchIcon, ImageIcon, Eye } from 'lucide-react';
import { ReportsChart } from '../components/ReportsChart';
import { ResolveReportDialog } from '../components/ResolveReportDialog';
import { ReportDetailDialog } from '../components/ReportDetailDialog';

import { useAuth } from '../context/AuthContext';

const StaffDashboard = () => {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [resolveDialogOpen, setResolveDialogOpen] = useState(false);
    const [selectedReport, setSelectedReport] = useState(null);
    const [detailDialogOpen, setDetailDialogOpen] = useState(false);
    const [detailReport, setDetailReport] = useState(null);

    const { user } = useAuth(); // Need user to check role

    useEffect(() => {
        fetchReports();
    }, [user]);

    const fetchReports = async () => {
        try {
            const endpoint = user.role === 'FacilitiesStaff' ? '/api/reports/all' : '/api/reports/my-reports';
            console.log(`Fetching reports from: ${endpoint} for role: ${user.role}`);
            const res = await axios.get(endpoint);
            setReports(res.data);
        } catch (error) {
            console.error("Error fetching reports:", error);
            // If 403, it might mean the role check failed or token issue. 
            // But with this conditional, it should be valid.
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (id, newStatus) => {
        // If changing to Resolved, show dialog for resolution proof
        if (newStatus === 'Resolved') {
            const report = reports.find(r => r.id === id);
            setSelectedReport(report);
            setResolveDialogOpen(true);
            return;
        }

        // For other status changes, update directly
        try {
            await axios.patch(`/api/reports/${id}/status`, { status: newStatus });
            fetchReports();
        } catch (error) {
            console.error(error);
            alert('Failed to update status');
        }
    };

    const handleResolveWithProof = async (id, resolutionImage) => {
        try {
            const formData = new FormData();
            formData.append('status', 'Resolved');
            if (resolutionImage) {
                formData.append('resolution_image', resolutionImage);
            }

            await axios.patch(`/api/reports/${id}/status`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            fetchReports();
        } catch (error) {
            console.error(error);
            alert('Failed to resolve report');
        }
    };

    // Filter reports based on search query
    const filteredReports = reports.filter(report => {
        const searchLower = searchQuery.toLowerCase();
        return (
            report.title?.toLowerCase().includes(searchLower) ||
            report.category?.toLowerCase().includes(searchLower) ||
            report.location?.toLowerCase().includes(searchLower) ||
            report.User?.username?.toLowerCase().includes(searchLower) ||
            report.status?.toLowerCase().includes(searchLower)
        );
    });

    // Pagination logic
    const totalPages = Math.ceil(filteredReports.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedReports = filteredReports.slice(startIndex, endIndex);

    // Reset to page 1 when search query changes
    React.useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery, itemsPerPage]);

    // Stats calculation
    const total = reports.length;
    const resolved = reports.filter(r => r.status === 'Resolved').length;
    const pending = reports.filter(r => r.status === 'Reported' || r.status === 'Pending').length;
    const inProgress = reports.filter(r => r.status === 'In Progress').length;

    if (loading) return <div className="p-8 text-center text-muted-foreground">Loading dashboard...</div>;

    return (
        <div className="space-y-8">

            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Total Clients Card Style */}
                <div className="bg-orange-100 dark:bg-orange-950/30 p-6 rounded-[2rem] h-48 flex flex-col justify-between relative overflow-hidden group border border-orange-200/50 dark:border-orange-800/30">
                    <div className="flex justify-between items-start z-10">
                        <span className="text-xs font-bold tracking-widest uppercase text-orange-700 dark:text-orange-400/80">Total Laporan</span>
                    </div>
                    <div className="text-6xl font-medium text-orange-950 dark:text-orange-100 z-10">{total}</div>
                    <div className="flex items-center gap-3 z-10 w-full relative">
                        <div className="h-8 w-8 rounded-full bg-background/40 flex items-center justify-center">
                            <Users className="h-4 w-4 text-orange-700 dark:text-orange-400" />
                        </div>
                        <span className="text-sm font-medium text-orange-700 dark:text-orange-400">Total Laporan</span>
                        <div className="h-8 w-8 rounded-full bg-orange-600 dark:bg-orange-700 flex items-center justify-center absolute right-0">
                            <ChevronRight className="h-4 w-4 text-white" />
                        </div>
                    </div>
                    {/* Decorative Shapes */}
                    <div className="absolute top-4 right-4 flex flex-col gap-1 opacity-20 dark:opacity-10">
                        <div className="w-8 h-8 rounded-full bg-orange-500"></div>
                        <div className="w-8 h-8 rounded-l-full bg-orange-500 ml-4"></div>
                        <div className="w-8 h-8 rounded-r-full bg-orange-500"></div>
                    </div>
                </div>

                {/* Total Service Card Style */}
                <div className="bg-gray-100 dark:bg-gray-900/30 p-6 rounded-[2rem] h-48 flex flex-col justify-between relative group border border-gray-200/50 dark:border-gray-700/30">
                    <div className="flex justify-between items-start">
                        <span className="text-xs font-bold tracking-widest uppercase text-gray-600 dark:text-gray-400">Sedang Diproses</span>
                    </div>
                    <div className="text-6xl font-medium text-gray-900 dark:text-gray-100">{inProgress}</div>
                    <div className="flex items-center gap-3 w-full relative">
                        <div className="h-8 w-8 rounded-full bg-background flex items-center justify-center">
                            <Clock className="h-4 w-4 text-gray-700 dark:text-gray-300" />
                        </div>
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Masalah Aktif</span>
                        <div className="h-8 w-8 rounded-full bg-gray-800 dark:bg-gray-700 flex items-center justify-center absolute right-0">
                            <ChevronRight className="h-4 w-4 text-white" />
                        </div>
                    </div>
                </div>

                {/* Employees Card Style */}
                <div className="bg-purple-100 dark:bg-purple-950/30 p-6 rounded-[2rem] h-48 flex flex-col justify-between relative group border border-purple-200/50 dark:border-purple-800/30">
                    <div className="flex justify-between items-start">
                        <span className="text-xs font-bold tracking-widest uppercase text-purple-700 dark:text-purple-400/80">Terselesaikan</span>
                    </div>
                    <div className="text-6xl font-medium text-purple-950 dark:text-purple-100">{resolved}</div>
                    <div className="flex items-center gap-3 w-full relative">
                        <div className="h-8 w-8 rounded-full bg-background/40 flex items-center justify-center">
                            <BadgeCheck className="h-4 w-4 text-purple-700 dark:text-purple-400" />
                        </div>
                        <span className="text-sm font-medium text-purple-700 dark:text-purple-400">Selesai</span>
                        <div className="h-8 w-8 rounded-full bg-purple-600 dark:bg-purple-700 flex items-center justify-center absolute right-0">
                            <ChevronRight className="h-4 w-4 text-white" />
                        </div>
                    </div>
                </div>

                {/* Appointments Card Style */}
                <div className="bg-green-100 dark:bg-green-950/30 p-6 rounded-[2rem] h-48 flex flex-col justify-between relative group border border-green-200/50 dark:border-green-800/30">
                    <div className="flex justify-between items-start">
                        <span className="text-xs font-bold tracking-widest uppercase text-green-700 dark:text-green-400/80">Baru</span>
                    </div>
                    <div className="text-6xl font-medium text-green-950 dark:text-green-100">{pending}</div>
                    <div className="flex items-center gap-3 w-full relative">
                        <div className="h-8 w-8 rounded-full bg-background/40 flex items-center justify-center">
                            <Calendar className="h-4 w-4 text-green-700 dark:text-green-400" />
                        </div>
                        <span className="text-sm font-medium text-green-700 dark:text-green-400">Menunggu</span>
                        <div className="h-8 w-8 rounded-full bg-green-600 dark:bg-green-700 flex items-center justify-center absolute right-0">
                            <ChevronRight className="h-4 w-4 text-white" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Reports Table and Chart */}
            <div className="space-y-6">
                {/* Table Section */}
                <div className="bg-card rounded-[2rem] p-8 shadow-sm border border-border/50">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex gap-6 items-center">
                            <h3 className="text-lg font-bold">Semua Laporan</h3>
                            <span className="text-sm text-muted-foreground">
                                Menampilkan {startIndex + 1}-{Math.min(endIndex, filteredReports.length)} dari {filteredReports.length} laporan
                            </span>
                        </div>
                        <div className="relative">
                            <Input
                                type="text"
                                placeholder="Cari laporan..."
                                className="pl-4 pr-10 rounded-full border-border w-64"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <SearchIcon className="absolute right-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        </div>
                    </div>

                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="text-xs uppercase tracking-wider text-muted-foreground font-medium">Pelapor</TableHead>
                                <TableHead className="text-xs uppercase tracking-wider text-muted-foreground font-medium">Detail</TableHead>
                                <TableHead className="text-xs uppercase tracking-wider text-muted-foreground font-medium">Lokasi</TableHead>
                                <TableHead className="text-xs uppercase tracking-wider text-muted-foreground font-medium">Tanggal</TableHead>
                                <TableHead className="text-xs uppercase tracking-wider text-muted-foreground font-medium text-right">Status</TableHead>
                                <TableHead className="text-xs uppercase tracking-wider text-muted-foreground font-medium text-center">Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {paginatedReports.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                                        {searchQuery ? 'Tidak ada laporan yang sesuai dengan pencarian' : 'Belum ada laporan'}
                                    </TableCell>
                                </TableRow>
                            ) : (
                                paginatedReports.map((report) => (
                                    <TableRow key={report.id} className="hover:bg-transparent">
                                        <TableCell className="py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">
                                                    {report.User?.username[0].toUpperCase()}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-sm">{report.User?.username}</p>
                                                    <p className="text-xs text-muted-foreground">{report.User?.role}</p>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <span className="font-semibold">{report.title}</span> <br />
                                            <span className="text-xs text-muted-foreground">{report.category}</span>
                                        </TableCell>
                                        <TableCell className="text-muted-foreground font-medium">{report.location}</TableCell>
                                        <TableCell className="text-muted-foreground">
                                            {new Date(report.createdAt).toLocaleDateString()}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end">
                                                <Select
                                                    value={report.status}
                                                    onValueChange={(value) => handleStatusUpdate(report.id, value)}
                                                >
                                                    <SelectTrigger className="h-9 w-[130px] rounded-full bg-primary text-primary-foreground border-none text-xs font-medium">
                                                        <SelectValue />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="Reported">Reported</SelectItem>
                                                        <SelectItem value="In Progress">In Progress</SelectItem>
                                                        <SelectItem value="Resolved">Resolved</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-center">
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => {
                                                    setDetailReport(report);
                                                    setDetailDialogOpen(true);
                                                }}
                                                className="h-8 w-8 p-0 hover:bg-accent"
                                            >
                                                <Eye className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>

                    {/* Pagination Controls */}
                    {filteredReports.length > 0 && (
                        <div className="flex items-center justify-between mt-6 pt-6 border-t">
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-muted-foreground">Tampilkan</span>
                                <Select
                                    value={itemsPerPage.toString()}
                                    onValueChange={(value) => setItemsPerPage(Number(value))}
                                >
                                    <SelectTrigger className="h-9 w-[70px] rounded-lg">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="10">10</SelectItem>
                                        <SelectItem value="20">20</SelectItem>
                                        <SelectItem value="50">50</SelectItem>
                                    </SelectContent>
                                </Select>
                                <span className="text-sm text-muted-foreground">per halaman</span>
                            </div>

                            <div className="flex items-center gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                    disabled={currentPage === 1}
                                    className="h-9 px-3"
                                >
                                    Sebelumnya
                                </Button>

                                <div className="flex items-center gap-1">
                                    {Array.from({ length: totalPages }, (_, i) => i + 1)
                                        .filter(page => {
                                            // Show first page, last page, current page, and pages around current
                                            return page === 1 ||
                                                page === totalPages ||
                                                Math.abs(page - currentPage) <= 1;
                                        })
                                        .map((page, index, array) => (
                                            <React.Fragment key={page}>
                                                {index > 0 && array[index - 1] !== page - 1 && (
                                                    <span className="px-2 text-muted-foreground">...</span>
                                                )}
                                                <Button
                                                    variant={currentPage === page ? "default" : "outline"}
                                                    size="sm"
                                                    onClick={() => setCurrentPage(page)}
                                                    className="h-9 w-9 p-0"
                                                >
                                                    {page}
                                                </Button>
                                            </React.Fragment>
                                        ))
                                    }
                                </div>

                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                    disabled={currentPage === totalPages}
                                    className="h-9 px-3"
                                >
                                    Selanjutnya
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Chart Section */}
            <ReportsChart reports={reports} />

            {/* Resolve Report Dialog */}
            <ResolveReportDialog
                open={resolveDialogOpen}
                onOpenChange={setResolveDialogOpen}
                report={selectedReport}
                onConfirm={handleResolveWithProof}
            />

            {/* Report Detail Dialog */}
            <ReportDetailDialog
                open={detailDialogOpen}
                onOpenChange={setDetailDialogOpen}
                report={detailReport}
            />
        </div>
    );
};

export default StaffDashboard;
