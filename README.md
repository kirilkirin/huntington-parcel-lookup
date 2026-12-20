<img src="logo.svg" width="72" alt="LI Tax Lens logo">

# LI Tax Lens

LI Tax Lens (Long Island Tax Lens) was called Huntington Parcel Lookup until December 2026.

A property tax dashboard for every parcel in the Town of Huntington, New York.

Open it here: https://kirilkirin.github.io/huntington-parcel-lookup/

Watch a one-minute tour: https://kirilkirin.github.io/huntington-parcel-lookup/promo.mp4

Type an address to see:

- the tax for 2026-2027 and its change from the year before
- why it changed, line by line
- how it compares with similar properties in the school district or hamlet
- whether the assessed value looks high
- six tax years of history

## About the data

- Tax year 2026-2027 is calculated from the Town of Huntington Final Assessment Roll 2026 and the Town's published tax rates. Checked against 89 real Town bills: 82 matched to the cent and 86 were within $1.
- Tax years 2021-2022 to 2025-2026 are calculated from the New York State assessment roll and are marked "calculated".
- Unpaid water or sewer charges added to a bill, and assessment corrections made after the final roll, are not included.
- Owner names and mailing addresses are not included.

This is not an official source. The official bill is on the [Town of Huntington tax record search](https://geo.huntingtonny.gov/helix/taxreceiver/search.html).

The page is a snapshot. It does not update itself.

## How it works

`index.html` is one self-contained file. The data, the SQLite engine and the font are inside it, so it also works when saved and opened from a computer. It sends nothing anywhere.
