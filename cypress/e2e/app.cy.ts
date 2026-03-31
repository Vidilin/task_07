describe('Mortgage calculator', () => {
    // тест вывода результатов расчета после ввода значений
    it('calculates and displays results', () => {
        cy.visit('/');

        cy.get('[data-testid="range-price"]')
            .then(($input) => {
                setReactNumberInput($input[0] as HTMLInputElement, 5000000);
            });

        cy.get('[data-testid="range-down-payment"]')
            .then(($input) => {
                setReactNumberInput($input[0] as HTMLInputElement, 1000000);
            });

        cy.get('[data-testid="range-years"]')
            .then(($input) => {
                setReactNumberInput($input[0] as HTMLInputElement, 20);
            });

        cy.get('[data-testid="range-rate"]')
            .then(($input) => {
                setReactNumberInput($input[0] as HTMLInputElement, 10);
            });

        cy.contains('[data-testid="result-monthly-payment"]', '38 601');
    });
});

// обёртка для установки значения в Input type Number без сайд-эффектов
function setReactNumberInput(input: HTMLInputElement, value: number): void {
    const descriptor = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
    if (descriptor && descriptor.set) {
        descriptor.set.call(input, value);
    } else {
        input.value = value.toString();
    }

    input.dispatchEvent(new Event('input', {bubbles: true}));
}