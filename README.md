# WeatherLens

**See it. Click it. Understand it. Know why it matters.**

WeatherLens is an educational weather-map prototype designed to let learners explore the atmosphere using current weather data and plain-language explanations.

## What the site does

- Switch among **SFC, 850, 700, 500, and 300 mb**.
- Click weather features and contours to learn:
  - what the feature is,
  - why meteorologists care about it,
  - what it could mean at the ground.
- Uses the **NWS API** for local current conditions, hourly forecasts, and alerts.
- Uses the **WPC coded surface analysis** for highs, lows, and frontal boundaries.
- Uses **NCEP GFS/NOMADS** for pressure-level data.
- Includes a **forecast-hour slider and animation** for upper-air GFS fields.
- Lets the user click any U.S. location on the map or use browser geolocation.
- Includes a complete fixed educational synoptic case, so SFC/850/700/500/300-mb map features always appear even if no live NOAA files have been generated.

## Folder structure

```text
weatherlens/
├─ index.html
├─ styles.css
├─ app.js
├─ data/
│  ├─ gfs/
│  │  └─ manifest.json
│  └─ wpc/
│     └─ surface.json
├─ scripts/
│  ├─ update_gfs.py
│  ├─ update_wpc.py
│  └─ requirements.txt
└─ .github/
   └─ workflows/
      └─ update-weather.yml
```

## Easiest hosting method: GitHub Pages

1. Create a free GitHub account if you do not already have one.
2. Create a new **public** repository. A good name is `weatherlens`.
3. Upload **the contents of this folder** to the repository. `index.html` must be at the repository root.
4. Open **Settings → Pages**.
5. Under **Build and deployment**, choose:
   - Source: **Deploy from a branch**
   - Branch: **main**
   - Folder: **/(root)**
6. Save. GitHub will provide a URL similar to:
   `https://YOUR-USERNAME.github.io/weatherlens/`
7. Open the repository's **Actions** tab.
8. Select **Refresh NOAA weather data** and choose **Run workflow** once. After that, it is scheduled every 3 hours.
9. If the workflow cannot push updated data, open:
   **Settings → Actions → General → Workflow permissions**
   and allow **Read and write permissions**.

### Important
Do not upload only the ZIP file to GitHub. Extract it first and upload the files/folders inside it.

## Testing locally

Because browser security can block `fetch()` from a `file://` URL, serve the folder with a tiny local web server:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## How live data are produced

### Surface
`scripts/update_wpc.py` downloads WPC's current coded surface bulletin and converts highs, lows, cold fronts, warm fronts, stationary fronts, occluded fronts, and troughs into GeoJSON.

### Upper air
`scripts/update_gfs.py` finds a recent available GFS cycle, downloads only a CONUS subset and selected variables from NOMADS, and generates simplified GeoJSON used by the website.

Fields include:

- **850 mb:** heights, temperature, winds, diagnosed warm/cold advection
- **700 mb:** heights, RH, winds, strongest ascent
- **500 mb:** heights, absolute vorticity, winds, vorticity maximum
- **300 mb:** heights, isotachs, winds, jet maximum, diagnosed divergence maximum
- **SFC from GFS:** sea-level-pressure contours and pressure extrema

The GFS script is deliberately a prototype diagnostic pipeline. Automatic trough/ridge identification is not attempted because doing that robustly requires more meteorological logic than a simple contour rule.

## Data-source note

WeatherLens is an educational tool, not an operational decision-support product. Official NWS/WPC/NCEP products remain the authoritative source.

## Suggested class demo

1. Start on **SFC** and click a current WPC front.
2. Click a location ahead of or behind the boundary to show the local NWS forecast.
3. Move to **850 mb** and discuss temperature/advection.
4. Move to **500 mb** and click a height or vorticity feature.
5. Move to **300 mb** and click the jet maximum.
6. Use the forecast-hour slider to show how the upper-air pattern changes.
7. End with the “Big Picture” panel to show that the layers represent one connected atmosphere.


## Built-in educational case

The site now contains a fixed, representative mature midlatitude cyclone over the central United States. This is intentional for the class prototype.

The case includes:
- Surface high/low pressure centers, cold/warm/occluded fronts, trough, isobars, and winds
- 850-mb heights, isotherms, warm/cold advection, and winds
- 700-mb heights, RH contours, ascent, and winds
- 500-mb heights, trough axis, absolute vorticity, a vorticity maximum, and winds
- 300-mb heights, isotachs, jet-streak maximum, upper-level divergence, and winds

These are clearly labeled as an **Educational case study** and are not presented as current weather.
