import QRCode from "react-qr-code";

export default function Sticker({ asset }) {
    const url = `${window.location.origin}/scan/${asset.kode_aset}`;

    return (
        <div
            className="sticker"
            style={{
                width: "5.9cm",
                height: "2.7cm",
                boxSizing: "border-box",
                padding: "0 2mm",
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
                style={{ height: "1.7cm", width: "auto" }}
            />

            <span
                style={{
                    flex: 1,
                    minWidth: 0,
                    padding: "0 1mm",
                    textAlign: "center",
                    fontFamily: '"Times New Roman", serif',
                    fontSize: "9pt",
                    lineHeight: 1.2,
                }}
            >
                {asset.kode_aset}
            </span>

            <div style={{ width: "2.1cm", height: "2.1cm" }}>
                <QRCode value={url} style={{ width: "100%", height: "100%" }} />
            </div>
        </div>
    );
}
