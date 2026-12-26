/* BGMS zone definitions: content traceable to Building Green, Made Simple V1.0
   (DOI 10.5281/zenodo.20365825). Zones follow the guide's simplified
   Köppen-Geiger alignment; boundaries are indicative. */
const BGMS_ZONES = {
  HH: {
    code: "HH", name: "Hot-Humid", cls: "hh",
    regions: "Coastal India, SE Asia, Caribbean, Gulf Coast, West Africa coast, Bangladesh",
    examples: "Mumbai, Lagos, Singapore",
    ieq: "Mould and dampness. Cross-ventilation is the first response.",
    wisdom: "Raised-floor houses and deep verandas across South-East Asia and West Africa keep air moving and rain out without any machinery.",
    strategies: {
      under50: [
        "Open windows on two sides for 15–30 minutes each morning to purge humid air",
        "Cover food and fix leaks quickly, because mould grows where moisture stays",
        "External shade for east/west glass: woven screens, bamboo chiks"
      ],
      mid: [
        "Ceiling or high-volume fans before any air conditioning",
        "Light-coloured or reflective roof coating to cut solar gain",
        "Insect-screened ventilation openings high and low for stack effect"
      ],
      over500: [
        "If building or re-roofing: a ventilated roof cavity and generous overhangs",
        "Right-sized high-efficiency AC only after shading and ventilation are done"
      ]
    },
    watch: "Avoid heavy thermal-mass walls here, because they hold heat and moisture overnight. Keep the window-to-wall ratio low (10–20%) and give priority to ventilation openings."
  },
  HD: {
    code: "HD", name: "Hot-Dry", cls: "hd",
    regions: "Rajasthan, MENA, US Southwest, central Australia, Sahel",
    examples: "Jaipur, Riyadh, Phoenix",
    ieq: "During dust storms PM10 can reach 20× WHO limits, so filter and seal as well as ventilate.",
    wisdom: "The jaali screens of Rajasthan and the courtyards of North Africa cool by shading, evaporation and night air. They were refined over centuries and use no energy to run.",
    strategies: {
      under50: [
        "Seal gaps around windows and doors to keep dust out and cool air in",
        "Night-flush: open up after sunset, close and shade before sunrise",
        "Light-coloured curtains or external screens on east/west windows"
      ],
      mid: [
        "Cool-roof coating, because a reflective surface sharply cuts roof heat gain",
        "Evaporative cooling where water allows. It is far cheaper to run than AC in dry air",
        "Greywater to a small shaded courtyard garden (check local rules)"
      ],
      over500: [
        "If building: thick walls or CSEB for thermal mass, small shaded openings (WWR 15–25%)",
        "Shaded outdoor living space, such as a courtyard that also ventilates the house"
      ]
    },
    watch: "Water is the main limit here. Size a rain tank for the length of the dry spell and not for annual rainfall. A household in Jaipur can need a tank about 10× larger than one in a far rainier city."
  },
  TM: {
    code: "TM", name: "Temperate", cls: "tm",
    regions: "UK, much of Europe, Pacific Northwest, parts of China, southern Canada",
    examples: "London, Vancouver, Melbourne",
    ieq: "Condensation on cold surfaces, which is an easily missed cause of mould in mild climates.",
    wisdom: "Traditional lime plasters across Europe allow walls to breathe. They take up and release indoor moisture, whereas impermeable paint traps it.",
    strategies: {
      under50: [
        "Draught-proof doors and windows; payback inside two heating seasons",
        "Change all bulbs to LED. It pays back in under a year and is the easiest step in the guide",
        "Wipe down condensation and ventilate bathrooms/kitchens at the source"
      ],
      mid: [
        "Loft/attic insulation top-up, typically the best saving for its cost in this zone",
        "Thermostatic controls and heating zoning",
        "Trickle vents or humidity-controlled extract fans to manage moisture"
      ],
      over500: [
        "Heat pump at boiler replacement time (4–6 year typical payback range)",
        "Double/secondary glazing when windows are due for replacement anyway"
      ]
    },
    watch: "Balance daylight against heat loss. The guide's range for the window-to-wall ratio here is 20–30%. Plan ventilation along with insulation, otherwise the condensation only moves to another place."
  },
  CO: {
    code: "CO", name: "Cold / Subarctic", cls: "co",
    regions: "Northern Europe, Canada, northern USA, Russia, Patagonia",
    examples: "Helsinki, Winnipeg, Ulaanbaatar",
    ieq: "Airtightness and ventilation, which have to be planned together.",
    wisdom: "High-mass stoves and compact shared-wall forms across the subarctic minimise surface area and store heat through the night.",
    strategies: {
      under50: [
        "Seal air leaks thoroughly with caulk, foam and weatherstrip. It is the cheapest way to keep heat in",
        "Window films and heavy curtains closed at dusk, opened to south sun by day",
        "Check and clear ventilation inlets, because a sealed home still needs fresh air"
      ],
      mid: [
        "Insulate the attic first, then rim joists and accessible walls",
        "Insulate hot water pipes and the tank",
        "A CO₂ meter (~$30–80) tells you if a sealed home is getting enough fresh air"
      ],
      over500: [
        "Cold-climate heat pump. Modern units hold useful output well below freezing",
        "If building: equator-facing glazing 25–40% WWR (south side in the northern hemisphere, north side in the southern), polar side kept to 5–10%, superinsulated envelope"
      ]
    },
    watch: "Each time you seal the house, check where fresh air will come from. In a tight home, plan fresh-air paths (HRV in deep retrofits), otherwise indoor air quality will suffer."
  },
  HA: {
    code: "HA", name: "High Altitude", cls: "ha",
    regions: "Himalayas, Andes, Ethiopian highlands, Tibetan Plateau",
    examples: "Lhasa, Cusco, Addis Ababa",
    ieq: "Smoke from biomass cookstoves. Indoor PM2.5 can reach 100× WHO guideline levels.",
    wisdom: "The Kath-Kuni walls of the Himalayas are built with local timber and stone. They combine seismic resilience with thermal mass.",
    strategies: {
      under50: [
        "Get cooking smoke out: a sealed stove door, a maintained chimney, a window cracked while cooking",
        "Seal gaps and draughts, so that the warmth of the day lasts through the frost at night",
        "Sun-side curtains open by day, all curtains closed at dusk"
      ],
      mid: [
        "Improved cookstove with a flue, or LPG where supply and policy allow. This is the biggest health improvement in this zone",
        "Roof and ceiling insulation with locally available materials",
        "Equator-facing glazing (south side in the northern hemisphere, north side in the southern) to harvest winter sun"
      ],
      over500: [
        "If building: thermal mass walls (stone, CSEB, rammed earth) sized for the day-night swing",
        "Attached sunspace/greenhouse as a solar buffer room"
      ]
    },
    watch: "UV is stronger and nights are colder than the latitude suggests. Choose materials and sealants rated for UV and freeze-thaw, because cheaper ones do not last."
  },
  MX: {
    code: "MX", name: "Mixed / Composite", cls: "mx",
    regions: "North and Central India, much of China, Mediterranean inland",
    examples: "Delhi, Beijing, Madrid",
    ieq: "Outdoor air can be the problem. Delhi PM2.5 runs 6–7× WHO limits, so on bad-air days seal and filter instead of ventilating.",
    wisdom: "Courtyard houses from Delhi to Xi'an suit both seasons. They are shaded and ventilated in summer, and they catch the sun in winter.",
    strategies: {
      under50: [
        "Check local air quality before ventilating. Open up on clean days, seal and filter on bad ones",
        "Change the routine with the season: shade and night-flush in summer, seal and let the sun in during winter",
        "Seal gaps, which helps in both the hot and the cold season"
      ],
      mid: [
        "Adjustable external shading (the guide's WWR range here is 15–25%)",
        "A box-fan filter or HEPA purifier for the room you sleep in",
        "Ceiling fans to extend the no-AC season at both ends"
      ],
      over500: [
        "Reversible (heating + cooling) heat pump suits the dual season",
        "If building: orientation and movable shading designed for both solstices"
      ]
    },
    watch: "Advice meant for one season does not work here. Anything you add for summer must be checked against winter, and vice versa."
  }
};
