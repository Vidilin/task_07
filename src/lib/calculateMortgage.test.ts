import {describe, it, expect} from 'vitest'
import {calculateMortgage} from './calculateMortgage'

describe('calculateMortgage', () => {
    // тест суммы кредита
    describe('loan amount', () => {
        // сумма кредита = стоимость жилья - первоначальный взнос
        it('equals price minus down payment', () => {
            const result = calculateMortgage({
                price: 5000000,
                downPayment: 1000000,
                annualRate: 10,
                years: 20,
            });

            expect(result.loanAmount).toBe(4000000);
        });

        // сумма кредита при 0 первоначальном взносе должна быть равна самой себе
        it('equals price when down payment is zero', () => {
            const result = calculateMortgage({
                price: 3000000,
                downPayment: 0,
                annualRate: 10,
                years: 20,
            });

            expect(result.loanAmount).toBe(3000000);
        });
    });

    // тест всех показателей расчета
    describe('with interest rate', () => {
        const input = {
            price: 5000000,
            downPayment: 1000000,
            annualRate: 10,
            years: 20,
        };

        // ежемесячный платеж
        it('calculates monthly payment', () => {
            const result = calculateMortgage(input);

            expect(result.monthlyPayment).toBeCloseTo(38601, 0);
        });

        // общая выплата
        it('calculates total payment', () => {
            const result = calculateMortgage(input);

            expect(result.totalPayment).toBeCloseTo(9264208, 0);
        });

        // сумма процентов
        it('calculates total interest', () => {
            const result = calculateMortgage(input);

            expect(result.totalInterest).toBeCloseTo(5264208, 0);
        });

        // общая выплата = ежемесячный платёж * кол-во месяцев
        it('totalPayment equals monthlyPayment × months', () => {
            const result = calculateMortgage(input);
            const months = input.years * 12;

            expect(result.totalPayment).toBeCloseTo(result.monthlyPayment * months, 0);
        });
    });
});