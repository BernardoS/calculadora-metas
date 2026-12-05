const plainIntegerPattern = /^\d+$/;
const groupedIntegerPattern = /^\d{1,3}(?:\.\d{3})+$/;

export function parseBrazilianCurrency(input: string | number | undefined): number | undefined {
    if (typeof input === "number") {
        return Number.isFinite(input) && input >= 0 ? input : undefined;
    }

    if (typeof input !== "string") return undefined;

    const value = input.trim().replace(/^R\$\s*/i, "").replace(/\s/g, "");
    if (!value) return undefined;

    let normalized: string;

    if (value.includes(",")) {
        if ((value.match(/,/g) ?? []).length !== 1) return undefined;

        const [integerPart, decimalPart] = value.split(",");
        const integer = integerPart || "0";
        const validInteger = plainIntegerPattern.test(integer) || groupedIntegerPattern.test(integer);

        if (!validInteger || !/^\d{1,2}$/.test(decimalPart)) return undefined;

        normalized = `${integer.replace(/\./g, "")}.${decimalPart.padEnd(2, "0")}`;
    } else if (groupedIntegerPattern.test(value)) {
        normalized = value.replace(/\./g, "");
    } else if (/^\d+(?:\.\d{1,2})?$/.test(value)) {
        normalized = value;
    } else {
        return undefined;
    }

    const amount = Number(normalized);
    return Number.isFinite(amount) && amount >= 0 ? amount : undefined;
}

export function formatBrazilianCurrencyInput(amount: number): string {
    return new Intl.NumberFormat("pt-BR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(amount);
}
