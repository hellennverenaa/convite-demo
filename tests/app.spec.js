import { test, expect } from '@playwright/test';

test.describe('Samilly & Hallerrandro Wedding App Automated Tests', () => {

  test('Envelope Cover Screen opens on click', async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.waitForLoadState('networkidle');

    // 1. Verify "Clique para abrir" button is visible
    const openBtn = page.getByRole('button', { name: /clique para abrir/i });
    await expect(openBtn).toBeVisible();

    // 2. Click button to open envelope
    await openBtn.click();

    // 3. Wait for GSAP animation to reveal main content
    await page.waitForTimeout(2000);

    // 4. Verify Headline "Noiva & Noivo" H1 is visible
    const headline = page.getByRole('heading', { level: 1 });
    await expect(headline).toBeVisible();
    await expect(headline).toContainText('Noiva');
  });

  test('Mobile Viewport (390px) Mandatory 0px Horizontal Overflow Gate', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('http://localhost:5173');
    await page.waitForLoadState('networkidle');

    // Open envelope
    const openBtn = page.getByRole('button', { name: /clique para abrir/i });
    await openBtn.click();
    await page.waitForTimeout(2000);

    // Measure horizontal overflow
    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth - document.documentElement.clientWidth;
    });

    expect(overflow).toBe(0);
  });

  test('Desktop Viewport (1024px) Mandatory 0px Horizontal Overflow Gate', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.goto('http://localhost:5173');
    await page.waitForLoadState('networkidle');

    // Open envelope
    const openBtn = page.getByRole('button', { name: /clique para abrir/i });
    await openBtn.click();
    await page.waitForTimeout(2000);

    // Measure horizontal overflow
    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth - document.documentElement.clientWidth;
    });

    expect(overflow).toBe(0);
  });

  test('PIX Gift Modal opens and copies PIX key', async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.waitForLoadState('networkidle');

    // Open envelope
    await page.getByRole('button', { name: /clique para abrir/i }).click();
    await page.waitForTimeout(2000);

    // Scroll to Presentes section
    const giftBtn = page.locator('button:has-text("Presentear com PIX")').first();
    await giftBtn.scrollIntoViewIfNeeded();
    await giftBtn.click();

    // Verify modal opens with PIX key
    const modalHeader = page.getByText('Contribuição via PIX', { exact: true });
    await expect(modalHeader).toBeVisible();
    await expect(page.getByText('123.456.789-00')).toBeVisible();

    // Click copy button
    const copyBtn = page.getByRole('button', { name: /copiar chave pix/i });
    await copyBtn.click();
    await expect(page.getByText('Chave PIX Copiada!')).toBeVisible();
  });

  test('RSVP Form submits and presents success confirmation modal', async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.waitForLoadState('networkidle');

    // Open envelope
    await page.getByRole('button', { name: /clique para abrir/i }).click();
    await page.waitForTimeout(2000);

    // Scroll to RSVP section
    await page.locator('#rsvp').scrollIntoViewIfNeeded();

    // Fill form
    await page.fill('#fullName', 'Maria Silva Teste');
    await page.fill('#phone', '75988887777');
    await page.getByText('Sim, estarei presente!').click();
    await page.fill('#message', 'Desejo toda a felicidade aos noivos!');

    // Submit
    await page.getByRole('button', { name: /enviar confirmação/i }).click();

    // Verify confirmation modal
    await expect(page.getByText('Confirmação Enviada!')).toBeVisible();
    await expect(page.getByText('Maria Silva Teste')).toBeVisible();
  });

});
