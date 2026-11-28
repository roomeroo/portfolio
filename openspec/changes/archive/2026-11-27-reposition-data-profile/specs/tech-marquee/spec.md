# Spec Delta

## ADDED Requirements

### Requirement: Pool reflects the owner's real profile
The marquee item pool SHALL contain only technologies the owner actually uses or is studying, with data/analytics tools well represented (at least five data-related items), alongside the existing location, humour and icon items.

#### Scenario: Data tools present
- **WHEN** the marquee renders
- **THEN** the pool includes data items such as python, sql, pandas, numpy, jupyter, machine learning or big data, and their share is comparable to web/back-end items

#### Scenario: Unused technologies removed
- **WHEN** the owner has not confirmed using a technology (e.g. kotlin, react, power bi)
- **THEN** that technology is not in the pool
