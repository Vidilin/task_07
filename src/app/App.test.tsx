import {describe, it, expect} from 'vitest'
import {render, screen, fireEvent} from '@testing-library/react'
import {App} from "./App";

describe('App', () => {

    // тест отрисовки приложения
    it('renders mortgage calculator', () => {
        render(<App/>);

        expect(screen.getByText(/калькулятор ипотеки/i)).toBeInTheDocument();
    });

    // тест вывода результатов расчета после ввода значений
    it('shows monthly payment after input', () => {
        render(<App/>);

        fireEvent.change(screen.getByTestId('range-price'), {
            target: {value: '5000000'},
        });

        fireEvent.change(screen.getByTestId('range-down-payment'), {
            target: {value: '1000000'},
        });

        fireEvent.change(screen.getByTestId('range-years'), {
            target: {value: '20'},
        });

        fireEvent.change(screen.getByTestId('range-rate'), {
            target: {value: '10'},
        });

        expect(
            screen.getByTestId('result-monthly-payment')
        ).toHaveTextContent(/38 601/i);
    });
});