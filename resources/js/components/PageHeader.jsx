export default function PageHeader({ title, description, children }) {
    return (
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
                <h1 className="text-[2rem] font-bold leading-[1.1] tracking-[-0.022em] lg:text-[2.125rem]">
                    {title}
                </h1>
                {description && (
                    <p className="mt-1 text-[15px] text-muted-foreground">
                        {description}
                    </p>
                )}
            </div>
            {children}
        </div>
    );
}
