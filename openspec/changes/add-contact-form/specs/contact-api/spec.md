# Spec Delta

## Purpose

Defines the free serverless endpoint that receives contact-form submissions, rejects spam and invalid input, and delivers valid messages to the owner's inbox without storing them.

## ADDED Requirements

### Requirement: Contact endpoint
The site SHALL expose `POST /api/contact` that accepts form-encoded or JSON bodies with `name`, `email`, `message`, `locale` and the Turnstile token. Other methods SHALL receive 405.

#### Scenario: Wrong method
- **WHEN** a client sends `GET /api/contact`
- **THEN** the response is 405

### Requirement: Server-side validation
The endpoint SHALL re-validate all fields with the same limits as the form, and SHALL reject invalid input with 400 and a machine-readable list of invalid fields, without sending email.

#### Scenario: Message too short
- **WHEN** the message has 3 characters
- **THEN** the response is 400 with `message` listed as invalid and no email is sent

### Requirement: Bot protection
The endpoint SHALL verify the Turnstile token with Cloudflare before doing anything else, and SHALL silently accept (respond as success, send nothing) any submission whose hidden honeypot field is filled.

#### Scenario: Missing or invalid token
- **WHEN** the token is missing or Turnstile rejects it
- **THEN** the response is 403 and no email is sent

#### Scenario: Honeypot filled
- **WHEN** the honeypot field has a value
- **THEN** the response looks like success and no email is sent

### Requirement: Message delivery
For valid, verified submissions the endpoint SHALL send one email to the owner's configured address. The subject SHALL contain the sender's name, the sender's email SHALL be set as reply-to, and the body SHALL contain the message and locale.

#### Scenario: Owner replies
- **WHEN** the owner clicks "reply" on the received email
- **THEN** the reply is addressed to the visitor's email

#### Scenario: Provider failure
- **WHEN** the email provider returns an error
- **THEN** the endpoint responds 502 and the form shows the error state

### Requirement: Response modes
When the request accepts JSON, the endpoint SHALL answer with JSON (`{ ok: true }` or `{ ok: false, error, fields? }`). Otherwise it SHALL redirect with 303 to the result page of the submitting locale (`/contacto/enviado` or `/contacto/error`; `/en/contact/sent` or `/en/contact/error`).

#### Scenario: No-JS redirect
- **WHEN** a form-encoded English request without a JSON Accept header succeeds
- **THEN** the response is 303 to `/en/contact/sent`

### Requirement: No storage and no secrets exposed
The endpoint SHALL NOT persist submissions or log message contents. Secrets (Turnstile secret, email API key, destination address) SHALL live only in server-side environment variables and SHALL never appear in client bundles.

#### Scenario: Bundle audit
- **WHEN** `dist/` is searched for the secret values
- **THEN** none are found

### Requirement: Free-tier operation
The endpoint and its dependencies SHALL run within the free tiers of Cloudflare Pages Functions, Turnstile and the email provider.

#### Scenario: Cost
- **WHEN** the site receives normal portfolio traffic
- **THEN** no paid plan is required
