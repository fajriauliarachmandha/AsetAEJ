// Memperkecil foto dan mengubahnya jadi teks gambar (data URL) agar bisa ditampilkan
export function kecilkanFoto(file, sisiMaks = 1280) {
    return new Promise((resolve, reject) => {
        const url = URL.createObjectURL(file);
        const img = new Image();

        img.onload = () => {
            const skala = Math.min(
                1,
                sisiMaks / Math.max(img.naturalWidth, img.naturalHeight),
            );

            const canvas = document.createElement("canvas");
            canvas.width = Math.round(img.naturalWidth * skala);
            canvas.height = Math.round(img.naturalHeight * skala);
            canvas
                .getContext("2d")
                .drawImage(img, 0, 0, canvas.width, canvas.height);

            URL.revokeObjectURL(url);
            resolve(canvas.toDataURL("image/jpeg", 0.8));
        };

        img.onerror = () => {
            URL.revokeObjectURL(url);
            reject(new Error("File bukan gambar yang valid."));
        };

        img.src = url;
    });
}
