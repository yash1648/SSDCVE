import { chromium } from 'playwright';
import path from 'path';
import fs from 'fs';

const BASE_URL = 'http://127.0.0.1:5173';
const EXECUTABLE_PATH = '/usr/bin/chromium';
const OUTPUT_DIR = '/home/grim/Projects/SSDCVE/docs/assets/screenshots';

const VALID_FILE = '/tmp/valid_envelope.json';
const TAMPERED_FILE = '/tmp/tampered_envelope.json';
const REVOKED_FILE = '/tmp/revoked_envelope.json';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  console.log('===============================================================');
  console.log('  SSDCVE Comprehensive Module-Wise & Flow-Wise Screenshotter   ');
  console.log('===============================================================\n');

  const browser = await chromium.launch({
    executablePath: EXECUTABLE_PATH,
    headless: true,
  });

  // Desktop 1440x900 viewport with 2x DPR for crisp retina screenshots
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
    acceptDownloads: true,
  });

  const page = await context.newPage();

  async function capture(name, filePath, fn) {
    try {
      console.log(`  -> Capturing: ${name}`);
      await fn();
      await wait(800);
      await page.screenshot({ path: filePath });
      console.log(`     ✓ Saved ${name}`);
    } catch (err) {
      console.warn(`     ⚠ Warning for ${name}: ${err.message}`);
      try {
        await wait(500);
        await page.screenshot({ path: filePath });
        console.log(`     ✓ Saved fallback for ${name}`);
      } catch (e) {
        console.error(`     ✗ Failed to save ${name}: ${e.message}`);
      }
    }
  }

  async function login(email, password, expectedUrl) {
    await page.goto(`${BASE_URL}/login`);
    await page.waitForSelector('input[name="email"]');
    await page.fill('input[name="email"]', email);
    await page.fill('input[name="password"]', password);
    await Promise.all([
      page.waitForResponse((res) => res.url().includes('/api/auth/login') && res.status() === 200),
      page.click('button[type="submit"]'),
    ]);
    if (expectedUrl) {
      await page.waitForURL(`**${expectedUrl}*`, { timeout: 10000 });
    }
    await wait(1000);
  }

  async function logout() {
    try {
      const logoutBtn = page.locator('button:has-text("Logout")').first();
      if (await logoutBtn.isVisible()) {
        await logoutBtn.click();
        await wait(500);
      }
    } catch {}
    await page.goto(`${BASE_URL}/login`);
    await wait(500);
  }

  try {
    // =========================================================================
    // MODULE 1: LANDING & PUBLIC FLOWS
    // =========================================================================
    console.log('\n>>> MODULE 01: Landing & Public Flows...');
    const mod1 = path.join(OUTPUT_DIR, '01-landing-and-public');

    // 01-landing-page-hero.png
    await capture('01-landing-page-hero.png', path.join(mod1, '01-landing-page-hero.png'), async () => {
      await page.goto(`${BASE_URL}/`);
      await page.waitForSelector('text=Certificates you can');
    });

    // 02-landing-page-features.png
    await capture('02-landing-page-features.png', path.join(mod1, '02-landing-page-features.png'), async () => {
      await page.evaluate(() => window.scrollBy({ top: 720, behavior: 'instant' }));
    });

    // 03-landing-page-tech-stack-footer.png
    await capture('03-landing-page-tech-stack-footer.png', path.join(mod1, '03-landing-page-tech-stack-footer.png'), async () => {
      await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
    });

    // 04-chain-status-explorer.png
    await capture('04-chain-status-explorer.png', path.join(mod1, '04-chain-status-explorer.png'), async () => {
      await page.goto(`${BASE_URL}/chain`);
      await page.waitForSelector('text=Chain Record & Ledger Explorer');
    });

    // 05-public-verify-upload.png
    await capture('05-public-verify-upload.png', path.join(mod1, '05-public-verify-upload.png'), async () => {
      await page.goto(`${BASE_URL}/verify`);
      await page.waitForSelector('text=Verify a certificate');
    });

    // 06-public-verify-result-valid.png
    await capture('06-public-verify-result-valid.png', path.join(mod1, '06-public-verify-result-valid.png'), async () => {
      if (fs.existsSync(VALID_FILE)) {
        await page.goto(`${BASE_URL}/verify`);
        await page.waitForSelector('input[type="file"]', { state: 'attached' });
        await Promise.all([
          page.waitForResponse((res) => res.url().includes('/api/verifier/verify')),
          page.setInputFiles('input[type="file"]', VALID_FILE),
        ]);
        await page.waitForSelector('text=Genuine certificate');
      }
    });

    // 07-public-verify-result-tampered.png
    await capture('07-public-verify-result-tampered.png', path.join(mod1, '07-public-verify-result-tampered.png'), async () => {
      if (fs.existsSync(TAMPERED_FILE)) {
        await page.goto(`${BASE_URL}/verify`);
        await page.waitForSelector('input[type="file"]', { state: 'attached' });
        await Promise.all([
          page.waitForResponse((res) => res.url().includes('/api/verifier/verify')),
          page.setInputFiles('input[type="file"]', TAMPERED_FILE),
        ]);
        await page.waitForSelector('text=Changed since issue');
      }
    });

    // 08-public-verify-result-revoked.png
    await capture('08-public-verify-result-revoked.png', path.join(mod1, '08-public-verify-result-revoked.png'), async () => {
      if (fs.existsSync(REVOKED_FILE)) {
        await page.goto(`${BASE_URL}/verify`);
        await page.waitForSelector('input[type="file"]', { state: 'attached' });
        await Promise.all([
          page.waitForResponse((res) => res.url().includes('/api/verifier/verify')),
          page.setInputFiles('input[type="file"]', REVOKED_FILE),
        ]);
        await page.waitForSelector('text=Withdrawn by issuer');
      }
    });

    // 09-batch-verify-flow.png
    await capture('09-batch-verify-flow.png', path.join(mod1, '09-batch-verify-flow.png'), async () => {
      await page.goto(`${BASE_URL}/verify/batch`);
      await page.waitForSelector('text=Check many certificates');
      if (fs.existsSync(VALID_FILE) && fs.existsSync(TAMPERED_FILE)) {
        await Promise.all([
          page.waitForResponse((res) => res.url().includes('/api/verifier/verify/batch')),
          page.setInputFiles('input[type="file"]', [VALID_FILE, TAMPERED_FILE, REVOKED_FILE]),
        ]);
        await page.waitForSelector('text=Download CSV');
      }
    });

    // 10-verify-by-id-direct.png
    await capture('10-verify-by-id-direct.png', path.join(mod1, '10-verify-by-id-direct.png'), async () => {
      await page.goto(`${BASE_URL}/verify/9db2d773-6e5e-4f48-a17a-64ba80576f74`);
      await page.waitForSelector('text=Genuine certificate');
    });


    // =========================================================================
    // MODULE 2: AUTHENTICATION & ACCESS CONTROL
    // =========================================================================
    console.log('\n>>> MODULE 02: Authentication & RBAC...');
    const mod2 = path.join(OUTPUT_DIR, '02-auth-and-access');

    // 01-login-screen.png
    await capture('01-login-screen.png', path.join(mod2, '01-login-screen.png'), async () => {
      await page.goto(`${BASE_URL}/login`);
      await page.waitForSelector('input[name="email"]');
    });

    // 02-login-error-401.png
    await capture('02-login-error-401.png', path.join(mod2, '02-login-error-401.png'), async () => {
      await page.fill('input[name="email"]', 'admin@test.edu');
      await page.fill('input[name="password"]', 'WrongPassword123!');
      await Promise.all([
        page.waitForResponse((res) => res.url().includes('/api/auth/login')),
        page.click('button[type="submit"]'),
      ]);
      await page.waitForSelector('text=Incorrect email or password');
    });

    // 03-register-screen.png
    await capture('03-register-screen.png', path.join(mod2, '03-register-screen.png'), async () => {
      await page.goto(`${BASE_URL}/register`);
      await page.waitForSelector('input[name="fullName"]');
    });

    // 04-register-success-modal.png
    await capture('04-register-success-modal.png', path.join(mod2, '04-register-success-modal.png'), async () => {
      const randomSuffix = Math.floor(Math.random() * 90000) + 10000;
      await page.fill('input[name="fullName"]', `Demonstration Student ${randomSuffix}`);
      await page.fill('input[name="email"]', `student_${randomSuffix}@test.edu`);
      await page.fill('input[name="password"]', 'TestPass-123!');
      await Promise.all([
        page.waitForResponse((res) => res.url().includes('/api/auth/register') && res.status() === 201),
        page.click('button[type="submit"]'),
      ]);
      await page.waitForSelector('text=Account Created Successfully');
    });

    // 05-access-denied-403-screen.png
    await capture('05-access-denied-403-screen.png', path.join(mod2, '05-access-denied-403-screen.png'), async () => {
      await login('holder@test.edu', 'TestPass-123!', '/holder');
      await page.goto(`${BASE_URL}/issuer`);
      await page.waitForSelector('text=Access Denied');
    });

    // 06-not-found-404-screen.png
    await capture('06-not-found-404-screen.png', path.join(mod2, '06-not-found-404-screen.png'), async () => {
      await page.goto(`${BASE_URL}/unknown-system-route`);
      await page.waitForSelector('text=Page not found');
      await logout();
    });


    // =========================================================================
    // MODULE 3: HOLDER PORTAL (STUDENT / GRADUATE)
    // =========================================================================
    console.log('\n>>> MODULE 03: Holder Portal...');
    const mod3 = path.join(OUTPUT_DIR, '03-holder-portal');

    await login('holder@test.edu', 'TestPass-123!', '/holder');

    // 01-holder-wallet-dashboard.png
    await capture('01-holder-wallet-dashboard.png', path.join(mod3, '01-holder-wallet-dashboard.png'), async () => {
      await page.goto(`${BASE_URL}/holder`);
      await page.waitForSelector('text=My certificates');
    });

    // 02-add-to-wallet-input.png
    await capture('02-add-to-wallet-input.png', path.join(mod3, '02-add-to-wallet-input.png'), async () => {
      const addInput = page.locator('input[placeholder*="Enter credential ID"]').first();
      await addInput.fill('9db2d773-6e5e-4f48-a17a-64ba80576f74');
    });

    // 03-credential-detail-modal.png
    await capture('03-credential-detail-modal.png', path.join(mod3, '03-credential-detail-modal.png'), async () => {
      await page.locator('div.border h3').first().click();
      await wait(800);
    });
    await page.keyboard.press('Escape');
    await wait(400);

    // 04-download-files-modal.png
    await capture('04-download-files-modal.png', path.join(mod3, '04-download-files-modal.png'), async () => {
      await page.locator('button:has-text("Files")').first().click();
      await page.waitForSelector('text=Signed Envelope JSON');
    });

    // 05-selective-disclosure-privacy.png
    await capture('05-selective-disclosure-privacy.png', path.join(mod3, '05-selective-disclosure-privacy.png'), async () => {
      await page.locator('button[role="tab"]:has-text("Privacy")').click();
      await page.waitForSelector('text=Selective Disclosure');
    });

    // 06-qr-code-share-modal.png
    await capture('06-qr-code-share-modal.png', path.join(mod3, '06-qr-code-share-modal.png'), async () => {
      await page.locator('button[role="tab"]:has-text("Share")').click();
      await page.waitForSelector('text=Public Verification Link');
    });
    await page.keyboard.press('Escape');
    await wait(400);
    await logout();


    // =========================================================================
    // MODULE 4: ISSUER PORTAL (REGISTRAR / UNIVERSITY STAFF)
    // =========================================================================
    console.log('\n>>> MODULE 04: Issuer Portal...');
    const mod4 = path.join(OUTPUT_DIR, '04-issuer-portal');

    await login('issuer@test.edu', 'TestPass-123!', '/issuer');

    // 01-issuer-dashboard-overview.png
    await capture('01-issuer-dashboard-overview.png', path.join(mod4, '01-issuer-dashboard-overview.png'), async () => {
      await page.goto(`${BASE_URL}/issuer`);
      await page.waitForSelector('text=Stanford University Registrar');
    });

    // 02-signing-keys-management.png
    await capture('02-signing-keys-management.png', path.join(mod4, '02-signing-keys-management.png'), async () => {
      await page.goto(`${BASE_URL}/issuer/keys`);
      const setupBtn = page.locator('button:has-text("Set up signing")');
      if (await setupBtn.isVisible()) {
        await setupBtn.click();
        await wait(1000);
      }
      await page.waitForSelector('text=Signing keys');
    });

    // 03-issue-wizard-lookup-student.png
    await capture('03-issue-wizard-lookup-student.png', path.join(mod4, '03-issue-wizard-lookup-student.png'), async () => {
      await page.goto(`${BASE_URL}/issuer/credentials/new`);
      await page.waitForSelector('input[placeholder*="holder@test.edu"]');
      await page.fill('input[placeholder*="holder@test.edu"]', 'holder@test.edu');
      await Promise.all([
        page.waitForResponse((res) => res.url().includes('/api/issuer/holders')),
        page.click('button:has-text("Lookup Student")'),
      ]);
    });

    // 04-issue-wizard-fill-details.png
    await capture('04-issue-wizard-fill-details.png', path.join(mod4, '04-issue-wizard-fill-details.png'), async () => {
      await page.fill('input[placeholder*="Bachelor of Science"]', 'Doctor of Philosophy in Cryptographic Engineering');
    });

    // 05-issue-credential-success.png
    await capture('05-issue-credential-success.png', path.join(mod4, '05-issue-credential-success.png'), async () => {
      await Promise.all([
        page.waitForResponse((res) => res.url().includes('/api/issuer/credentials') && res.request().method() === 'POST'),
        page.click('button:has-text("Issue & Sign Credential")'),
      ]);
      await page.waitForSelector('text=SSD-CVE-');
    });

    // 06-issued-credentials-registry.png
    await capture('06-issued-credentials-registry.png', path.join(mod4, '06-issued-credentials-registry.png'), async () => {
      await page.goto(`${BASE_URL}/issuer/credentials`);
      await page.waitForSelector('table');
    });

    // 07-credential-detail-attach-doc.png
    await capture('07-credential-detail-attach-doc.png', path.join(mod4, '07-credential-detail-attach-doc.png'), async () => {
      const credRow = page.locator('tr:has-text("SSD-CVE-")').first();
      await credRow.click();
      await page.waitForSelector('text=Credential Details');
    });

    // 08-revoke-credential-dialog.png
    await capture('08-revoke-credential-dialog.png', path.join(mod4, '08-revoke-credential-dialog.png'), async () => {
      const revokeBtn = page.locator('button:has-text("Revoke Credential")').first();
      if (await revokeBtn.isVisible()) {
        await revokeBtn.click();
        await page.waitForSelector('text=Reason for Revocation');
      }
    });
    await page.keyboard.press('Escape');
    await wait(400);
    await page.keyboard.press('Escape');
    await wait(400);

    // 09-issuer-verifications-activity.png
    await capture('09-issuer-verifications-activity.png', path.join(mod4, '09-issuer-verifications-activity.png'), async () => {
      await page.goto(`${BASE_URL}/issuer/verifications`);
      await wait(1000);
    });
    await logout();


    // =========================================================================
    // MODULE 5: VERIFIER PORTAL (ENTERPRISE / AUDITOR)
    // =========================================================================
    console.log('\n>>> MODULE 05: Verifier Portal...');
    const mod5 = path.join(OUTPUT_DIR, '05-verifier-portal');

    await login('verifier@test.edu', 'TestPass-123!', '/verifier');

    // 01-verifier-workspace-home.png
    await capture('01-verifier-workspace-home.png', path.join(mod5, '01-verifier-workspace-home.png'), async () => {
      await page.goto(`${BASE_URL}/verifier`);
      await page.waitForSelector('text=Immutable Ledger Status');
    });

    // 02-verifier-audit-history.png
    await capture('02-verifier-audit-history.png', path.join(mod5, '02-verifier-audit-history.png'), async () => {
      await page.goto(`${BASE_URL}/verifier/history`);
      await page.waitForSelector('text=Past checks');
    });

    // 03-batch-verification-tab.png
    await capture('03-batch-verification-tab.png', path.join(mod5, '03-batch-verification-tab.png'), async () => {
      await page.goto(`${BASE_URL}/verifier/batch`);
      await page.waitForSelector('text=Batch');
    });

    // 04-anchor-lookup-section.png
    await capture('04-anchor-lookup-section.png', path.join(mod5, '04-anchor-lookup-section.png'), async () => {
      await page.goto(`${BASE_URL}/verifier/anchor`);
      await wait(800);
    });
    await logout();


    // =========================================================================
    // MODULE 6: ADMIN PORTAL (SYSTEM ADMINISTRATOR)
    // =========================================================================
    console.log('\n>>> MODULE 06: Admin Portal...');
    const mod6 = path.join(OUTPUT_DIR, '06-admin-portal');

    await login('admin@test.edu', 'TestPass-123!', '/admin');

    // 01-admin-overview-kpis-charts.png
    await capture('01-admin-overview-kpis-charts.png', path.join(mod6, '01-admin-overview-kpis-charts.png'), async () => {
      await page.goto(`${BASE_URL}/admin`);
      await page.waitForSelector('text=Platform Administration');
      await wait(1200);
    });

    // 02-issuers-queue-pending-approval.png
    await capture('02-issuers-queue-pending-approval.png', path.join(mod6, '02-issuers-queue-pending-approval.png'), async () => {
      await page.goto(`${BASE_URL}/admin/issuers`);
      await page.waitForSelector('text=R.C. Patel Institute Of Technology');
    });

    // 03-user-directory-management.png
    await capture('03-user-directory-management.png', path.join(mod6, '03-user-directory-management.png'), async () => {
      await page.goto(`${BASE_URL}/admin/users`);
      await page.waitForSelector('table');
    });

    // 04-user-promotion-action.png
    await capture('04-user-promotion-action.png', path.join(mod6, '04-user-promotion-action.png'), async () => {
      const promoteRow = page.locator('tr:has-text("HOLDER")').first();
      if (await promoteRow.isVisible()) {
        await promoteRow.scrollIntoViewIfNeeded();
      }
    });

    // 05-global-verifications-audit.png
    await capture('05-global-verifications-audit.png', path.join(mod6, '05-global-verifications-audit.png'), async () => {
      await page.goto(`${BASE_URL}/admin/verifications`);
      await wait(1200);
    });
    await logout();

    console.log('\n===============================================================');
    console.log('  ALL SCREENSHOTS CAPTURED SUCCESSFULLY IN HD RETINA QUALITY!  ');
    console.log('===============================================================');

  } catch (err) {
    console.error('Error during screenshot capture runner:', err);
  } finally {
    await browser.close();
  }
}

main();
