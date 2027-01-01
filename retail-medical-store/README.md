# Retail Medical Store & Standalone Pharmacy — UP FSDA Compliance Guide

## 1. Regulatory Overview & Applicability
* **Governing Directive:** UP FSDA Circular No. **`FSDA/OC/2026-27/3208`** (Order No. 838), effective **November 1, 2026**, read with the *Drugs and Cosmetics Act, 1940*, *Drugs and Cosmetics Rules, 1945 (Rule 65)*, and *DPCO 2013*.
* **Who Falls Under This Category:**
  * Standalone retail chemist shops and medical stores operating in Uttar Pradesh.
  * Retail pharmacies holding **Form 20**, **Form 21**, **Form 20C** (Homoeopathic), or restricted retail licences.
  * *Note:* No statewide blanket exemption exists for small, standalone, or rural retail medical stores.

---

## 2. Website & Digital Portal Requirements
Retail medical stores are required to maintain an **informational public transparency website** (online ordering, shopping cart, or payment gateway functionality is **not** required).

### Mandatory Public Website Fields
1. **Access Policy:** Publicly accessible on desktop and mobile browsers **without** any login or OTP barrier.
2. **Store Identity & Licensing:**
   * Exact registered name of the medical store (must strictly match the Drug Licence and physical shop signboard).
   * Valid **Drug Licence Number(s)** (e.g., Form 20 & Form 21 numbers and validity dates).
   * Full legal name of the **Licence Holder / Proprietor / Firm**.
   * Complete physical address of the licensed premises (with district and PIN code) and contact details.
3. **Registered Pharmacist Profile:**
   * Full name of the appointed Registered Pharmacist on duty.
   * **UP State Pharmacy Council Registration Number** (and renewal validity, if applicable).
   * Clear, recent **passport-size photograph** of the registered pharmacist.
4. **Weekly Medicine Inventory Section:**
   * Searchable or readable medicine stock list with a visible **"Last Updated On"** date/timestamp.

---

## 3. Physical Counter & Premise Display Rules
* **Counter QR Code & Website URL:**
  * A printed standee, plaque, or sticker displaying both the **exact website URL** and a **scannable QR code** (linking directly to the store's public compliance page) must be placed prominently at the **cash/billing counter**.
* **Original Licences & Pharmacist Presence:**
  * Original Drug Licences and the Registered Pharmacist's registration certificate must remain framed and displayed visibly inside the shop premises as per *Drugs and Cosmetics Rules*.

---

## 4. Stock Management & Weekly Update Specification
* **Update Frequency:** Inventory published on the website must be updated **at least once every 7 days (weekly)**.
* **Recommended CSV / Excel Stock Upload Columns for Retail Portals:**

| Column Name | Requirement Level | Description |
| :--- | :--- | :--- |
| `brand_name` | **Mandatory** | Commercial brand name of the medicine & strength (e.g., *Paracetamol 650mg Tab*) |
| `generic_name` | **Recommended** | Active ingredient / salt composition |
| `manufacturer` | **Mandatory** | Name of the pharmaceutical manufacturer / marketer |
| `pack_size` | **Recommended** | Unit packaging (e.g., *Strip of 15 Tablets*, *100ml Bottle*) |
| `stock_status` / `qty` | **Mandatory** | Current availability (e.g., *In Stock* / *Out of Stock* or available pack count) |
| `mrp` | **Recommended** | Maximum Retail Price (inclusive of GST) for consumer clarity |

* **Back-Office Stock & Billing Records (Rule 65):**
  * Even though public web stock refreshes weekly, internal billing/ERP software must track real-time stock by **Batch Number** and **Expiry Date**.
  * Expired or near-expiry unsaleable stock must be physically segregated in a clearly labeled *"Not for Sale / Expired Drugs"* box.

---

## 5. Pricing & Customer Billing Rules
* **MRP & NPPA Ceiling Compliance:** No medicine may be sold above the printed **MRP** or the ceiling price notified by the **National Pharmaceutical Pricing Authority (NPPA)** under *DPCO 2013*.
* **Mandatory Cash/Credit Memo Fields (Rule 65):** Every customer sale bill must record:
  * Serial bill number and date of sale
  * Store name, address, and Drug Licence Number(s)
  * Patient name and prescribing Doctor's name/address (mandatory for Schedule H, H1, and X drugs)
  * Medicine name, manufacturer, **Batch Number**, **Expiry Date**, quantity, and price charged
  * Signature/identification of the Registered Pharmacist supervising dispensing
* **Schedule H1 Register:** Separate retention of Schedule H1 prescription records for a minimum of **3 years**.

---

## 6. Inspection Readiness Checklist
- [ ] Public website is live, mobile-friendly, and loads without login.
- [ ] Pharmacy name on website matches Drug Licence and physical signboard word-for-word.
- [ ] Drug Licence Number(s), Licence Holder name, and full address are published online.
- [ ] Registered Pharmacist's name, UP Pharmacy Council Reg. No., and clear photo are live on the website.
- [ ] Medicine stock list on the website has been updated within the last 7 days with a visible timestamp.
- [ ] Scannable QR code + URL standee is displayed clearly at the billing counter and tested with a phone camera.
- [ ] Purchase bills and customer sales invoices (with batch & expiry) are archived for Drug Inspector audits.
