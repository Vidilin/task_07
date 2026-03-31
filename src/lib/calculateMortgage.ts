export interface MortgageInput {
    // Стоимость жилья
    price: number
    // Первоначальный взнос
    downPayment: number
    // Ставка
    annualRate: number
    // Срок
    years: number
}

export interface MortgageResult {
    // Сумма кредита
    loanAmount: number
    // Ежемесячный платёж
    monthlyPayment: number
    // Общая выплата
    totalPayment: number
    // Сумма процентов
    totalInterest: number
}

export function calculateMortgage(input: MortgageInput): MortgageResult {
    const {price, downPayment, annualRate, years} = input

    const loanAmount = price - downPayment
    const monthlyRate = annualRate / 12 / 100
    const months = years * 12

    const factor = Math.pow(1 + monthlyRate, months)

    const monthlyPayment =
        loanAmount * (monthlyRate * factor) / (factor - 1)

    const totalPayment = monthlyPayment * months
    const totalInterest = totalPayment - loanAmount

    return {
        loanAmount,
        monthlyPayment,
        totalPayment,
        totalInterest,
    }
}