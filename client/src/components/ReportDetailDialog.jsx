import React from 'react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, User, Tag, Clock, ImageIcon } from 'lucide-react';

export function ReportDetailDialog({ open, onOpenChange, report }) {
    if (!report) return null;

    const getStatusColor = (status) => {
        switch (status) {
            case 'Resolved': return 'bg-green-100 text-green-700';
            case 'In Progress': return 'bg-yellow-100 text-yellow-700';
            case 'Reported': return 'bg-blue-100 text-blue-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="text-xl pr-8 flex items-center gap-3">
                        <span className="flex-1">{report.title}</span>
                        <Badge className={`${getStatusColor(report.status)} border-none flex-shrink-0`}>
                            {report.status}
                        </Badge>
                    </DialogTitle>
                    <DialogDescription className="mt-1">
                        Detail lengkap laporan fasilitas
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-6 py-4">
                    {/* Report Information */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <User className="h-4 w-4" />
                                <span>Pelapor</span>
                            </div>
                            <p className="font-medium">{report.User?.username || 'Unknown'}</p>
                        </div>

                        <div className="space-y-1">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Tag className="h-4 w-4" />
                                <span>Kategori</span>
                            </div>
                            <p className="font-medium">{report.category}</p>
                        </div>

                        <div className="space-y-1">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <MapPin className="h-4 w-4" />
                                <span>Lokasi</span>
                            </div>
                            <p className="font-medium">{report.location}</p>
                        </div>

                        <div className="space-y-1">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Calendar className="h-4 w-4" />
                                <span>Tanggal Laporan</span>
                            </div>
                            <p className="font-medium">{new Date(report.createdAt).toLocaleDateString('id-ID', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric'
                            })}</p>
                        </div>
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Deskripsi Masalah</h4>
                        <p className="text-sm text-muted-foreground bg-muted/50 p-4 rounded-lg">
                            {report.description}
                        </p>
                    </div>

                    {/* Report Image */}
                    {report.image_url && (
                        <div className="space-y-2">
                            <h4 className="font-semibold text-sm">Foto Laporan</h4>
                            <a
                                href={`http://localhost:5000${report.image_url}`}
                                target="_blank"
                                rel="noreferrer"
                                className="block"
                            >
                                <img
                                    src={`http://localhost:5000${report.image_url}`}
                                    alt="Report"
                                    className="w-full h-48 object-cover rounded-lg border hover:opacity-90 transition-opacity cursor-pointer"
                                />
                            </a>
                        </div>
                    )}

                    {/* Resolution Info */}
                    {report.status === 'Resolved' && (
                        <div className="space-y-3 border-t pt-4">
                            <h4 className="font-semibold text-sm text-green-700">Informasi Penyelesaian</h4>

                            {report.resolved_at && (
                                <div className="flex items-center gap-2 text-sm">
                                    <Clock className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-muted-foreground">Diselesaikan pada:</span>
                                    <span className="font-medium">
                                        {new Date(report.resolved_at).toLocaleDateString('id-ID', {
                                            day: 'numeric',
                                            month: 'long',
                                            year: 'numeric',
                                            hour: '2-digit',
                                            minute: '2-digit'
                                        })}
                                    </span>
                                </div>
                            )}

                            {report.resolution_image_url && (
                                <div className="space-y-2">
                                    <h5 className="text-sm font-medium">Bukti Penyelesaian</h5>
                                    <a
                                        href={`http://localhost:5000${report.resolution_image_url}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="block"
                                    >
                                        <img
                                            src={`http://localhost:5000${report.resolution_image_url}`}
                                            alt="Resolution proof"
                                            className="w-full h-48 object-cover rounded-lg border border-green-200 hover:opacity-90 transition-opacity cursor-pointer"
                                        />
                                    </a>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}
