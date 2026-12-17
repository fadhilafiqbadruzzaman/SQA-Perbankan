// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands'

// Mencegah bug RangeError "offset is out of range" pada cy.screenshot()
// saat dijalankan melalui Cypress GUI (cypress open) di Windows dengan Display Scaling 125%/150%
Cypress.Screenshot.defaults({
  capture: Cypress.config('isInteractive') ? 'runner' : 'fullPage',
})
