import { createPortal } from "react-dom";
import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import Sticker from "@/components/Sticker";

export default function StickerDialog({ open, onOpenChange, assets }) {
    return (
        <>
            <Dialog open={open} onOpenChange={onOpenChange}>
                <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Cetak Stiker QR</DialogTitle>
                        <DialogDescription>
                            {assets.length} stiker · ukuran 6 cm × 2 cm
                        </DialogDescription>
                    </DialogHeader>

                    <div className="flex flex-col items-center gap-3 rounded-md bg-muted p-4">
                        {assets.map((asset) => (
                            <Sticker key={asset.kode_aset} asset={asset} />
                        ))}
                    </div>

                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                        >
                            Tutup
                        </Button>
                        <Button onClick={() => window.print()}>
                            <Printer className="h-4 w-4" />
                            Cetak
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {open &&
                createPortal(
                    <div id="print-root">
                        {assets.map((asset) => (
                            <Sticker key={asset.kode_aset} asset={asset} />
                        ))}
                    </div>,
                    document.body,
                )}
        </>
    );
}
