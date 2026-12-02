import { expect, test } from "@playwright/test";

test("explica a avaliação da solicitação, o impacto da parada e a conferência das peças", async ({ page }) => {
  await page.goto("/");
  const differences = page.getByRole("region", { name: "Diferenciais da LTB360" });

  await expect(differences.getByText(/analisa os dados da empilhadeira e o motivo do contato/)).toBeVisible();
  await expect(differences.getByText(/quando necessário, combina uma visita para diagnosticar a falha no local/i)).toBeVisible();
  await expect(differences.getByText(/considera o impacto da parada da empilhadeira na sua operação ao avaliar a solicitação/)).toBeVisible();
  await expect(differences.getByText(/a própria equipe da LTB360 confere a qualidade/i)).toBeVisible();
});
