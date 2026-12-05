import { useField } from "formik";
import styled from "styled-components";
import { formatBrazilianCurrencyInput, parseBrazilianCurrency } from "../../utils/brazilianCurrency";

interface CurrencyFieldProps {
    id: string;
    name: string;
    disabled?: boolean;
}

const CurrencyFieldGroup = styled.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`;

const CurrencyInputShell = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0 18px;
    border: 2px solid var(--border-default);
    border-radius: 10px;
    background-color: #fff;
    transition: border-color 0.2s, box-shadow 0.2s;

    &:focus-within {
        border-color: var(--main-color);
        box-shadow: 0 0 0 3px rgba(65, 105, 225, 0.18);
    }

    &.has-error {
        border-color: #b42318;
    }

    span {
        color: var(--main-color-darker);
        font-weight: 700;
    }

    input {
        width: 100%;
        min-width: 0;
        padding: 16px 0;
        border: 0;
        outline: 0;
        background: transparent;
        color: var(--txt-dark);
        font: inherit;
        font-variant-numeric: tabular-nums;
    }

    input:disabled {
        cursor: not-allowed;
    }
`;

const CurrencyHelp = styled.span`
    color: #555;
    font-size: 0.875rem;
    line-height: 1.4;
`;

const CurrencyError = styled.p`
    margin: 0;
    color: #b42318;
    font-size: 0.875rem;
    line-height: 1.4;
`;

const CurrencyField = ({ id, name, disabled = false }: CurrencyFieldProps) => {
    const [field, meta, helpers] = useField<string>(name);
    const hasError = Boolean(meta.touched && meta.error);
    const helpId = `${id}-help`;
    const errorId = `${id}-error`;

    return (
        <CurrencyFieldGroup>
            <CurrencyInputShell className={hasError ? "has-error" : ""}>
                <span aria-hidden="true">R$</span>
                <input
                    {...field}
                    id={id}
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    placeholder="0,00"
                    disabled={disabled}
                    aria-invalid={hasError}
                    aria-describedby={hasError ? `${helpId} ${errorId}` : helpId}
                    onBlur={(event) => {
                        field.onBlur(event);
                        const amount = parseBrazilianCurrency(event.currentTarget.value);
                        if (amount !== undefined) {
                            void helpers.setValue(formatBrazilianCurrencyInput(amount));
                        }
                    }}
                />
            </CurrencyInputShell>
            <CurrencyHelp id={helpId}>Use vírgula nos centavos. Ex.: 1.250,50</CurrencyHelp>
            {hasError && <CurrencyError id={errorId} role="alert">{meta.error}</CurrencyError>}
        </CurrencyFieldGroup>
    );
};

export default CurrencyField;
