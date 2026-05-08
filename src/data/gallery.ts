export interface GalleryImage {
    id: string;
    filename: string;
    src: string;
    date: string;
    size: string;
}

export const galleryData: GalleryImage[] = [
    {
        id: "img_1",
        filename: "IMG_01928.jpg",
        src: "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1200&auto=format&fit=crop",
        date: "2024-05-08 10:23",
        size: "2.4 MB"
    },
    {
        id: "img_2",
        filename: "anime_eating_02.png",
        src: "https://images.unsplash.com/photo-1620336655055-088d06e36bf0?q=80&w=1200&auto=format&fit=crop",
        date: "2024-05-07 20:15",
        size: "1.8 MB"
    },
    {
        id: "img_4",
        filename: "setup_desk.jpg",
        src: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=1200&auto=format&fit=crop",
        date: "2024-05-05 09:12",
        size: "4.5 MB"
    },

];
