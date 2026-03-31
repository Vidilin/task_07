import {test, expect} from '@playwright/test';

test.describe('Mortgage Calculator', () => {
    test.beforeEach(async ({page}) => {
        await page.goto('/');
    });

    // тест вывода результатов расчета после ввода значений
    test('calculates and displays results', async ({page}) => {
        await page.locator('[data-testid="range-price"]').fill('5000000');
        await page.locator('[data-testid="range-down-payment"]').fill('1000000');
        await page.locator('[data-testid="range-years"]').fill('20');
        await page.locator('[data-testid="range-rate"]').fill('10');

        //38 601 рублей
        await expect(page.getByTestId('result-monthly-payment')).toHaveText(/38\s?601/);
    });
});