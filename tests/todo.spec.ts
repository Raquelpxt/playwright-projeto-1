import { test, expect } from '@playwright/test';

test('deve adicionar duas tarefas e concluir uma', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc/#/');
    await page.getByRole('textbox', { name: 'What needs to be done?' }).click();
    await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('Comprar leite');
    await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
    await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('Estudar Playwright');
    await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
    await page.getByRole('listitem').filter({ hasText: 'Comprar leite' }).getByLabel('Toggle Todo').check();
    await expect(page.getByText('1 item left')).toBeVisible();
});