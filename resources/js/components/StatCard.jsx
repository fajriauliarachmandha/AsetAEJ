import { Card, CardContent } from "@/components/ui/card";

export default function StatCard({
    title,
    value,
    description,
    icon: Icon,
    tone = "bg-primary",
}) {
    return (
        <Card>
            <CardContent className="space-y-3">
                <span
                    className={`grid size-9 place-items-center rounded-[10px] text-white ${tone}`}
                >
                    <Icon className="size-5" />
                </span>

                <div>
                    <p className="text-[2rem] font-semibold leading-none tracking-[-0.022em] tabular-nums">
                        {value}
                    </p>
                    <p className="mt-1.5 text-[15px] font-medium">{title}</p>
                    {description && (
                        <p className="text-[13px] text-muted-foreground">
                            {description}
                        </p>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
