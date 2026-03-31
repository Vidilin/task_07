import {useMemo, useState} from "react";
import {calculateMortgage} from "../../lib/calculateMortgage.ts";
import {RangeInput} from "../ui/RangeInput";
import {formatCurrency} from "../../utils/format.ts";
import style from "./MortgageCalculator.module.css";

export function MortgageCalculator() {
    const [price, setPrice] = useState(5000000)
    const [downPayment, setDownPayment] = useState(1000000)
    const [years, setYears] = useState(20)
    const [annualRate, setAnnualRate] = useState(10)

    const mortgage = useMemo(() => {
        return calculateMortgage({
            price,
            downPayment,
            years,
            annualRate,
        })
    }, [price, downPayment, years, annualRate])

    return (
        <div className={style.layout}>
            <h1 className={style.title}>Калькулятор ипотеки {new Date().getFullYear()}</h1>

            <RangeInput
                label="Стоимость жилья"
                min={1000000}
                max={20000000}
                step={100000}
                value={price}
                onChange={setPrice}
                unit="₽"
                testId={"range-price"}
            />

            <RangeInput
                label="Первоначальный взнос"
                min={1000000}
                max={20000000}
                step={100000}
                value={downPayment}
                onChange={setDownPayment}
                unit="₽"
                testId={"range-down-payment"}
            />

            <RangeInput
                label="Срок"
                min={1}
                max={30}
                step={1}
                value={years}
                onChange={setYears}
                unit="лет"
                testId={"range-years"}
            />

            <RangeInput
                label="Процентная ставка"
                min={0.1}
                max={30}
                step={0.1}
                value={annualRate}
                onChange={setAnnualRate}
                unit="%"
                testId={"range-rate"}
            />

            <div className={style.results}>
                <div>
                    <p>Сумма кредита</p>
                    <span data-testid="result-loan-amount">{formatCurrency(mortgage.loanAmount)}</span>
                </div>
                <div>
                    <p>Ежемесячный платёж</p>
                    <span data-testid="result-monthly-payment">{formatCurrency(mortgage.monthlyPayment)}</span>
                </div>
                <div>
                    <p>Общая выплата</p>
                    <span data-testid="result-total-payment">{formatCurrency(mortgage.totalPayment)}</span>
                </div>
                <div>
                    <p>Сумма процентов</p>
                    <span data-testid="result-total-interest">{formatCurrency(mortgage.totalInterest)}</span>
                </div>
            </div>
        </div>
    )
}