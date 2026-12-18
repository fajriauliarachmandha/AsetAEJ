import QRCode from "react-qr-code";

export default function Sticker({ asset }) {
    const url = `${window.location.origin}/scan/${asset.kode_aset}`;

    return (
        <div
            className="sticker"
            style={{
                width: "6cm",
                height: "2cm",
                boxSizing: "border-box",
                border: "0.5mm solid #4b4442",
                borderRadius: "1mm",
                padding: "1.5mm 2mm",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                background: "#fff",
                color: "#000",
                overflow: "hidden",
            }}
        >
            <img
                src="/images/logo-aej.png"
                alt="Logo AEJ"
                style={{ height: "1.4cm", width: "auto" }}
            />

            <span
                style={{
                    flex: 1,
                    padding: "0 1mm",
                    textAlign: "center",
                    fontFamily: '"Times New Roman", serif',
                    fontSize: "8pt",
                    lineHeight: 1.2,
                }}
            >
                {asset.kode_aset}
            </span>

            <div style={{ width: "1.4cm", height: "1.4cm" }}>
                <QRCode value={url} style={{ width: "100%", height: "100%" }} />
            </div>
        </div>
    );
}
