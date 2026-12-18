import QRCode from "react-qr-code";

export default function QrCode({ kode, size = 160 }) {
    const url = `${window.location.origin}/scan/${kode}`;

    return (
        <div className="inline-block rounded-md border bg-white p-3">
            <QRCode value={url} size={size} />
        </div>
    );
}
