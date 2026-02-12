import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const CreateReport = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('Electrical');
    const [location, setLocation] = useState('');
    const [image, setImage] = useState(null);
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleImageChange = (e) => {
        setImage(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('title', title);
        formData.append('description', description);
        formData.append('category', category);
        formData.append('location', location);
        if (image) {
            formData.append('image', image);
        }

        try {
            await axios.post('/api/reports', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            setMessage('Report submitted successfully!');
            setTimeout(() => navigate('/my-reports'), 1500);
        } catch (error) {
            setMessage('Failed to submit report.');
            console.error(error);
        }
    };

    return (
        <div className="max-w-6xl mx-auto">
            <div className="mb-8 space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">Laporkan Masalah</h1>
                <p className="text-muted-foreground">Laporkan masalah fasilitas</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Left Column: Basic Details */}
                    <div className="space-y-6">
                        <div className="grid gap-2">
                            <Label htmlFor="title" className="text-base font-semibold">Judul</Label>
                            <Input
                                id="title"
                                placeholder="contoh: Pemasangan Lampu"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                                className="h-12 rounded-xl bg-muted/30 border-transparent hover:bg-muted/50 focus:border-primary transition-colors"
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="category" className="text-base font-semibold">Kategori</Label>
                            <Select
                                value={category}
                                onValueChange={(value) => setCategory(value)}
                            >
                                <SelectTrigger className="h-12 rounded-xl bg-muted/30 border-transparent hover:bg-muted/50 focus:border-primary transition-colors">
                                    <SelectValue placeholder="Pilih kategori" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Electrical">Listrik</SelectItem>
                                    <SelectItem value="Plumbing">Air</SelectItem>
                                    <SelectItem value="Furniture">Mebel</SelectItem>
                                    <SelectItem value="AC">AC</SelectItem>
                                    <SelectItem value="Other">Lainnya</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="location" className="text-base font-semibold">Lokasi</Label>
                            <Input
                                id="location"
                                placeholder="contoh: Ruang 304, Lantai 3"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                required
                                className="h-12 rounded-xl bg-muted/30 border-transparent hover:bg-muted/50 focus:border-primary transition-colors"
                            />
                        </div>
                    </div>

                    {/* Right Column: Description */}
                    <div className="space-y-6">
                        <div className="grid gap-2">
                            <Label htmlFor="description" className="text-base font-semibold">Deskripsi</Label>
                            <Textarea
                                id="description"
                                placeholder="Deskripsikan masalah dengan detail..."
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                required
                                className="min-h-[200px] rounded-xl bg-muted/30 border-transparent hover:bg-muted/50 focus:border-primary transition-colors resize-none p-4"
                            />
                        </div>
                    </div>
                </div>

                {/* Attachment Section */}
                <div className="space-y-3 pt-6">
                    <Label htmlFor="image" className="text-base font-semibold">Attachment (Optional)</Label>
                    <label htmlFor="image" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-xl cursor-pointer bg-muted/30 hover:bg-muted/50 transition-colors border-muted-foreground/20 hover:border-primary/50">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <svg className="w-8 h-8 mb-2 text-muted-foreground" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2" />
                            </svg>
                            <p className="text-sm text-muted-foreground"><span className="font-semibold">Klik untuk mengunggah</span> atau drag and drop</p>
                            <p className="text-xs text-muted-foreground">PNG, JPG or GIF</p>
                        </div>
                        <Input
                            id="image"
                            type="file"
                            className="hidden"
                            onChange={handleImageChange}
                            accept="image/*"
                        />
                    </label>
                    {image && <p className="text-sm text-green-600 mt-2">✓ Selected: {image.name}</p>}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-border/50 mt-8">
                    {message && (
                        <p className={`text-sm font-medium ${message.includes('success') ? "text-green-600" : "text-destructive"}`}>
                            {message}
                        </p>
                    )}
                    <div className="flex gap-3 ml-auto">
                        <Button variant="ghost" type="button" onClick={() => navigate('/my-reports')} className="rounded-full px-8 h-12">Cancel</Button>
                        <Button type="submit" className="rounded-full px-8 h-12 text-base font-semibold shadow-md hover:shadow-lg transition-all" disabled={!title || !category || !location || !description}>
                            Submit Report
                        </Button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default CreateReport;
