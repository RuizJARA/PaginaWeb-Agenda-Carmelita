import { test, expect } from '@playwright/test'

test.describe('Home Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('should load the home page', async ({ page }) => {
    await expect(page).toHaveTitle(/Finca La Carmelita/)
    await expect(page.locator('h1')).toContainText('Finca La Carmelita')
  })

  test('should display services section', async ({ page }) => {
    await expect(page.getByText('Nuestros Servicios')).toBeVisible()
    await expect(page.getByText('Cancha de Fútbol')).toBeVisible()
    await expect(page.getByText('Parqueadero')).toBeVisible()
    await expect(page.getByText('Baños')).toBeVisible()
  })

  test('should display schedule information', async ({ page }) => {
    await expect(page.getByText('Horarios de Atención')).toBeVisible()
    await expect(page.getByText(/Lun-Sáb/i)).toBeVisible()
    await expect(page.getByText(/\$80\.000/i)).toBeVisible()
  })

  test('should display stay section', async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    await expect(page.getByText('Nuestras Habitaciones')).toBeVisible()
    await expect(page.getByText(/habitación/i).first()).toBeVisible()
  })

  test('should display price information', async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    await expect(page.getByText('Tarifas de Estadía')).toBeVisible()
    await expect(page.getByText(/\$50\.000/i)).toBeVisible()
    await expect(page.getByText(/\$30\.000/i)).toBeVisible()
  })

  test('should have WhatsApp floating button', async ({ page }) => {
    const whatsappButton = page.locator('button[aria-label*="WhatsApp"]')
    await expect(whatsappButton).toBeVisible()
  })

  test('should open WhatsApp on reserve button click', async ({ page, context }) => {
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      page.getByRole('button', { name: /reserva ahora/i }).first().click(),
    ])

    await expect(newPage.url()).toContain('wa.me/573013851608')
    await newPage.close()
  })

  test('should open WhatsApp on stay reserve button click', async ({ page, context }) => {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      page.getByRole('button', { name: /reserva tu estadía ahora/i }).click(),
    ])

    await expect(newPage.url()).toContain('wa.me/573013851608')
    await newPage.close()
  })

  test('should be responsive on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    
    await expect(page.locator('h1')).toBeVisible()
    await expect(page.getByText('Nuestros Servicios')).toBeVisible()
    
    // Check that layout adapts to mobile
    const servicesSection = page.locator('section#servicios')
    await expect(servicesSection).toBeVisible()
  })

  test('should be responsive on desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 })
    
    await expect(page.locator('h1')).toBeVisible()
    
    // Check that grid layouts work on desktop
    const serviceCards = page.locator('section#servicios .MuiCard-root')
    const count = await serviceCards.count()
    expect(count).toBeGreaterThanOrEqual(3)
  })

  test('should have smooth scroll behavior', async ({ page }) => {
    const scrollBehavior = await page.evaluate(() => {
      return window.getComputedStyle(document.documentElement).scrollBehavior
    })
    expect(scrollBehavior).toBe('smooth')
  })
})
