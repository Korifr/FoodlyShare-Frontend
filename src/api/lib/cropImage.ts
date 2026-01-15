/**
 * Transforme un fichier et une zone de crop en Blob
 * @param file Le fichier original (File)
 * @param pixelCrop La zone de crop renvoyée par react-easy-crop
 * @returns Promise<Blob>
 */
export const getCroppedImg = (file: File, pixelCrop: { x: number; y: number; width: number; height: number }): Promise<Blob> => {
    return new Promise((resolve, reject) => {
    const image = new Image();
    image.src = URL.createObjectURL(file);
    image.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = pixelCrop.width;
        canvas.height = pixelCrop.height;
        const ctx = canvas.getContext("2d");

        if (!ctx) {
        reject("Impossible de créer le contexte du canvas");
        return;
        }

        // Dessine la partie cropée de l'image sur le canvas
        ctx.drawImage(
        image,
        pixelCrop.x,
        pixelCrop.y,
        pixelCrop.width,
        pixelCrop.height,
        0,
        0,
        pixelCrop.width,
        pixelCrop.height
        );

        // Convertit le canvas en Blob PNG
        canvas.toBlob((blob) => {
        if (!blob) {
            reject("Impossible de générer le blob de l'image");
            return;
        }
        resolve(blob);
        }, "image/png");
    };

    image.onerror = (err) => {
        reject(err);
    };
    });
};