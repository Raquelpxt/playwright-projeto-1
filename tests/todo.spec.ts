import { test, expect, type Page } from '@playwright/test';

async function adicionarTarefa(page: Page, texto: string) {
    const input = page.getByRole('textbox', { name: 'What needs to be done?' });
    await input.fill(texto);
    await input.press('Enter');
}

test.beforeEach(async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc/#/');
});

test('deve adicionar duas tarefas e concluir uma', async ({ page }) => {
    await adicionarTarefa(page, 'Comprar leite');
    await adicionarTarefa(page, 'Estudar Playwright');
    await page.getByRole('listitem').filter({ hasText: 'Comprar leite' }).getByLabel('Toggle Todo').check();
    await expect(page.getByText('1 item left')).toBeVisible();
});

test('deve filtrar apenas tarefas concluídas', async ({ page }) => {
    await adicionarTarefa(page, 'Comprar leite');
    await adicionarTarefa(page, 'Estudar Playwright');
    await page.getByRole('listitem').filter({ hasText: 'Comprar leite' }).getByLabel('Toggle Todo').check();

    await page.getByRole('link', { name: 'Completed' }).click();

    await expect(page.getByText('Comprar leite')).toBeVisible();
    await expect(page.getByText('Estudar Playwright')).not.toBeVisible();
});

test('teste com erro propositado para analisar falha na pipeline', async ({ page }) => {
    await adicionarTarefa(page, 'Comprar leite');
    await expect(page.getByText('99 items left')).toBeVisible();
});