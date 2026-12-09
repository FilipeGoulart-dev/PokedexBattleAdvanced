import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('pokeatlas-onboarded', 'true'));
  await page.route('https://assets.pokestats.gg/**', (route) => route.abort());
});

test('diário é salvo por jogo e não promete cálculo automático de pontos', async ({ page }) => {
  await page.goto('/#feebas');
  await expect(page.getByRole('heading', { name: /Uma busca/ })).toBeVisible();
  await expect(page.getByText('Rota 119 · Hoenn')).toBeVisible();
  await page.getByLabel('Frase atual em Dewford').fill('OVERWHELMING NAME');
  await page.getByLabel('Adicionar peixe fisgado').click();
  await page.getByLabel('Adicionar peixe fisgado').click();
  await expect(page.locator('.feebas-probability')).toContainText('25%');
  await page.getByRole('button', { name: 'Marcar como testado e avançar' }).click();
  await expect(page.locator('.feebas-number strong')).toHaveText('002');
  await page.getByLabel('Jogo para encontrar Feebas').selectOption('platinum');
  await expect(page.getByText('Monte Coronet · Sinnoh')).toBeVisible();
  await page.getByLabel('Número de ontem').fill('06538');
  await page.getByLabel('Número de hoje').fill('05147');
  await expect(
    page.getByText(/O cálculo de coordenadas ainda não está implementado aqui/),
  ).toBeVisible();
  await page.reload();
  await expect(page.getByLabel('Número de ontem')).toHaveValue('06538');
  await expect(page.getByLabel('Número de hoje')).toHaveValue('05147');
  await page.getByLabel('Jogo para encontrar Feebas').selectOption('emerald');
  await expect(page.locator('.feebas-number strong')).toHaveText('002');
  await expect(page.getByLabel('Frase atual em Dewford')).toHaveValue('OVERWHELMING NAME');
  page.once('dialog', (dialog) => dialog.accept());
  await page.getByRole('button', { name: 'Reiniciar diário' }).click();
  await expect(page.locator('.feebas-number strong')).toHaveText('001');
  await expect(page.getByLabel('Frase atual em Dewford')).toHaveValue('');
});

test('remakes exibem alerta da versão e calculadora externa é identificada', async ({ page }) => {
  await page.goto('/#feebas');
  await page.getByLabel('Jogo para encontrar Feebas').selectOption('brilliant-diamond');
  await expect(page.getByText(/versão 1.1.3 ou posterior/)).toBeVisible();
  await expect(page.getByRole('link', { name: /Abrir calculadora PokeStats/ })).toHaveAttribute(
    'href',
    'https://pokestats.gg/feebas-tile-calculator',
  );
});
