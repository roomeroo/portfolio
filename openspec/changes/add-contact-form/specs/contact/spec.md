# Spec Delta

## ADDED Requirements

### Requirement: Contact form fields
The contact section SHALL include a form with labelled fields for name (required, max 100 chars), email (required, valid format) and message (required, 10–5000 chars), a Turnstile challenge, and a submit button. Client-side validation SHALL mirror these limits and show inline, localised error messages linked to each field. The direct contact links SHALL remain visible next to or below the form.

#### Scenario: Invalid email
- **WHEN** a visitor submits "foo@" as email
- **THEN** an inline error "Introduce un email válido" / "Enter a valid email" appears under the field and focus moves to it

#### Scenario: Form unavailable
- **WHEN** the contact endpoint is down or the form is not configured
- **THEN** the visitor can still use the mailto and social links shown in the section

### Requirement: Form only when configured
The form SHALL be rendered only when the deployment has a public Turnstile site key at build time. Otherwise the section SHALL show only the direct links, with no empty or broken form.

#### Scenario: Missing site key
- **WHEN** the site is built without the Turnstile site key
- **THEN** the contact section shows the direct links and no form

### Requirement: Inline submission with JavaScript
With JavaScript enabled, submitting SHALL send the form without a page reload. The submit button SHALL be disabled and show a sending state, and the result (success or error) SHALL be announced in an `aria-live` region.

#### Scenario: Successful send
- **WHEN** a visitor submits a valid form
- **THEN** the button shows "enviando…" / "sending…", then a success message replaces the form and the message is announced to screen readers

#### Scenario: Server error
- **WHEN** the endpoint returns an error
- **THEN** the form stays filled in, an error message suggests using the email link, and the button is re-enabled

### Requirement: Works without JavaScript
Without JavaScript the form SHALL submit as a normal POST, and the visitor SHALL land on a localised, on-brand result page (success or error) that offers a link back to the home page. Result pages SHALL be excluded from search indexing.

#### Scenario: No-JS submit
- **WHEN** JavaScript is disabled and a valid form is submitted in Spanish
- **THEN** the browser lands on `/contacto/enviado` showing the success message and a link back home

### Requirement: Privacy note
A short localised note under the form SHALL state that the data is used only to reply and is not stored.

#### Scenario: Note visible
- **WHEN** the form renders
- **THEN** the privacy note is visible below the submit button
