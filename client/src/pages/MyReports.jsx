import { useEffect, useState } from 'react';
import axios from 'axios';
import { Badge } from '@/components/ui/badge';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { PlusCircle, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const MyReports = () => {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchReports = async () => {
            try {
                const res = await axios.get('/api/reports/my-reports');
                setReports(res.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchReports();
    }, []);

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Resolved': return 'bg-purple-100 text-purple-700';
            case 'In Progress': return 'bg-yellow-100 text-yellow-800';
            case 'Reported': return 'bg-blue-100 text-blue-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    if (loading) return <div className="p-8 text-center text-muted-foreground">Loading reports...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center bg-card p-6 rounded-[2rem] shadow-sm border border-border/50">
                <div>
                    <h1 className="text-2xl font-bold">Laporan Saya</h1>
                    <p className="text-muted-foreground text-sm">Riwayat Laporan yang telah Anda buat</p>
                </div>
                <Link to="/create-report">
                    <Button className="rounded-xl px-6 bg-black text-white hover:bg-gray-800">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Laporan Baru
                    </Button>
                </Link>
            </div>

            <div className="bg-card rounded-[2rem] p-8 shadow-sm border border-border/50">
                {reports.length === 0 ? (
                    <div className="text-center py-16">
                        <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-gray-50 mb-4">
                            <ImageIcon className="h-8 w-8 text-muted-foreground/40" />
                        </div>
                        <h3 className="text-lg font-bold">Tidak ada Laporan</h3>
                        <p className="text-muted-foreground max-w-sm mx-auto mb-6">Anda belum membuat laporan. Membuat laporan mudah!</p>
                        <Link to="/create-report">
                            <Button variant="outline" className="rounded-xl">Laporan Baru</Button>
                        </Link>
                    </div>
                ) : (
                    <Table>
                        <TableHeader>
                            <TableHead className="text-xs uppercase tracking-wider text-muted-foreground font-medium pl-6">Status</TableHead>
                            <TableHead className="text-xs uppercase tracking-wider text-muted-foreground font-medium">Detail</TableHead>
                            <TableHead className="text-xs uppercase tracking-wider text-muted-foreground font-medium">Lokasi</TableHead>
                            <TableHead className="text-xs uppercase tracking-wider text-muted-foreground font-medium">Dibuat Pada</TableHead>
                            <TableHead className="text-xs uppercase tracking-wider text-muted-foreground font-medium text-center">Bukti Laporan</TableHead>
                            <TableHead className="text-xs uppercase tracking-wider text-muted-foreground font-medium text-center pr-6">Bukti Penyelesaian</TableHead>
                        </TableHeader>
                        <TableBody>
                            {reports.map((report) => (
                                <TableRow key={report.id} className="group hover:bg-gray-50/50">
                                    <TableCell className="pl-6 py-5">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusStyle(report.status)}`}>
                                            {report.status}
                                        </span>
                                    </TableCell>
                                    <TableCell>
                                        <p className="font-bold">{report.title}</p>
                                        <p className="text-xs text-muted-foreground">{report.category}</p>
                                    </TableCell>
                                    <TableCell className="text-muted-foreground font-medium">{report.location}</TableCell>
                                    <TableCell className="text-muted-foreground font-medium">{new Date(report.createdAt).toLocaleDateString()}</TableCell>
                                    <TableCell className="text-center">
                                        {report.image_url ? (
                                            <a href={`http://localhost:5000${report.image_url}`} target="_blank" rel="noreferrer" className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-muted-foreground hover:bg-accent hover:text-foreground transition-colors">
                                                <ImageIcon className="h-4 w-4" />
                                            </a>
                                        ) : (
                                            <span className="text-muted-foreground/30 text-xs">-</span>
                                        )}
                                    </TableCell>
                                    <TableCell className="text-center pr-6">
                                        {report.status === 'Resolved' && report.resolution_image_url ? (
                                            <a href={`http://localhost:5000${report.resolution_image_url}`} target="_blank" rel="noreferrer" className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-green-100 text-green-700 hover:bg-green-200 transition-colors">
                                                <ImageIcon className="h-4 w-4" />
                                            </a>
                                        ) : report.status === 'Resolved' ? (
                                            <span className="text-xs text-muted-foreground/50">Tidak ada bukti</span>
                                        ) : (
                                            <span className="text-muted-foreground/30 text-xs">-</span>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}
            </div>
        </div>
    );
};

export default MyReports;
