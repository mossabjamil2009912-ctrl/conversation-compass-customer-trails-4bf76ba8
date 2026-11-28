# Hithium / HeroEE audit — 2026-11-28

## Verified changes

- **HeroEE 16 LV**: replaced the bot PDF with the official HeroEE 16 sheet, also replaced the matching platform record `d1528d70-22b1-48a9-a908-c6bf3636be6f` through the password-checked replacement function. Rebuilt its chunks and profile. Correct dimensions: 540.6 × 240 × 781.2 mm. Nominal energy 16.0768 kWh; usable at manufacturer 90% DoD = 14.46912 kWh. Added the confirmed voltage, current, temperature, parallel expansion and communication values.
- **NeoPower 4 G2**: corrected item specs to its existing model-specific Arabic PDF: 4.0192 kWh, 90% DoD, 3.61728 kWh usable, recommended 60 A / maximum 150 A, operating voltage 10.8–14.6 V, 29.25 kg. Kept IP65 from the G2 sheet, rather than copying IP67 from the different NeoPower 4 web page.
- **LEGEND 112S module**: corrected model to 112S51314, nominal energy 16.076 kWh as printed in the module table, voltage 43.2–58.4 V, 4–15 modules, system 64.3–241.1 kWh, nominal / maximum current 157 / 200 A and temperatures. Removed unsupported short-circuit pulse and usable-energy claims not present in the matched sheet.
- **112SPDU controller**: corrected operating maximum 200 A and charge/discharge temperatures 0–45 / -10–45°C; added dimensions. The separate EBC part remains unchanged: no matched new EBC sheet was found.
- **LEGEND 112C**: corrected nominal capacity 112.5 kWh, voltage 358.4 V, 302.4–408.8 V operating range, 11,000 cycles (specified test conditions), DC efficiency ≥93%, humidity, altitude derating, cooling, aerosol suppression and communications. Updated `cabKwh` from 112 to 112.5 in defaults, saved settings, live bot and redacted snapshot. Kept the user-configured ±5 kWh cabinet tolerance.

## Sources and matching limits

- Official HeroEE 16 PDF: https://en.hithium.com/bocupload/2025/08/04/17542891232368iho0.pdf
- Official current product listing: https://en.hithium.com/products/residential.html
- Official NeoPower 4 page: https://www.hero-ee.com/en-NG/product_intro/NeoPower4 — not the same G2 protection revision; do not replace the G2 PDF with this model's specs.
- Existing matched manufacturer sheets: `public/datasheets/hithium-heroee-neopower-4-g2.pdf`, `hithium-heroee-legend-112s.pdf`, `hithium-heroee-legend-112c.pdf`; their spec tables were checked visually. No newer exact matching official download was confirmed for those three, so their PDFs were retained.
- Current ARKVOLT, M-series and MaxPower 8 kWh AIO products are different models; not substituted for installed catalog items.

## Calculation scope

The shared `batKwh = 16` is also used for Fidus and HV sizing. It was **not** globally changed to the LV sheet's 16.0768, which would affect other brands and would not exactly match the HV module's printed 16.076. Manufacturer DoD in product specs is not the same as the user's conservative design DoD; saved/default design DoD 0.85 was retained. Minimum 4 and maximum 15 modules per controller already agree with the 112S sheet. EBC threshold remains unchanged without a matched source.

## Verification and delivery

- 214 tests passed across 40 files; new regression tests cover cabinet capacity, tolerance boundaries, override handling and controller limits.
- Signed-in cabinet editor read back 112.5 kWh / 11,000 cycles / ≥93% DC efficiency. Official HeroEE 16 PDF link returned a real PDF through the app.
- Live n8n remains active with all 66 nodes; corrected cabinet default read back after the latest workspace reconnection.
- Data snapshot exported; versioned platform PDF and cover backed up under `data/storage/catalogs/`. Public bot PDF is `/datasheets/hithium-heroee-16-20261128.pdf`.
- Publishing is still required for the new public bot PDF and app defaults to reach the published site. Sending an actual WhatsApp message was not tested.