import { useState } from "react";
import { format } from "date-fns";
import { id as localeID } from "date-fns/locale";
import { Calendar as CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";

export default function DatePicker({
    value,
    onChange,
    placeholder = "Pilih tanggal",
}) {
    const [open, setOpen] = useState(false);

    // teks '2025-03-14' -> objek Date (pakai T00:00:00 supaya tanggal tidak bergeser)
    const date = value ? new Date(`${value}T00:00:00`) : undefined;

    function handleSelect(selected) {
        // objek Date -> teks '2025-03-14'
        onChange(selected ? format(selected, "yyyy-MM-dd") : "");
        setOpen(false);
    }

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger
                render={
                    <Button
                        type="button"
                        variant="outline"
                        data-empty={!date}
                        className="w-full justify-start text-left font-normal data-[empty=true]:text-muted-foreground"
                    />
                }
            >
                <CalendarIcon />
                {date ? (
                    format(date, "PPP", { locale: localeID })
                ) : (
                    <span>{placeholder}</span>
                )}
            </PopoverTrigger>

            <PopoverContent className="w-auto p-0">
                <Calendar
                    mode="single"
                    selected={date}
                    onSelect={handleSelect}
                    locale={localeID}
                />
            </PopoverContent>
        </Popover>
    );
}
