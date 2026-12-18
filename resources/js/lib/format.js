export function formatDate(tanggal) {
    return new Date(tanggal).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}

export function formatDateShort(tanggal) {
    return new Date(tanggal).toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
    });
}

export function inisial(nama) {
    return nama
        .split(" ")
        .map((kata) => kata[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();
}
