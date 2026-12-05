import { ErrorMessage, Formik } from "formik";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import CurrencyField from "../../components/CurrencyField";
import GoalSteps from "../../components/GoalSteps";
import NoteIcon from "../../assets/icons/note-edit.svg";
import RightIcon from "../../assets/icons/right.svg";
import LeftIcon from "../../assets/icons/left-blue.svg";
import IGoal from "../../interfaces/IGoal";
import { IGoalFormValuesFirstStep, IGoalFormValuesSecondStep } from "../../interfaces/IGoalForm";
import { firstStepValidationSchema, createSecondStepValidationSchema } from "../../validators/GoalForm";
import { parseBrazilianCurrency } from "../../utils/brazilianCurrency";
import { getCurrentMonth } from "../../utils/currentMonth.js";
import Goal from "../../models/Goal";
import { useGoal } from "../../contexts/GoalContext";
import {
    ErrorText,
    FormContainer,
    GoalForm,
    GoalFormBody,
    GoalFormButton,
    GoalFormField,
    GoalFormFieldSet,
    GoalFormFooter,
    GoalFormSecondaryButton,
    GoalInfoContainer,
    GoalInfoContent,
    InfoBox,
} from "./style";

const GoalInfo = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [goal, setGoal] = useState<IGoal>({});
    const { setGoal: setGoalContext } = useGoal();
    const navigate = useNavigate();

    const secondStepValidationSchema = useMemo(
        () => createSecondStepValidationSchema(goal.initialQuantity ?? 0, goal.initialDate ?? ""),
        [goal.initialQuantity, goal.initialDate],
    );

    function nextStep(values: IGoalFormValuesFirstStep) {
        const initialQuantity = parseBrazilianCurrency(values.initialQuantity);
        if (initialQuantity === undefined) return;

        setGoal({
            initialDate: values.initialDate,
            initialQuantity,
            growthRate: values.growthRate,
        });
        setCurrentStep(2);
    }

    function createPlan(values: IGoalFormValuesSecondStep) {
        const initialQuantity = goal.initialQuantity;
        const finalQuantity = parseBrazilianCurrency(values.finalQuantity);
        if (initialQuantity === undefined || finalQuantity === undefined) return;

        const newGoal = new Goal(
            initialQuantity.toString(),
            finalQuantity.toString(),
            goal.initialDate,
            values.finalDate,
            goal.growthRate,
        );

        setGoal(newGoal);
        setGoalContext(newGoal);
        navigate("/resultados");
    }

    return (
        <>
            <Header />
            <GoalInfoContainer>
                <GoalInfoContent>
                    <InfoBox>
                        <GoalSteps step={currentStep} theme="" />
                        <FormContainer>
                            <Formik<IGoalFormValuesFirstStep>
                                initialValues={{
                                    initialQuantity: "",
                                    initialDate: getCurrentMonth(),
                                    growthRate: 0,
                                }}
                                onSubmit={nextStep}
                                validationSchema={firstStepValidationSchema}
                            >
                                {({ errors, touched }) => (
                                    <GoalForm
                                        noValidate
                                        className={currentStep === 1 ? "form-current-step" : "form-disabled-step"}
                                    >
                                        <GoalFormBody>
                                            <GoalFormFieldSet>
                                                <h2><b>I</b><br />Defina o quanto você tem e quando vai começar</h2>

                                                <label htmlFor="initialQuantity">Quanto você já tem guardado para esta meta?</label>
                                                <CurrencyField id="initialQuantity" name="initialQuantity" disabled={currentStep !== 1} />

                                                <label htmlFor="initialDate">Quando você vai começar a juntar dinheiro?</label>
                                                <GoalFormField
                                                    type="month"
                                                    name="initialDate"
                                                    id="initialDate"
                                                    disabled={currentStep !== 1}
                                                    className={touched.initialDate && errors.initialDate ? "has-error" : ""}
                                                    aria-invalid={Boolean(touched.initialDate && errors.initialDate)}
                                                    aria-describedby="initialDate-error"
                                                />
                                                <ErrorMessage name="initialDate">
                                                    {(message) => <ErrorText id="initialDate-error" role="alert">{message}</ErrorText>}
                                                </ErrorMessage>

                                                <label htmlFor="growthRate">Qual rendimento mensal você quer considerar?</label>
                                                <GoalFormField
                                                    type="number"
                                                    name="growthRate"
                                                    id="growthRate"
                                                    min="0"
                                                    max="100"
                                                    step="0.1"
                                                    inputMode="decimal"
                                                    disabled={currentStep !== 1}
                                                    className={touched.growthRate && errors.growthRate ? "has-error" : ""}
                                                    aria-invalid={Boolean(touched.growthRate && errors.growthRate)}
                                                    aria-describedby="growthRate-help growthRate-error"
                                                />
                                                <small id="growthRate-help">Informe uma taxa de 0% a 100% ao mês. Use 0% se não quiser considerar rendimento.</small>
                                                <ErrorMessage name="growthRate">
                                                    {(message) => <ErrorText id="growthRate-error" role="alert">{message}</ErrorText>}
                                                </ErrorMessage>
                                            </GoalFormFieldSet>
                                        </GoalFormBody>
                                        <GoalFormFooter>
                                            {currentStep === 1 && (
                                                <GoalFormButton type="submit">
                                                    Próximo passo <img src={RightIcon} alt="" />
                                                </GoalFormButton>
                                            )}
                                        </GoalFormFooter>
                                    </GoalForm>
                                )}
                            </Formik>

                            <Formik<IGoalFormValuesSecondStep>
                                initialValues={{
                                    finalQuantity: "",
                                    finalDate: getCurrentMonth(),
                                }}
                                onSubmit={createPlan}
                                validationSchema={secondStepValidationSchema}
                            >
                                {({ errors, touched }) => (
                                    <GoalForm
                                        noValidate
                                        className={currentStep === 2 ? "form-current-step" : "form-disabled-step"}
                                    >
                                        <GoalFormBody>
                                            <GoalFormFieldSet>
                                                <h2><b>II</b><br />Defina o quanto você quer e quando quer alcançar</h2>

                                                <label htmlFor="finalQuantity">Qual valor você quer alcançar?</label>
                                                <CurrencyField id="finalQuantity" name="finalQuantity" disabled={currentStep !== 2} />

                                                <label htmlFor="finalDate">Em que mês você quer alcançar esse valor?</label>
                                                <GoalFormField
                                                    type="month"
                                                    name="finalDate"
                                                    id="finalDate"
                                                    disabled={currentStep !== 2}
                                                    className={touched.finalDate && errors.finalDate ? "has-error" : ""}
                                                    aria-invalid={Boolean(touched.finalDate && errors.finalDate)}
                                                    aria-describedby="finalDate-error"
                                                />
                                                <ErrorMessage name="finalDate">
                                                    {(message) => <ErrorText id="finalDate-error" role="alert">{message}</ErrorText>}
                                                </ErrorMessage>
                                            </GoalFormFieldSet>
                                        </GoalFormBody>
                                        <GoalFormFooter>
                                            {currentStep === 2 && (
                                                <>
                                                    <GoalFormSecondaryButton onClick={() => setCurrentStep(1)} type="button">
                                                        <img src={LeftIcon} alt="" />
                                                        Voltar
                                                    </GoalFormSecondaryButton>
                                                    <GoalFormButton type="submit">
                                                        Calcular planejamento <img src={NoteIcon} alt="" />
                                                    </GoalFormButton>
                                                </>
                                            )}
                                        </GoalFormFooter>
                                    </GoalForm>
                                )}
                            </Formik>
                        </FormContainer>
                    </InfoBox>
                </GoalInfoContent>
            </GoalInfoContainer>
            <Footer />
        </>
    );
};

export default GoalInfo;
