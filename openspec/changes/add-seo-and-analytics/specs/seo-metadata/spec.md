# Spec Delta

## Purpose

Makes the portfolio discoverable in search engines and attractive when shared on social networks, in both languages, without indexing utility pages.

## ADDED Requirements

### Requirement: Meta description and canonical
Every indexable page SHALL have a localised meta description (max 160 characters) and a canonical link with its absolute production URL.

#### Scenario: English home
- **WHEN** `/en/` is inspected
- **THEN** it has an English description and `<link rel="canonical" href="https://<site>/en/">`

### Requirement: Social sharing cards
Every indexable page SHALL declare Open Graph (`og:title`, `og:description`, `og:url`, `og:image`, `og:locale` plus `og:locale:alternate`, `og:type`) and `twitter:card=summary_large_image` tags. The home page image SHALL be a branded 1200×630 image in the page's language showing the name and role title on the site theme.

#### Scenario: LinkedIn share
- **WHEN** the home URL is pasted into LinkedIn
- **THEN** the preview shows the branded image, "Adrián Romero" and the role description

#### Scenario: Project share
- **WHEN** a project detail URL is shared
- **THEN** the preview uses the project title and summary, and the project cover (or the default image if none)

### Requirement: Structured data
The home page SHALL include JSON-LD of type `Person` with name, job title (matching the site's role title in that locale), URL, and `sameAs` links to LinkedIn and GitHub.

#### Scenario: Rich results test
- **WHEN** the home page is checked with a structured-data validator
- **THEN** a valid `Person` entity is detected with no errors

### Requirement: Sitemap and robots
The build SHALL generate a sitemap listing every indexable page in both locales with hreflang alternates, and `robots.txt` SHALL allow crawling and reference the sitemap.

#### Scenario: Draft excluded
- **WHEN** a project is a draft
- **THEN** its URL does not appear in the sitemap

### Requirement: Utility pages not indexed
The 404 page (and any other utility page, such as the contact result pages added later by `add-contact-form`) SHALL carry `noindex` and SHALL NOT appear in the sitemap.

#### Scenario: 404 page
- **WHEN** the 404 page is inspected
- **THEN** it contains `<meta name="robots" content="noindex">`

### Requirement: Preview deployments not indexed
Preview deployments SHALL NOT be indexable, so that only production URLs appear in search results.

#### Scenario: Preview host
- **WHEN** a crawler requests a page from a preview deployment URL
- **THEN** the response carries `X-Robots-Tag: noindex`
