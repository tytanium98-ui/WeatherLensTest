const LEVEL_INFO = {
  SFC: {
    title: "Surface Analysis",
    description: "Current WPC fronts/highs/lows with sea-level pressure when GFS data are available.",
    big: "At the surface, pressure systems and fronts organize the weather people experience. Move upward to see the temperature, moisture, steering flow, and jet support associated with the pattern."
  },
  "850": {
    title: "850 mb — Low-Level Pattern",
    description: "Temperature, height, wind, and diagnosed warm/cold advection.",
    big: "850 mb is excellent for identifying air masses and low-level transport. Warm or cold advection here can foreshadow temperature changes and contribute to rising or sinking motion."
  },
  "700": {
    title: "700 mb — Moisture & Vertical Motion",
    description: "Relative humidity, height, wind, and strongest diagnosed ascent.",
    big: "At 700 mb, moisture tells you whether rising air has something to work with. High RH plus ascent is much more supportive of clouds and precipitation than either signal alone."
  },
  "500": {
    title: "500 mb — Steering Flow",
    description: "Geopotential height, vorticity, wind, and disturbance markers.",
    big: "500 mb reveals the broad trough/ridge pattern and embedded disturbances. The flow here often steers surface systems and helps diagnose where large-scale ascent may develop."
  },
  "300": {
    title: "300 mb — Jet-Level Flow",
    description: "Geopotential height, isotachs, wind vectors, jet maximum, and divergence marker.",
    big: "At 300 mb, the jet stream becomes the focus. Jet streaks and areas of divergence aloft can help organize or intensify rising motion through the column."
  }
};

const GLOSSARY = {
  surface: {
    title:"Surface Weather", summary:"Features near the ground that organize the weather pattern.",
    what:"Surface analyses show fronts, highs, lows, troughs, and pressure contours near sea level.",
    why:"These features reveal pressure gradients, air-mass boundaries, and locations where air is converging or spreading apart.",
    impact:"They help explain wind shifts, temperature changes, clouds, and precipitation that people experience."
  },
  high: {
    title:"High Pressure", summary:"A local maximum in sea-level pressure.",
    what:"A high is an area where pressure is higher than its surroundings. In the Northern Hemisphere, surface flow generally spirals outward and clockwise.",
    why:"Air commonly sinks through high-pressure systems, which often suppresses cloud development.",
    impact:"An approaching high often favors quieter, drier weather, though season and local terrain still matter."
  },
  low: {
    title:"Low Pressure", summary:"A local minimum in sea-level pressure.",
    what:"A low is an area where pressure is lower than its surroundings. In the Northern Hemisphere, surface flow generally spirals inward and counterclockwise.",
    why:"Converging surface air can support rising motion and is commonly associated with fronts and unsettled weather.",
    impact:"Expect changing winds and a greater chance of clouds or precipitation near many approaching lows."
  },
  cold_front: {
    title:"Cold Front", summary:"A boundary where colder air is advancing into warmer air.",
    what:"A cold front separates advancing colder air from warmer air ahead of it.",
    why:"Denser cold air can lift warmer air, helping create clouds, showers, or thunderstorms when moisture and instability are available.",
    impact:"A frontal passage can bring a wind shift and precipitation, followed by cooler and often drier air."
  },
  warm_front: {
    title:"Warm Front", summary:"A boundary where warmer air is advancing over cooler air.",
    what:"Warm air gradually overruns a retreating colder air mass along a relatively gentle frontal slope.",
    why:"The broad lift can produce widespread layered clouds and precipitation ahead of the front.",
    impact:"Clouds may increase well before the boundary arrives, with warmer air following passage."
  },
  stationary_front: {
    title:"Stationary Front", summary:"A boundary between air masses that is moving very little.",
    what:"Neither air mass is advancing strongly enough to displace the other.",
    why:"Persistent convergence and lift along a stalled boundary can focus clouds and precipitation for an extended period.",
    impact:"Weather can remain unsettled near the same area longer than with a faster-moving front."
  },
  occluded_front: {
    title:"Occluded Front", summary:"A boundary formed when a cold front overtakes a warm front.",
    what:"The warm sector is lifted away from the surface as frontal boundaries merge near a mature low.",
    why:"Occlusions are associated with mature cyclones and can support broad areas of cloud and precipitation.",
    impact:"Expect complex wind and temperature changes with potentially widespread precipitation around the system."
  },
  trough_surface: {
    title:"Surface Trough", summary:"An elongated area of relatively low pressure without a full frontal boundary.",
    what:"A trough is an axis of lower pressure that often appears as a kink in the pressure and wind field.",
    why:"Low-level convergence along a trough can provide lift.",
    impact:"Showers or thunderstorms may focus along a trough if moisture and instability are present."
  },
  isobar: {
    title:"Isobar", summary:"A line connecting equal sea-level pressure.",
    what:"Each point on an isobar has approximately the same pressure value.",
    why:"The spacing between isobars shows the pressure gradient. Tighter spacing generally means a stronger pressure-gradient force.",
    impact:"Closely packed isobars often correspond to stronger surface winds."
  },
  height_contour: {
    title:"Geopotential Height Contour", summary:"A line showing the altitude of a constant-pressure surface.",
    what:"At a pressure level such as 500 mb, the contour answers: how high must we go before pressure falls to 500 mb?",
    why:"The contour pattern exposes troughs, ridges, gradients, and the large-scale flow.",
    impact:"Lower heights generally accompany a colder atmospheric column; higher heights generally accompany a warmer one."
  },
  temp_contour: {
    title:"850-mb Isotherm", summary:"A line connecting equal temperatures at 850 mb.",
    what:"These contours show the horizontal temperature pattern in the lower troposphere.",
    why:"They identify air masses and strong thermal gradients and help diagnose warm and cold advection.",
    impact:"A large change in 850-mb temperature moving toward you often signals a meaningful air-mass change at the ground."
  },
  rh_contour: {
    title:"700-mb Relative Humidity", summary:"A contour showing mid-lower-tropospheric moisture.",
    what:"Higher relative humidity means the air is closer to saturation at 700 mb.",
    why:"Moist air paired with lift can support clouds and precipitation.",
    impact:"High RH through this layer increases confidence that clouds or precipitation can become widespread."
  },
  vort_contour: {
    title:"500-mb Absolute Vorticity", summary:"A measure related to atmospheric rotation at 500 mb.",
    what:"Higher values highlight areas where cyclonic rotation is enhanced within the mid-level flow.",
    why:"Vorticity advection patterns can be related to vertical motion in quasi-geostrophic diagnosis.",
    impact:"An approaching disturbance can help increase clouds or precipitation when other ingredients are present."
  },
  vort_max: {
    title:"Vorticity Maximum", summary:"A local maximum in analyzed 500-mb absolute vorticity.",
    what:"This marker identifies the strongest vorticity value found in the displayed GFS domain for this forecast hour.",
    why:"Embedded vorticity maxima can mark shortwaves or disturbances traveling through the mid-level flow.",
    impact:"Weather may become more active downstream if the disturbance overlaps favorable moisture and lower-level forcing."
  },
  trough_500: {
    title:"500-mb Trough Axis", summary:"An elongated southward dip in the mid-level height pattern.",
    what:"The trough axis marks the center of a region where geopotential heights bend southward and cyclonic curvature is strongest.",
    why:"Troughs are commonly associated with colder air aloft, cyclonic flow, and regions where large-scale ascent can develop.",
    impact:"An approaching trough can support increasing clouds, precipitation, and more unsettled weather when moisture and surface forcing are present."
  },
  wind_isotach: {
    title:"300-mb Isotach", summary:"A line connecting equal wind speed.",
    what:"Isotachs outline the distribution of upper-level wind speed and reveal the jet core.",
    why:"Strong wind-speed gradients and local maxima help identify jet streak structure.",
    impact:"Jet dynamics can enhance upper-level divergence and influence storm development below."
  },
  jet_streak: {
    title:"Jet Streak", summary:"A localized wind-speed maximum within the jet stream.",
    what:"This marker identifies the strongest 300-mb wind in the displayed GFS domain at this forecast hour.",
    why:"Jet streaks create important patterns of acceleration, convergence, and divergence aloft.",
    impact:"A favorable location relative to a jet streak can enhance rising motion and support clouds, precipitation, or storm intensification."
  },
  divergence_max: {
    title:"Upper-Level Divergence", summary:"A diagnosed maximum of horizontal divergence at 300 mb.",
    what:"Divergence means air is spreading apart horizontally in the upper atmosphere.",
    why:"Removing mass aloft can support rising motion from below.",
    impact:"When divergence aloft overlaps low-level forcing and moisture, clouds and precipitation become more likely."
  },
  ascent_max: {
    title:"Strongest 700-mb Ascent", summary:"The most negative vertical velocity in the displayed GFS domain.",
    what:"Negative pressure vertical velocity (omega) generally represents rising air.",
    why:"Rising air expands and cools, promoting saturation when sufficient moisture is present.",
    impact:"Strong ascent overlapping high RH is a useful signal for clouds and precipitation."
  },
  warm_adv: {
    title:"Warm Air Advection", summary:"Horizontal transport of warmer air into a region.",
    what:"The wind carries warmer air across the temperature gradient.",
    why:"Warm advection can contribute to rising motion and can strengthen developing weather systems.",
    impact:"It can signal warming and, when moisture is available, increasing clouds or precipitation."
  },
  cold_adv: {
    title:"Cold Air Advection", summary:"Horizontal transport of colder air into a region.",
    what:"The wind carries colder air across the temperature gradient.",
    why:"Cold advection changes the thermal structure and is common behind cold fronts and departing lows.",
    impact:"It often corresponds to falling temperatures and, depending on the setup, drying or gustier post-frontal winds."
  },
  wind_vector: {
    title:"Wind Vector", summary:"Wind direction and speed at the selected pressure level.",
    what:"The arrow shows the direction the air is moving toward; its popup reports speed in knots.",
    why:"Wind carries heat, moisture, and momentum and reveals the flow around troughs, ridges, highs, and lows.",
    impact:"Following the wind from level to level helps connect the entire atmospheric column."
  }
};

const map = L.map("map", { zoomControl: true }).setView([39.2, -98.3], 4);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 9,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

let weatherLayer = L.layerGroup().addTo(map);
let windLayer = L.layerGroup().addTo(map);
let userMarker = null;
let currentLevel = "SFC";
let manifest = null;
let forecastIndex = 0;
let playTimer = null;

const $ = id => document.getElementById(id);

function setLearning(key, props = {}) {
  if (!$("learnToggle").checked) return;
  const g = GLOSSARY[key] || GLOSSARY.surface;
  $("featureTitle").textContent = props.label || g.title;
  $("featureSummary").textContent = g.summary;
  $("whatText").textContent = g.what;
  $("whyText").textContent = g.why;
  $("impactText").textContent = g.impact;
}

function updateLevelUi() {
  document.querySelectorAll(".tab").forEach(btn => btn.classList.toggle("active", btn.dataset.level === currentLevel));
  const info = LEVEL_INFO[currentLevel];
  $("mapTitle").textContent = info.title;
  $("mapDescription").textContent = info.description;
  $("modeBadge").textContent = currentLevel === "SFC" ? "SFC" : `${currentLevel} mb`;
  $("bigPicture").textContent = info.big;
  $("timeControls").classList.toggle("hidden", currentLevel === "SFC" && !manifest?.available);
}

function lineStyle(type) {
  const styles = {
    cold_front: { color:"#1e67c6", weight:5 },
    warm_front: { color:"#d33d45", weight:5 },
    stationary_front: { color:"#7b4ea3", weight:5, dashArray:"10 7" },
    occluded_front: { color:"#7b4ea3", weight:5 },
    trough_surface: { color:"#8c6b30", weight:3, dashArray:"7 7" },
    isobar: { color:"#4d6474", weight:1.4, opacity:.78 },
    height_contour: { color:"#315f7a", weight:1.5, opacity:.78 },
    temp_contour: { color:"#b24b3f", weight:1.5, opacity:.85 },
    rh_contour: { color:"#287560", weight:2, opacity:.78 },
    vort_contour: { color:"#7b4ea3", weight:1.6, opacity:.78 },
    trough_500: { color:"#8c6b30", weight:4, opacity:.9, dashArray:"9 7" },
    wind_isotach: { color:"#225b8a", weight:2.2, opacity:.82 }
  };
  return styles[type] || { color:"#38596c", weight:1.5, opacity:.8 };
}

function addGeoFeature(feature) {
  const p = feature.properties || {};
  const type = p.featureType;
  if (type === "wind_vector") return addWindVector(feature);

  if (feature.geometry?.type === "Point" && (type === "high" || type === "low")) {
    const [lon, lat] = feature.geometry.coordinates;
    const icon = L.divIcon({
      className:"pressure-marker",
      html:`<div class="symbol ${type === "high" ? "h":"l"}">${type === "high" ? "H":"L"}</div><div class="pressure">${Math.round(p.value)} hPa</div>`,
      iconSize:[70,42], iconAnchor:[21,21]
    });
    const m = L.marker([lat,lon], {icon}).addTo(weatherLayer);
    m.on("click", () => setLearning(type, p));
    return;
  }

  if (feature.geometry?.type === "Point") {
    const [lon, lat] = feature.geometry.coordinates;
    const icon = L.divIcon({className:"feature-point", html:'<div class="dot"></div>', iconSize:[14,14], iconAnchor:[7,7]});
    const m = L.marker([lat,lon], {icon}).addTo(weatherLayer);
    const label = p.label || labelForFeature(p);
    if ($("labelsToggle").checked && label) m.bindTooltip(label, {direction:"top", className:"weather-tooltip"});
    m.on("click", () => setLearning(type, {label}));
    return;
  }

  const gj = L.geoJSON(feature, {style: lineStyle(type)}).addTo(weatherLayer);
  const label = labelForFeature(p);
  if ($("labelsToggle").checked && label) gj.bindTooltip(label, {sticky:true, className:"weather-tooltip"});
  gj.on("click", () => setLearning(type, {label}));
}

function addWindVector(feature) {
  if (!$("windToggle").checked) return;
  const p = feature.properties || {};
  const [lon, lat] = feature.geometry.coordinates;
  const deg = Number(p.direction || 0);
  const html = `<div class="arrow" style="transform:rotate(${deg}deg)">↑</div>`;
  const icon = L.divIcon({className:"vector-marker", html, iconSize:[18,18], iconAnchor:[9,9]});
  const marker = L.marker([lat,lon], {icon, interactive:true}).addTo(windLayer);
  if ($("labelsToggle").checked) marker.bindTooltip(`${Math.round(p.speed)} kt`, {direction:"top"});
  marker.on("click", () => setLearning("wind_vector", {label:`${Math.round(p.speed)} kt wind`}));
}

function labelForFeature(p) {
  if (p.label) return p.label;
  const value = Number.isFinite(Number(p.value)) ? Number(p.value) : null;
  const unit = p.unit || "";
  const names = {
    cold_front:"Cold front", warm_front:"Warm front", stationary_front:"Stationary front",
    occluded_front:"Occluded front", trough_surface:"Surface trough", isobar:"Isobar",
    height_contour:"Height", temp_contour:"Temperature", rh_contour:"Relative humidity",
    vort_contour:"Absolute vorticity", trough_500:"500-mb trough", wind_isotach:"Wind speed",
    jet_streak:"Jet streak", divergence_max:"Divergence maximum", vort_max:"Vorticity maximum",
    ascent_max:"Strongest ascent", warm_adv:"Warm advection", cold_adv:"Cold advection"
  };
  const base = names[p.featureType] || p.featureType || "";
  return value === null ? base : `${base}: ${value}${unit ? " " + unit : ""}`;
}

async function loadManifest() {
  try {
    const r = await fetch("./data/gfs/manifest.json", {cache:"no-store"});
    if (!r.ok) throw new Error("manifest unavailable");
    manifest = await r.json();
  } catch {
    manifest = {available:false, files:[]};
  }
  buildTimeControls();
}

function buildTimeControls() {
  const files = manifest?.files || [];
  const ticks = $("timeTicks");
  ticks.innerHTML = "";
  if (!files.length) {
    $("forecastHour").max = 0;
    $("forecastHour").value = 0;
    $("fhLabel").textContent = "F000";
    ticks.innerHTML = "<span>F000</span>";
    return;
  }
  $("forecastHour").max = files.length - 1;
  $("forecastHour").value = Math.min(forecastIndex, files.length - 1);
  for (const f of files) {
    const s = document.createElement("span");
    s.textContent = `F${String(f.hour).padStart(3,"0")}`;
    ticks.appendChild(s);
  }
}

function demoLine(featureType, level, coords, label, value=null, unit="") {
  return {
    type:"Feature",
    properties:{featureType, level:String(level), label, value, unit, demo:true},
    geometry:{type:"LineString", coordinates:coords}
  };
}

function demoPoint(featureType, level, lon, lat, label, value=null, unit="") {
  return {
    type:"Feature",
    properties:{featureType, level:String(level), label, value, unit, demo:true},
    geometry:{type:"Point", coordinates:[lon,lat]}
  };
}

function demoWind(level, lon, lat, speed, direction) {
  return {
    type:"Feature",
    properties:{featureType:"wind_vector", level:String(level), speed, direction, unit:"kt", demo:true},
    geometry:{type:"Point", coordinates:[lon,lat]}
  };
}

function demoWeatherFeatures(level) {
  // One connected educational case: a mature Plains cyclone with a trailing cold front,
  // warm/moist air to the east, a 500-mb trough upstream, and a 300-mb jet streak overhead.
  const features = {
    SFC: [
      demoPoint("low","SFC",-99.0,40.5,"Low 996 hPa",996,"hPa"),
      demoPoint("high","SFC",-116.0,43.5,"High 1024 hPa",1024,"hPa"),
      demoPoint("high","SFC",-82.0,32.0,"High 1020 hPa",1020,"hPa"),

      demoLine("cold_front","SFC",
        [[-99.0,40.2],[-100.5,37.8],[-102.5,35.4],[-104.0,32.8],[-105.0,29.7]],
        "Cold front"),
      demoLine("warm_front","SFC",
        [[-98.5,40.7],[-95.0,41.4],[-91.5,42.1],[-88.0,42.8],[-84.5,43.3]],
        "Warm front"),
      demoLine("occluded_front","SFC",
        [[-99.0,40.6],[-100.3,42.0],[-101.8,43.0]],
        "Occluded front"),
      demoLine("trough_surface","SFC",
        [[-101.8,43.0],[-104.0,44.7],[-106.3,45.8]],
        "Surface trough"),

      demoLine("isobar","SFC",
        [[-104.5,37.0],[-102.0,35.5],[-97.0,35.0],[-93.5,37.0],[-92.5,40.5],[-94.0,44.0],[-98.0,46.0],[-102.5,45.0],[-104.5,42.0],[-104.5,37.0]],
        "1000 hPa isobar",1000,"hPa"),
      demoLine("isobar","SFC",
        [[-108.5,34.0],[-104.0,31.5],[-97.5,30.5],[-91.0,33.0],[-88.5,38.0],[-89.5,44.0],[-94.0,48.0],[-101.0,49.0],[-107.0,46.5],[-110.0,41.0],[-108.5,34.0]],
        "1004 hPa isobar",1004,"hPa"),
      demoLine("isobar","SFC",
        [[-113.0,31.0],[-106.0,27.5],[-97.0,26.5],[-88.0,29.0],[-83.5,35.0],[-84.0,43.0],[-91.0,50.0]],
        "1008 hPa isobar",1008,"hPa"),

      demoWind("SFC",-104.0,39.0,18,40),
      demoWind("SFC",-96.0,38.0,24,330),
      demoWind("SFC",-93.0,42.0,22,305)
    ],

    "850": [
      demoLine("height_contour",850,[[-119,45],[-111,43],[-103,41],[-95,41],[-87,43],[-79,45]],"1500 m height",1500,"m"),
      demoLine("height_contour",850,[[-119,39],[-111,38],[-103,37],[-95,38],[-87,40],[-79,42]],"1560 m height",1560,"m"),
      demoLine("temp_contour",850,[[-117,46],[-109,43],[-102,40],[-95,38],[-87,37],[-79,38]],"0 °C isotherm",0,"°C"),
      demoLine("temp_contour",850,[[-118,41],[-110,39],[-102,36],[-94,34],[-86,34],[-78,35]],"10 °C isotherm",10,"°C"),
      demoLine("temp_contour",850,[[-117,35],[-108,34],[-99,31],[-90,30],[-82,31]],"20 °C isotherm",20,"°C"),
      demoPoint("warm_adv",850,-92.5,38.0,"Strong warm-air advection",2.2,"K/hr"),
      demoPoint("cold_adv",850,-104.0,38.5,"Strong cold-air advection",-1.8,"K/hr"),
      demoWind(850,-108,40,30,55),
      demoWind(850,-101,37,38,40),
      demoWind(850,-95,36,45,345),
      demoWind(850,-90,40,42,320),
      demoWind(850,-86,44,35,300)
    ],

    "700": [
      demoLine("height_contour",700,[[-119,46],[-111,43],[-102,41],[-94,42],[-86,45],[-78,47]],"3060 m height",3060,"m"),
      demoLine("height_contour",700,[[-119,39],[-110,38],[-102,36],[-94,37],[-86,40],[-78,43]],"3120 m height",3120,"m"),
      demoLine("rh_contour",700,[[-101,32],[-97,34],[-94,37],[-91,40],[-88,43],[-84,45]],"70% RH",70,"%"),
      demoLine("rh_contour",700,[[-98,34],[-95,36],[-92,39],[-90,42],[-87,44]],"90% RH",90,"%"),
      demoPoint("ascent_max",700,-92.5,39.0,"Strongest ascent",-0.55,"Pa/s"),
      demoWind(700,-107,40,35,60),
      demoWind(700,-101,38,42,45),
      demoWind(700,-95,38,48,20),
      demoWind(700,-89,41,45,335)
    ],

    "500": [
      demoLine("height_contour",500,[[-120,49],[-114,45],[-109,40],[-107,35],[-104,31]],"5580 m height",5580,"m"),
      demoLine("height_contour",500,[[-116,50],[-110,46],[-104,42],[-101,37],[-100,32]],"5640 m height",5640,"m"),
      demoLine("height_contour",500,[[-107,49],[-101,46],[-96,43],[-91,42],[-85,44],[-79,47]],"5700 m height",5700,"m"),
      demoLine("height_contour",500,[[-101,49],[-95,47],[-89,46],[-83,47],[-77,49]],"5760 m height",5760,"m"),
      demoLine("trough_500",500,[[-108,48],[-106,43],[-104,38],[-103,33]],"500-mb trough axis"),
      demoLine("vort_contour",500,[[-105,42],[-101,41],[-98,39],[-97,36]],"20 ×10⁻⁵ s⁻¹",20,"×10⁻⁵ s⁻¹"),
      demoLine("vort_contour",500,[[-102,42],[-99,41],[-96,39],[-95,37]],"24 ×10⁻⁵ s⁻¹",24,"×10⁻⁵ s⁻¹"),
      demoPoint("vort_max",500,-98.0,39.5,"Vorticity maximum",27,"×10⁻⁵ s⁻¹"),
      demoWind(500,-113,42,45,70),
      demoWind(500,-106,38,55,55),
      demoWind(500,-99,37,60,35),
      demoWind(500,-91,40,58,15),
      demoWind(500,-84,44,50,345)
    ],

    "300": [
      demoLine("height_contour",300,[[-119,47],[-111,44],[-103,42],[-95,43],[-87,46],[-79,49]],"9120 m height",9120,"m"),
      demoLine("height_contour",300,[[-119,40],[-111,39],[-103,38],[-95,39],[-87,42],[-79,45]],"9240 m height",9240,"m"),
      demoLine("wind_isotach",300,[[-119,39],[-111,37],[-103,36],[-95,37],[-87,40],[-79,43]],"90 kt isotach",90,"kt"),
      demoLine("wind_isotach",300,[[-116,42],[-108,40],[-100,39],[-92,40],[-84,43]],"110 kt isotach",110,"kt"),
      demoLine("wind_isotach",300,[[-111,43],[-104,42],[-98,41],[-92,42],[-87,44]],"130 kt isotach",130,"kt"),
      demoPoint("jet_streak",300,-96.0,41.0,"Jet streak maximum",142,"kt"),
      demoPoint("divergence_max",300,-89.0,42.5,"Upper-level divergence maximum",3.4,"×10⁻⁵ s⁻¹"),
      demoWind(300,-111,41,95,80),
      demoWind(300,-104,40,120,75),
      demoWind(300,-97,41,142,70),
      demoWind(300,-90,43,125,60),
      demoWind(300,-83,45,100,50)
    ]
  };
  return features[String(level)] || [];
}

function showDemoWeather(level) {
  $("demoNotice").classList.remove("hidden");
  $("demoNotice").innerHTML = "<strong>Educational case study:</strong> these map features are intentionally fixed so the prototype always demonstrates the interaction. They are representative, not current weather.";
  $("dataStatus").textContent = "Educational case study";
  $("dataStatus").className = "status status-warn";
  $("validTime").textContent = "Representative synoptic setup — fixed demo";
  $("sourceDetail").textContent = " Static educational case used when live datasets are unavailable.";

  demoWeatherFeatures(level).forEach(addGeoFeature);
}
async function loadUpperAir() {
  weatherLayer.clearLayers();
  windLayer.clearLayers();
  $("demoNotice").classList.add("hidden");

  const files = manifest?.files || [];
  if (!manifest?.available || !files.length) {
    showDemoWeather(currentLevel);
    $("validTime").textContent = "Demo layer — not current analysis";
    return;
  }

  forecastIndex = Number($("forecastHour").value || 0);
  const entry = files[forecastIndex];
  $("fhLabel").textContent = `F${String(entry.hour).padStart(3,"0")}`;
  try {
    const r = await fetch(entry.path, {cache:"no-store"});
    if (!r.ok) throw new Error("upper-air file unavailable");
    const doc = await r.json();
    const features = doc.features || [];
    features.filter(f => String(f.properties?.level) === currentLevel || String(f.properties?.level) === "all").forEach(addGeoFeature);
    $("dataStatus").textContent = "Live NOAA/GFS data";
    $("dataStatus").className = "status status-live";
    $("validTime").textContent = `Valid ${new Date(doc.validTime).toLocaleString()}`;
    $("sourceDetail").textContent = ` GFS cycle ${doc.cycle || ""}.`;
  } catch (err) {
    showDemoWeather(currentLevel);
    $("validTime").textContent = "Fallback shown — live GFS layer unavailable";
  }
}

async function loadSurface() {
  weatherLayer.clearLayers();
  windLayer.clearLayers();
  $("demoNotice").classList.add("hidden");
  let wpcLoaded = false;

  try {
    const r = await fetch("./data/wpc/surface.json", {cache:"no-store"});
    if (!r.ok) throw new Error("WPC file unavailable");
    const doc = await r.json();
    if (doc.features?.length) {
      doc.features.forEach(addGeoFeature);
      wpcLoaded = true;
      $("validTime").textContent = doc.validTime ? `WPC valid ${doc.validTime}` : "Current WPC surface analysis";
      $("sourceDetail").textContent = " WPC coded surface analysis.";
    }
  } catch {}

  if (manifest?.available && manifest.files?.length) {
    const entry = manifest.files[0];
    try {
      const r = await fetch(entry.path, {cache:"no-store"});
      const doc = await r.json();
      (doc.features || []).filter(f => f.properties?.level === "SFC").forEach(addGeoFeature);
    } catch {}
  }

  if (wpcLoaded) {
    $("dataStatus").textContent = "Live WPC surface data";
    $("dataStatus").className = "status status-live";
  } else {
    showDemoWeather("SFC");
    setLearning("surface");
  }
}

async function renderWeather() {
  updateLevelUi();
  if (currentLevel === "SFC") await loadSurface();
  else await loadUpperAir();
}

async function fetchNwsWeather(lat, lon) {
  $("localWeather").innerHTML = "Loading NWS weather…";
  $("locationName").textContent = `${lat.toFixed(2)}, ${lon.toFixed(2)}`;
  try {
    const headers = {"Accept":"application/geo+json"};
    const pointsR = await fetch(`https://api.weather.gov/points/${lat.toFixed(4)},${lon.toFixed(4)}`, {headers});
    if (!pointsR.ok) throw new Error("NWS point lookup failed");
    const points = await pointsR.json();
    const pp = points.properties || {};
    $("locationName").textContent = [pp.relativeLocation?.properties?.city, pp.relativeLocation?.properties?.state].filter(Boolean).join(", ") || `${lat.toFixed(2)}, ${lon.toFixed(2)}`;

    const hourlyUrl = pp.forecastHourly;
    const stationsUrl = pp.observationStations;
    const [hourlyR, stationsR, alertsR] = await Promise.all([
      fetch(hourlyUrl, {headers}),
      fetch(stationsUrl, {headers}),
      fetch(`https://api.weather.gov/alerts/active?point=${lat.toFixed(4)},${lon.toFixed(4)}`, {headers})
    ]);
    const hourly = hourlyR.ok ? await hourlyR.json() : null;
    const stations = stationsR.ok ? await stationsR.json() : null;
    const alerts = alertsR.ok ? await alertsR.json() : {features:[]};

    let obs = null;
    const stationId = stations?.features?.[0]?.properties?.stationIdentifier;
    if (stationId) {
      const obsR = await fetch(`https://api.weather.gov/stations/${stationId}/observations/latest`, {headers});
      if (obsR.ok) obs = await obsR.json();
    }

    const first = hourly?.properties?.periods?.[0];
    const future = hourly?.properties?.periods || [];
    const tempNowF = obs?.properties?.temperature?.value != null ? obs.properties.temperature.value * 9/5 + 32 : first?.temperature;
    const windMps = obs?.properties?.windSpeed?.value;
    const windMph = windMps != null ? windMps * 2.23694 : null;
    const maxPop = Math.max(0, ...future.slice(0,12).map(p => p.probabilityOfPrecipitation?.value || 0));
    const temp12 = future[12]?.temperature;
    const tempDelta = Number.isFinite(temp12) && Number.isFinite(first?.temperature) ? temp12 - first.temperature : null;

    const impacts = [];
    if (maxPop >= 60) impacts.push(`Precipitation chances reach ${maxPop}% during the next 12 hours.`);
    else if (maxPop >= 30) impacts.push(`There is a moderate precipitation signal during the next 12 hours (up to ${maxPop}%).`);
    if (tempDelta != null && tempDelta <= -8) impacts.push(`Temperatures fall about ${Math.abs(tempDelta)}°F over roughly 12 hours — a noticeable cool-down.`);
    if (tempDelta != null && tempDelta >= 8) impacts.push(`Temperatures rise about ${tempDelta}°F over roughly 12 hours — a noticeable warm-up.`);
    if (!impacts.length && first) impacts.push(`Near-term conditions: ${first.shortForecast}.`);

    const alertHtml = alerts.features?.length
      ? `<div class="alert-box"><strong>${alerts.features.length} active NWS alert${alerts.features.length > 1 ? "s":""}</strong><br>${alerts.features.slice(0,2).map(a => a.properties.event).join(" • ")}</div>`
      : "";

    $("localWeather").innerHTML = `
      <div class="weather-grid">
        <div class="metric"><span>Temperature</span><strong>${Number.isFinite(tempNowF) ? Math.round(tempNowF) + "°F" : "—"}</strong></div>
        <div class="metric"><span>Wind</span><strong>${windMph != null ? Math.round(windMph) + " mph" : (first?.windSpeed || "—")}</strong></div>
        <div class="metric"><span>Next hour</span><strong>${first?.shortForecast || "—"}</strong></div>
        <div class="metric"><span>12-h precip max</span><strong>${maxPop}%</strong></div>
      </div>
      <div class="forecast-summary"><strong>What this means:</strong><br>${impacts.join(" ")}</div>
      ${alertHtml}
    `;
  } catch (err) {
    $("localWeather").innerHTML = `<div class="alert-box">NWS weather could not be loaded for this point. Try another U.S. location.</div>`;
  }
}

function chooseLocation(lat, lon) {
  if (userMarker) userMarker.remove();
  userMarker = L.circleMarker([lat,lon], {radius:7, color:"#102a3d", fillColor:"#ffffff", fillOpacity:1, weight:3}).addTo(map);
  fetchNwsWeather(lat, lon);
}

map.on("click", e => chooseLocation(e.latlng.lat, e.latlng.lng));

document.querySelectorAll(".tab").forEach(btn => btn.addEventListener("click", async () => {
  currentLevel = btn.dataset.level;
  setLearning(currentLevel === "SFC" ? "surface" : "height_contour");
  await renderWeather();
}));

$("forecastHour").addEventListener("input", async () => {
  const files = manifest?.files || [];
  const i = Number($("forecastHour").value);
  if (files[i]) $("fhLabel").textContent = `F${String(files[i].hour).padStart(3,"0")}`;
  if (currentLevel !== "SFC") await loadUpperAir();
});

$("playButton").addEventListener("click", () => {
  if (playTimer) {
    clearInterval(playTimer);
    playTimer = null;
    $("playButton").textContent = "▶ Play";
    return;
  }
  $("playButton").textContent = "❚❚ Pause";
  playTimer = setInterval(() => {
    const slider = $("forecastHour");
    const max = Number(slider.max);
    slider.value = Number(slider.value) >= max ? 0 : Number(slider.value) + 1;
    slider.dispatchEvent(new Event("input"));
  }, 1200);
});

$("windToggle").addEventListener("change", renderWeather);
$("labelsToggle").addEventListener("change", renderWeather);
$("learnToggle").addEventListener("change", () => {
  if (!$("learnToggle").checked) {
    $("featureTitle").textContent = "Explore Mode";
    $("featureSummary").textContent = "Learning explanations are paused. Turn Learn mode back on to inspect features.";
  } else setLearning(currentLevel === "SFC" ? "surface" : "height_contour");
});

$("locateButton").addEventListener("click", () => {
  if (!navigator.geolocation) {
    $("localWeather").textContent = "Your browser does not support geolocation. Click a location on the map instead.";
    return;
  }
  $("localWeather").textContent = "Requesting your location…";
  navigator.geolocation.getCurrentPosition(
    pos => {
      const {latitude, longitude} = pos.coords;
      map.setView([latitude,longitude], 7);
      chooseLocation(latitude, longitude);
    },
    () => $("localWeather").textContent = "Location access was not granted. Click a location on the map instead.",
    {enableHighAccuracy:false, timeout:10000}
  );
});

(async function init() {
  await loadManifest();
  updateLevelUi();
  await renderWeather();
})();
