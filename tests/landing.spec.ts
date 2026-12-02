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

  const quote = page.getByRole("region", { name: "Manutenção de empilhadeiras em São Paulo" }).getByRole("link", { name: "Solicitar orçamento" });
  await expectWhatsApp(quote, "Olá! Gostaria de solicitar um orçamento de manutenção de empilhadeira. Bairro: ___ | Marca: ___ | Modelo: ___ | Motivo do contato: ___");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Ir para o conteúdo" })).toBeFocused();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await expect(quote).toBeFocused();
  expect(await quote.evaluate((element) => getComputedStyle(element).outlineStyle)).toBe("solid");

  const images = page.locator("img");
  await expect(images).toHaveCount(7);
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
    "Como funciona o atendimento",
    "Locação e peças",
  ]);
  const rental = page.getByRole("link", { name: "Consultar disponibilidade" });
  const parts = page.getByRole("link", { name: "Consultar peças" });
  await expectWhatsApp(rental, "Olá! Gostaria de consultar a disponibilidade de locação de empilhadeira. Equipamento: ___ | Período: ___");
  await expectWhatsApp(parts, "Olá! Gostaria de consultar uma peça para empilhadeira. Componente: ___ | Marca: ___ | Modelo: ___");
  await page.getByRole("region", { name: "Manutenção de empilhadeiras em São Paulo" }).getByRole("link", { name: "Solicitar orçamento" }).focus();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("main").getByRole("link", { name: "Como funciona o atendimento" })).toBeFocused();
  const attendance = page.getByRole("region", { name: "Como funciona o atendimento" });
  const attendanceQuote = attendance.getByRole("link", { name: "Solicitar orçamento" });
  for (const link of [attendanceQuote, rental, parts]) {
    await page.keyboard.press("Tab");
    await expect(link).toBeFocused();
    expect(await link.evaluate((element) => getComputedStyle(element).outlineStyle)).toBe("solid");
  }
});

test("navega pelo cabeçalho e mantém o orçamento acessível", async ({ page }, testInfo) => {
  await page.goto("/");
  const header = page.getByRole("banner");
  const nav = header.getByRole("navigation", { name: "Menu principal" });
  const menu = header.getByRole("button", { name: "Menu" });
  const quote = header.getByRole("link", { name: "Solicitar Orçamento", exact: true });
  const heroQuote = page.getByRole("region", { name: "Manutenção de empilhadeiras em São Paulo" }).getByRole("link", { name: "Solicitar orçamento" });
  await expect(quote).toHaveAttribute("href", (await heroQuote.getAttribute("href")) ?? "");
  const mobile = testInfo.project.name === "celular";

  if (mobile) {
    await menu.focus();
    await page.keyboard.press("Enter");
    await expect(menu).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Enter");
    await expect(menu).toHaveAttribute("aria-expanded", "false");
  }

  for (const [label, heading] of [
    ["Manutenção", "Manutenção preventiva e corretiva"],
    ["Diferenciais", "Diferenciais da LTB360"],
    ["Locação e peças", "Locação e peças"],
  ]) {
    if (mobile) {
      await expect(menu).toHaveAttribute("aria-expanded", "false");
      await expect(nav).toBeHidden();
      await menu.focus();
      await page.keyboard.press("Enter");
      await expect(menu).toHaveAttribute("aria-expanded", "true");
      await page.keyboard.press("Tab");
      await expect(nav.getByRole("link", { name: "Manutenção", exact: true })).toBeFocused();
    }
    const link = nav.getByRole("link", { name: label, exact: true });
    if (mobile) {
      await link.focus();
      expect(await link.evaluate((element) => getComputedStyle(element).outlineStyle)).toBe("solid");
      await page.keyboard.press("Enter");
      await expect(menu).toHaveAttribute("aria-expanded", "false");
    } else {
      await link.click();
    }
    const destination = page.getByRole("heading", { name: heading, exact: true });
    await expect(destination).toBeFocused();
    await expect(destination).toBeInViewport();
    await expect.poll(async () => (await destination.boundingBox())!.y).toBeGreaterThanOrEqual((await header.boundingBox())!.height);
  }
  await expect(quote).toBeInViewport();
});

test("explica as etapas do atendimento a partir da manutenção", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("main").getByRole("link", { name: "Como funciona o atendimento" }).click();
  const attendance = page.getByRole("region", { name: "Como funciona o atendimento" });
  await expect(attendance.getByRole("heading", { level: 2 })).toBeInViewport();
  await expect(attendance.getByRole("heading", { level: 3 })).toHaveText([
    "Envie os dados pelo WhatsApp",
    "A equipe avalia a solicitação",
    "Combine o diagnóstico no local",
  ]);
});

test("permite solicitar orçamento depois das etapas do atendimento", async ({ page }) => {
  await page.goto("/");
  const hero = page.getByRole("region", { name: "Manutenção de empilhadeiras em São Paulo" });
  const heroQuote = hero.getByRole("link", { name: "Solicitar orçamento" });
  const attendance = page.getByRole("region", { name: "Como funciona o atendimento" });
  const quote = attendance.getByRole("link", { name: "Solicitar orçamento" });
  await expect(quote).toHaveAttribute("href", (await heroQuote.getAttribute("href")) ?? "");

  const steps = await attendance.getByRole("list").boundingBox();
  const button = await quote.boundingBox();
  expect(button!.y).toBeGreaterThanOrEqual(steps!.y + steps!.height);

  await page.getByRole("main").getByRole("link", { name: "Como funciona o atendimento" }).click();
  await page.keyboard.press("Tab");
  await expect(quote).toBeFocused();
  await expect(quote).toBeInViewport();
  await expect(quote).toHaveCSS("outline-style", "solid");
});
