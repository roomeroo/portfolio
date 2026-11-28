# Spec Delta

## Purpose

Gives the owner basic, free visit statistics (page views, referrers, countries) without cookies, personal-data tracking or a consent banner.

## ADDED Requirements

### Requirement: Cookieless analytics in production only
The production site SHALL load Cloudflare Web Analytics. Local development and preview deployments SHALL NOT load any analytics script.

#### Scenario: Production page
- **WHEN** a visitor opens the production site
- **THEN** the Cloudflare Web Analytics beacon loads and no cookie is set

#### Scenario: Local dev
- **WHEN** the owner runs the dev server
- **THEN** no analytics request is made

### Requirement: No consent banner required
The analytics setup SHALL NOT store identifiers on the visitor's device, so no cookie or consent banner is shown.

#### Scenario: Storage audit
- **WHEN** the browser's cookies and local storage are inspected after a visit
- **THEN** the analytics has stored nothing

### Requirement: Non-blocking load
The analytics script SHALL load deferred and SHALL NOT delay rendering or break the page if blocked.

#### Scenario: Ad blocker
- **WHEN** an extension blocks the beacon
- **THEN** the page works normally with no console errors from site code
