# PowerSage AI — Product Description

**Confidential — For Investor Review**

---

## Executive Summary

PowerSage AI (operating as **EnergyAgent**) is an AI-powered energy optimization platform built for the Ukrainian residential electricity market. The platform ingests household electricity bills, appliance inventories, and rooftop data to deliver personalized, actionable savings plans — combining tariff optimization, appliance upgrade ROI analysis, solar potential estimation, and integrated financing from local partners.

The platform targets a clear, quantifiable pain point: Ukrainian households routinely overpay on electricity due to suboptimal tariff selection, aging appliances, and lack of awareness of available incentives. PowerSage AI addresses this by automating the analysis and delivering savings of up to **30% on monthly electricity costs** with zero upfront effort from the user.

---

## Market Context

### Problem

- **Tariff Complexity:** Ukraine's electricity market offers multi-zone time-of-use tariffs (standard at 6.0 UAH/kWh vs. multi-zone with off-peak rates of 3.6 UAH/kWh), but most households remain on suboptimal plans due to information asymmetry.
- **Aging Appliance Stock:** Post-Soviet housing stock contains a high proportion of energy-inefficient appliances (rated C or below), driving excess consumption.
- **Untapped Solar Potential:** Despite favorable irradiance (138 kWh/m²/year on typical rooftops), residential solar adoption remains nascent.
- **Fragmented Financing Landscape:** Government subsidies (e.g., RISE Green Fund at 0% APR) and bank programs (PrivatBank, Monobank) exist but are difficult for consumers to discover and compare.

### Addressable Market

- **Primary:** Yasno and DTEK residential customers across Ukraine
- **Secondary:** Solar installation candidates, appliance upgrade buyers, and green financing leads

---

## Product Overview

### Core Value Proposition

Upload an electricity bill. Receive a personalized savings roadmap — in minutes, not hours.

### How It Works

```
Bill Upload → OCR & Extraction → Savings Analysis → Personalized Dashboard
```

1. **Upload:** User uploads a Yasno electricity bill (drag-and-drop or file select).
2. **Extract:** The platform extracts bill amount (UAH), consumption (kWh), billing period, and current tariff plan.
3. **Analyze:** A multi-factor savings engine evaluates tariff optimization, peak-shifting potential, appliance upgrade ROI, and solar feasibility.
4. **Deliver:** A comprehensive dashboard surfaces prioritized recommendations with projected savings, difficulty ratings, and one-click financing pathways.

No account creation required for initial analysis — session-based access reduces friction to near zero.

---

## Feature Set

### 1. Bill Analysis & Tariff Optimization

| Capability | Detail |
|---|---|
| **Bill Parsing** | OCR-based extraction of amount, consumption, period, and tariff plan from Yasno bills |
| **Tariff Comparison** | Standard (6.0 UAH/kWh) vs. multi-zone (7.2 peak / 3.6 off-peak) modeling |
| **Peak-Shift Modeling** | Estimates savings from shifting 10% of daytime load to off-peak hours (23:00–07:00) |
| **Savings Projection** | Monthly and annual savings in UAH with percentage improvement |

### 2. Appliance Efficiency Assessment

| Capability | Detail |
|---|---|
| **Efficiency Scoring** | Combines EU energy label rating (A+++ to E) with appliance age to compute a composite efficiency score |
| **Upgrade ROI** | Calculates payback period for replacing inefficient appliances with A+++ models |
| **Category Coverage** | Refrigerators, washing machines, dishwashers, air conditioning units |
| **Savings Range** | 30–45% consumption reduction depending on appliance type and current rating |

### 3. Solar Potential Calculator

| Capability | Detail |
|---|---|
| **Rooftop Estimation** | Models a typical 45 m² Ukrainian rooftop at 85% suitability |
| **Generation Forecast** | Annual kWh production based on local irradiance (138 kWh/m²/year) |
| **Financial Modeling** | Payback period at $1,200/kW installed cost, annual savings in UAH |
| **Environmental Impact** | CO₂ offset calculated at 0.5 kg/kWh |

### 4. Financing Marketplace

| Partner | Terms |
|---|---|
| **RISE Green Fund** | 0% interest, up to 50,000 UAH, 3–5 day approval (government-backed) |
| **PrivatBank** | 8% APR, up to 200,000 UAH, same-day approval |
| **Monobank** | 12% APR, up to 100,000 UAH, 60-second approval |

The financing module surfaces eligible programs alongside relevant recommendations (e.g., a solar installation recommendation links directly to RISE Fund terms).

### 5. Unified Dashboard

- **Key Metrics:** Current bill, projected savings, annual impact, solar generation potential
- **Tabbed Navigation:** Recommendations, Appliance Analysis, Solar Analysis, Financing
- **Priority Ranking:** Recommendations sorted by savings magnitude and implementation difficulty (Easy / Medium / Hard)
- **Export & Share:** Dashboard data exportable for household records

---

## Technical Architecture

### Stack

| Layer | Technology | Rationale |
|---|---|---|
| **Frontend** | React 19, Tailwind CSS, Radix UI | Modern component library with accessible, production-grade UI primitives |
| **Backend** | FastAPI (Python 3), Uvicorn | High-performance async API framework with automatic OpenAPI documentation |
| **Database** | MongoDB (Motor async driver) | Schema-flexible document store suited to heterogeneous bill and appliance data |
| **Validation** | Pydantic (backend), Zod (frontend) | End-to-end runtime type safety |
| **Auth** | PyJWT, Passlib, python-jose | JWT-based authentication with bcrypt password hashing |
| **Cloud** | AWS S3 (boto3), configurable deployment | Object storage for uploaded documents; cloud-agnostic design |

### API Surface

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/upload` | POST | Ingest bill images and appliance labels |
| `/api/analyze` | POST | Trigger savings analysis for a session |
| `/api/analysis/{sessionId}` | GET | Retrieve analysis results |
| `/api/calculate-savings` | POST | Custom savings calculation with user preferences |
| `/api/health` | GET | Service health and version check |

All endpoints are versioned under `/api/v1` and documented via auto-generated OpenAPI schema.

### Data Model

Three primary collections:

- **bill_analyses** — Stores extracted bill data, savings projections, recommendation sets, and solar potential per session.
- **appliances** — Tracks appliance inventory with efficiency scores, age, consumption, and upgrade suggestions.
- **file_uploads** — Manages uploaded document metadata and processing state.

### Code Quality

| Tool | Purpose |
|---|---|
| Black | Code formatting (PEP 8 compliance) |
| Flake8 | Linting |
| mypy | Static type checking |
| isort | Import ordering |
| Pytest | Unit and integration testing |

---

## Revenue Model Opportunities

1. **Lead Generation (Financing):** Referral fees from financing partners (RISE Fund, PrivatBank, Monobank) for qualified leads that convert to funded loans.
2. **Appliance Affiliate Revenue:** Commission on appliance upgrades purchased through recommended upgrade paths.
3. **Solar Installer Partnerships:** Per-lead or per-installation fees from solar installation partners (e.g., SolarEdge).
4. **Utility Partnerships:** White-label deployment or data-sharing agreements with Yasno/DTEK for customer retention and demand-side management.
5. **Premium Tier (Future):** Advanced analytics, multi-property management, real-time consumption monitoring.

---

## Competitive Differentiation

| Dimension | PowerSage AI | Generic Energy Audits | Manual Comparison |
|---|---|---|---|
| **Time to Insight** | Minutes | Days–weeks | Hours |
| **Cost to Consumer** | Free (session-based) | Paid consultant | Free but labor-intensive |
| **Ukraine-Specific** | Native (UAH, Yasno tariffs, local financing) | Typically EU/US-focused | Manual research required |
| **Financing Integration** | Embedded in recommendation flow | Separate process | User must find independently |
| **Appliance + Solar + Tariff** | Unified analysis | Usually single-factor | Siloed |

---

## Product Roadmap

### Current (v1.0 — Delivered)

- Full-stack web application (React + FastAPI + MongoDB)
- Bill upload and OCR extraction pipeline
- Multi-factor savings engine (tariff, peak-shift, appliance, solar)
- Financing partner marketplace
- Responsive dashboard with export capability
- Session-based access (no registration required)

### Near-Term

- **Live OCR Integration:** Replace simulated extraction with production OCR (Tesseract / cloud vision API) for real Yasno bill parsing
- **Real-Time Tariff Data:** API integration with Yasno for live tariff rates and consumption history
- **Appliance Image Recognition:** Computer vision model to identify appliance models and energy labels from photos
- **In-App Financing Pre-Approval:** Direct loan application flow within the platform

### Medium-Term

- **Smart Meter Integration:** Real-time consumption data ingestion for dynamic recommendations
- **Multi-Property Support:** Portfolio-level analysis for landlords and property managers
- **Community Benchmarking:** Anonymous comparison against neighborhood and city averages
- **Mobile Application:** Native iOS/Android clients

---

## Key Metrics (Projected)

| Metric | Target |
|---|---|
| Average savings per household | 30% reduction in monthly electricity cost |
| Time to first recommendation | < 2 minutes from upload |
| Financing lead conversion | 15–25% of users exploring financing options |
| Appliance upgrade consideration | 40% of users with C-rated or lower appliances |

---

## Team & Development

- **Codebase:** Full-stack monorepo (frontend + backend) with automated testing infrastructure
- **Deployment:** Cloud-hosted with preview environments for staging and QA
- **Development Velocity:** CI-ready with linting, type checking, and test harness in place

---

## Risk Factors

| Risk | Mitigation |
|---|---|
| **Regulatory change** in Ukrainian electricity tariffs | Tariff engine is configuration-driven; rates update without code changes |
| **OCR accuracy** on varied bill formats | Modular extraction pipeline supports fallback to manual entry |
| **Financing partner availability** | Multi-partner model reduces single-partner dependency |
| **Market expansion beyond Ukraine** | Architecture is locale-agnostic (currency, tariff, and partner data are configuration-level) |

---

## Summary

PowerSage AI delivers a vertically integrated energy savings platform purpose-built for the Ukrainian residential market. By combining bill analysis, appliance assessment, solar modeling, and financing discovery into a single frictionless experience, the platform converts a complex, manual optimization problem into an automated, actionable savings plan. The technical foundation — async Python backend, modern React frontend, and flexible MongoDB data layer — supports rapid iteration and geographic expansion with minimal architectural change.

---

*Document generated from codebase analysis. For technical due diligence, API documentation is available via the auto-generated OpenAPI schema at `/docs`.*
