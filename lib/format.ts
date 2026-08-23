export function formatDate(value: Date | null | undefined) {
    if (!value)
        return "—";
    return new Intl.DateTimeFormat("ar-SA", { year: "numeric", month: "2-digit", day: "2-digit" }).format(value);
}
export function formatTime(value: Date | null | undefined) {
    if (!value)
        return "—";
    return new Intl.DateTimeFormat("ar-SA", { hour: "2-digit", minute: "2-digit", hour12: false }).format(value);
}
export function formatMoney(value: {
    toString(): string;
} | number | null | undefined) {
    const amount = value == null ? 0 : Number(value.toString());
    return new Intl.NumberFormat("ar-SA", { style: "currency", currency: "SAR", maximumFractionDigits: 2 }).format(amount);
}
