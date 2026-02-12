import React, { useState } from 'react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { ImageIcon, X } from 'lucide-react';

export function ResolveReportDialog({ open, onOpenChange, report, onConfirm }) {
    const [resolutionImage, setResolutionImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [uploading, setUploading] = useState(false);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setResolutionImage(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemoveImage = () => {
        setResolutionImage(null);
        setPreview(null);
    };

    const handleSubmit = async () => {
        setUploading(true);
        await onConfirm(report.id, resolutionImage);
        setUploading(false);
        setResolutionImage(null);
        setPreview(null);
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>Selesaikan Laporan</DialogTitle>
                    <DialogDescription>
                        Upload bukti penyelesaian untuk laporan: <strong>{report?.title}</strong>
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="resolution-image">Bukti Penyelesaian (Opsional)</Label>

                        {!preview ? (
                            <label htmlFor="resolution-image" className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed rounded-xl cursor-pointer bg-muted/30 hover:bg-muted/50 transition-colors border-muted-foreground/20 hover:border-primary/50">
                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                    <ImageIcon className="w-10 h-10 mb-2 text-muted-foreground" />
                                    <p className="text-sm text-muted-foreground"><span className="font-semibold">Klik untuk upload</span> atau drag and drop</p>
                                    <p className="text-xs text-muted-foreground mt-1">PNG, JPG (Max 5MB)</p>
                                </div>
                                <Input
                                    id="resolution-image"
                                    type="file"
                                    className="hidden"
                                    onChange={handleImageChange}
                                    accept="image/*"
                                />
                            </label>
                        ) : (
                            <div className="relative">
                                <img
                                    src={preview}
                                    alt="Preview"
                                    className="w-full h-40 object-cover rounded-xl border"
                                />
                                <Button
                                    type="button"
                                    variant="destructive"
                                    size="icon"
                                    className="absolute top-2 right-2 h-8 w-8 rounded-full"
                                    onClick={handleRemoveImage}
                                >
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                        )}
                    </div>

                    <div className="bg-muted/50 p-4 rounded-lg space-y-1">
                        <p className="text-sm font-medium">Informasi Laporan:</p>
                        <p className="text-sm text-muted-foreground">Kategori: {report?.category}</p>
                        <p className="text-sm text-muted-foreground">Lokasi: {report?.location}</p>
                    </div>
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)} disabled={uploading}>
                        Batal
                    </Button>
                    <Button onClick={handleSubmit} disabled={uploading}>
                        {uploading ? 'Mengunggah...' : 'Selesaikan Laporan'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
