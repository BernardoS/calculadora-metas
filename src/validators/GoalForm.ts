import * as Yup from "yup";
import { parseBrazilianCurrency } from "../utils/brazilianCurrency";

const monthPattern = /^\d{4}-(0[1-9]|1[0-2])$/;

const isValidMonth = (value: string | undefined) => Boolean(value && monthPattern.test(value));

export const firstStepValidationSchema = Yup.object({
    initialQuantity: Yup.string()
        .required("Informe quanto você já tem guardado.")
        .test("brl-currency", "Use o formato brasileiro, como 1.250,50.", (value) =>
            !value || parseBrazilianCurrency(value) !== undefined,
        ),
    initialDate: Yup.string()
        .required("Informe o mês em que você vai começar.")
        .matches(monthPattern, "Escolha um mês e um ano válidos."),
    growthRate: Yup.number()
        .typeError("Informe a taxa mensal em número.")
        .min(0, "A taxa não pode ser negativa.")
        .max(100, "Informe uma taxa de até 100% ao mês.")
        .required("Informe uma taxa ou use 0% sem rendimento."),
});

export const createSecondStepValidationSchema = (initialQuantity: number, initialDate: string) => Yup.object({
    finalQuantity: Yup.string()
        .required("Informe o valor que você quer alcançar.")
        .test("brl-currency", "Use o formato brasileiro, como 1.250,50.", (value) =>
            !value || parseBrazilianCurrency(value) !== undefined,
        )
        .test("greater-than-initial", "A meta precisa ser maior que o valor que você já tem.", (value) => {
            if (!value) return true;
            const amount = parseBrazilianCurrency(value);
            return amount === undefined || amount > initialQuantity;
        }),
    finalDate: Yup.string()
        .required("Informe quando você quer alcançar a meta.")
        .matches(monthPattern, "Escolha um mês e um ano válidos.")
        .test("after-initial-date", "Escolha um mês posterior ao início do plano.", (value) =>
            !isValidMonth(value) || !isValidMonth(initialDate) || value > initialDate,
        ),
});
