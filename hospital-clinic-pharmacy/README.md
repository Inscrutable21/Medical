# Hospital & Clinic-Attached Pharmacy — UP FSDA Compliance Guide

## 1. Regulatory Overview & Applicability
* **Governing Directive:** UP FSDA Circular No. **`FSDA/OC/2026-27/3208`** (Order No. 838), effective **November 1, 2026**, enforced alongside the *Drugs and Cosmetics Act, 1940*, *Drugs and Cosmetics Rules, 1945*, and *DPCO 2013*.
* **Who Falls Under This Category (Highest Scrutiny Tier):**
  * Pharmacies and medical stores operating **inside private hospitals, medical colleges, nursing homes, maternity centers, and surgical clinics**.
  * In-patient (IPD) and out-patient (OPD) pharmacies attached to or affiliated with a clinical establishment.
  * Clinic-owned dispensaries holding retail Drug Licences (Form 20 / Form 21) that bill patients for medicines, consumables, surgicals, or injectables.
* **Regulatory Context:** This category is the primary focus of UP FSDA enforcement drives following state inspections that revealed extreme markups (10x to 67x between hospital procurement rates and MRPs on critical-care drugs). Non-compliance has directly resulted in **drug licence suspensions** across multiple UP districts.

---

## 2. Website & Counter Transparency Requirements
Hospital and clinic-attached pharmacies must maintain a **publicly accessible website/portal** (no login wall) containing all standard retail credentials **plus** full itemized pricing disclosures.

### Mandatory Website Sections
1. **Hospital & Pharmacy Licensing Details:**
   * Registered name of the pharmacy and parent hospital/clinic name.
   * Valid **Drug Licence Number(s)** (Form 20 / Form 21, and Form 20B/21B or Blood Storage/Schedule X authorizations if applicable).
   * Full name of the **Licence Holder / Hospital Entity** and complete licensed premises address.
2. **Registered Pharmacist(s) Credentials:**
   * Full name, **UP State Pharmacy Council Registration Number**, and **recent photograph** of all appointed registered pharmacists (especially covering 24x7 shift operations in IPD hospital pharmacies).
3. **Weekly Updated Stock & PTR/PTC Pricing Ledger:**
   * Searchable/filterable public table showing active stock alongside procurement and selling prices, displaying a clear **"Last Updated"** date/timestamp.
4. **Counter QR Code & URL Display:**
   * Prominent standees/boards showing the **website URL** and a **scannable QR code** at **every** OPD pharmacy counter, IPD billing desk, and emergency dispensing window.

---

## 3. Mandatory Pricing Disclosure Rules (PTR vs. PTC)
Unlike standalone street chemists, hospital and clinic-attached pharmacies must publicly disclose **both purchase and selling prices** on their website for every stocked medicine:

| Mandatory Field | Definition & Compliance Rule |
| :--- | :--- |
| **Manufacturer Name** | Legal pharmaceutical manufacturer / company name |
| **Brand Name** | Commercial trade name, dosage form, and strength (e.g., *Polymyxin B 500000 IU Injection*) |
| **Generic / Salt Name** | Complete active pharmaceutical ingredient (API) / generic composition |
| **PTR (Price to Retailer)** | **Actual procurement / purchase price** paid by the hospital pharmacy (verifiable against supplier purchase invoices) |
| **PTC (Price to Consumer)** | **Actual selling price charged to the patient** (must never exceed printed MRP or NPPA ceiling price) |
| **MRP (Reference)** | Printed Maximum Retail Price on packaging for transparent comparison |

> **Audit Warning:** During surprise inspections, UP FSDA Drug Inspectors cross-verify the **PTR** and **PTC** figures shown on your website directly against your **supplier purchase bills** and **IPD/OPD patient billing invoices**. Any mismatch or concealed procurement discount/bonus scheme manipulation can trigger a show-cause notice or licence suspension.

---

## 4. Stock Management & Audit Trail Requirements
* **Weekly Public Refresh:** The online medicine stock and PTR/PTC table must be updated **at least once every week** (daily or real-time ERP sync is strongly recommended for multi-specialty hospitals).
* **Recommended Data Schema for Hospital Pharmacy Portal:**
  `medicine_code`, `brand_name`, `generic_name`, `manufacturer`, `pack_size`, `ptr_purchase_price`, `ptc_patient_price`, `mrp`, `stock_availability`, `last_updated_at`
* **Batch, Expiry & Cold-Chain Controls:**
  * All IPD/OPD dispensing bills must strictly print **Batch Number**, **Expiry Date**, **HSN/GST**, prescribing doctor's name, and patient UHID/name (*Rule 65*).
  * Cold-chain biologics, vaccines, and critical-care injectables (2°C to 8°C) must maintain calibrated temperature logs alongside stock records.
  * Narcotic / Psychotropic and **Schedule H1** registers must be preserved for at least **3 years**.

---

## 5. Inspection Readiness Checklist
- [ ] Public website is live without login and accessible via counter QR codes at all OPD/IPD billing points.
- [ ] All shift Registered Pharmacists' names, UP Pharmacy Council registration numbers, and photos are displayed online.
- [ ] Every listed medicine shows **Manufacturer**, **Brand Name**, **Generic Name**, **PTR (Purchase Price)**, **PTC (Selling Price)**, and **Stock Status**.
- [ ] Online PTR values accurately match physical/digital vendor purchase invoices.
- [ ] Stock and pricing data on the portal was refreshed within the last 7 days (timestamp visible).
- [ ] No scheduled or non-scheduled formulation exceeds NPPA/DPCO 2013 ceiling prices or printed MRP.
