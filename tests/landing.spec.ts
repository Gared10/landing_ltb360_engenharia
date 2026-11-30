import { expect, test, type Locator } from "@playwright/test";

async function expectWhatsApp(link: Locator, message: string) {
  const href = await link.getAttribute("href");
  const url = new URL(href ?? "");
  expect(url.origin + url.pathname).toBe("https://wa.me/5511959856400");
  expect(url.searchParams.get("text")).toBe(message);
}

test("permite solicitar orçamento de manutenção em São Paulo", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Manutenção de empilhadeiras em São Paulo");
  await expect(page.getByText("Atendimento na cidade de São Paulo")).toBeVisible();

  const quote = page.getByRole("link", { name: "Solicitar orçamento" });
  await expectWhatsApp(quote, "Olá! Gostaria de solicitar um orçamento de manutenção de empilhadeira. Bairro: ___ | Marca: ___ | Modelo: ___ | Motivo do contato: ___");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Ir para o conteúdo" })).toBeFocused();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await expect(quote).toBeFocused();
  expect(await quote.evaluate((element) => getComputedStyle(element).outlineStyle)).toBe("solid");

  const images = page.locator("img");
  await expect(images).toHaveCount(4);
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((element) => (element as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }

  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    await page.evaluate(() => document.documentElement.clientWidth),
  );
});

test("explica manutenção preventiva, corretiva e diagnóstico no local", async ({ page }) => {
  await page.goto("/");
  const maintenance = page.getByRole("region", { name: "Manutenção preventiva e corretiva" });
  await expect(maintenance.getByRole("heading", { name: "Manutenção preventiva", exact: true })).toBeVisible();
  await expect(maintenance.getByRole("heading", { name: "Manutenção corretiva", exact: true })).toBeVisible();
  await expect(maintenance.getByText(/diagnosticar a falha no local/)).toBeVisible();
  await expect(maintenance.getByText(/elétricas e a combustão/)).toBeVisible();
  await expect(maintenance.getByText(/marca e o modelo/)).toBeVisible();
});

test("apresenta os três diferenciais depois da manutenção", async ({ page }) => {
  await page.goto("/");
  const differences = page.getByRole("region", { name: "Diferenciais da LTB360" });
  await expect(differences.getByRole("heading", { level: 3 })).toHaveText([
    "Facilidade para resolver o problema",
    "Agilidade na execução",
    "Verificação da qualidade das peças",
  ]);
  await expect(page.getByRole("main").getByRole("heading", { level: 2 }).nth(1)).toHaveText("Diferenciais da LTB360");
});

test("permite consultar locação e peças com mensagens próprias", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("main").getByRole("heading", { level: 2 })).toHaveText([
    "Manutenção preventiva e corretiva",
    "Diferenciais da LTB360",
    "Locação e peças",
  ]);
  const rental = page.getByRole("link", { name: "Consultar disponibilidade" });
  const parts = page.getByRole("link", { name: "Consultar peças" });
  await expectWhatsApp(rental, "Olá! Gostaria de consultar a disponibilidade de locação de empilhadeira. Equipamento: ___ | Período: ___");
  await expectWhatsApp(parts, "Olá! Gostaria de consultar uma peça para empilhadeira. Componente: ___ | Marca: ___ | Modelo: ___");
  await page.getByRole("link", { name: "Solicitar orçamento" }).focus();
  for (const link of [rental, parts]) {
    await page.keyboard.press("Tab");
    await expect(link).toBeFocused();
    expect(await link.evaluate((element) => getComputedStyle(element).outlineStyle)).toBe("solid");
  }
});
