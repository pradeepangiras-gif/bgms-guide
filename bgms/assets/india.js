/* Notes for homes in Indian cities, shown by the Zone Finder.
   Zones: Eco-Niwas Samhita 2024 (Bureau of Energy Efficiency), Table 62. "map" means the city
   is not in that table and its zone was read from the map in Figure 19.
   All wording is our own. Figures: see SOURCES at the end of each card. */
(function () {
  const NAMES = { C: 'composite', HD: 'hot-dry', WH: 'warm-humid', T: 'temperate', CO: 'cold' };
  const LIKE = { C: 'MX', HD: 'HD', WH: 'HH', T: 'TM', CO: 'HA' };          // nearest zone in our guide
  const OPEN = { C: 12.5, HD: 10, WH: 16.66, T: 12.5, CO: 8.33 };           // clause 5.2.1.1, Table 8 (% of carpet area)
  const PART = { C: 'one-eighth', HD: 'one-tenth', WH: 'one-sixth', T: 'one-eighth', CO: 'one-twelfth' };
  const CITY = {
    'Mumbai': 'WH', 'Chennai': 'WH', 'Kolkata': 'WH', 'Kochi': 'WH', 'Goa': 'WH', 'Bengaluru': 'T', 'Coimbatore': 'WH map', 'Kallakurichi': 'WH map',
    'Jaipur': 'C', 'Jodhpur': 'HD', 'Bikaner': 'HD', 'Ahmedabad': 'HD', 'Hyderabad': 'C', 'Kota': 'HD',
    'Shimla': 'CO map', 'Leh': 'CO', 'Srinagar': 'CO', 'Gangtok': 'CO map',
    'Delhi': 'C', 'Lucknow': 'C', 'Kanpur': 'C map', 'Agra': 'C map', 'Chandigarh': 'C', 'Bhopal': 'C', 'Nagpur': 'C', 'Pune': 'WH', 'Patna': 'C',
    'Varanasi': 'C map', 'Ludhiana': 'C', 'Jabalpur': 'C', 'Raipur': 'C', 'Vadodara': 'HD', 'Surat': 'HD', 'Visakhapatnam': 'WH', 'Indore': 'C',
    'Faridabad': 'C map', 'Pimpri-Chinchwad': 'WH map'
  };
  const CODE = 'Eco-Niwas Samhita 2024';
  const card = (h, p, s) => '<div class="card"><h3>' + h + '</h3><p>' + p + '</p><p class="src">Source: ' + s + '</p></div>';

  window.INDIA_CITIES = CITY;
  window.IndiaNotes = function (root, name, zone, lat) {
    const rec = (CITY[name] || '').split(' '), z = rec[0];
    if (!NAMES[z]) { root.hidden = true; root.innerHTML = ''; return; }
    const cold = z === 'CO', north = lat >= 23.5;
    const june = Math.round(90 - Math.abs(lat - 23.44)), dec = Math.round(90 - lat - 23.44);
    const place = rec[1]
      ? name + ' is not named in the city list of India\'s home energy code. On the map in the same code, it falls in the <strong>' + NAMES[z] + '</strong> zone.'
      : 'India\'s home energy code places ' + name + ' in its <strong>' + NAMES[z] + '</strong> zone.';
    const differ = LIKE[z] === zone ? '' : ' Our guide sorts the whole world into six zones and groups ' + name + ' with ' + BGMS_ZONES[zone].name.toLowerCase() + ' cities, so please read both.';

    const air = cold
      ? card('Fresh air without the draught', 'In summer, openings on two different walls let the air cross the room. In winter, seal the gaps around windows and doors, but open a window for a few minutes every day. If you burn wood or coal indoors, a proper flue is essential.', CODE + ', Annexure 7; Chapter 5 of our guide')
      : card('Let the air cross the room', 'Place openings on two different walls, so that the air has a way in and a way out. If a room has only one outside wall, two windows set far apart work better than one. A ventilator above the window helps the hot air to leave.', CODE + ', Annexure 7');

    const angles = 'In ' + name + ' the noon sun stands at about ' + june + '° in late June and about ' + dec + '° in late December';
    let sun;
    if (cold) sun = card('Let the winter sun in', angles + '. Thus the low winter sun reaches deep into a room through a south window, and a small chajja above it keeps out the high summer sun. The code counts about twice as much sun on a south wall as on a north wall, so keep the larger windows on the south.', CODE + ', Table 49; sun angles calculated from the latitude');
    else if (north) sun = card('Shade the west side first', 'The code counts about twice as much sun on a west wall as on a north wall, so avoid large windows on the west if you can. A chajja half as deep as the height below it cuts the sun\'s heat through the glass by about 37% on the south and 30% on the west. ' + angles + ', so on the south it blocks the summer sun and still lets in the winter sun.', CODE + ', Tables 49 and 50; sun angles calculated from the latitude');
    else sun = card('Shade the west side first', 'The code counts about 1.8 times as much sun on a west wall as on a north wall, so avoid large windows on the west if you can. A chajja half as deep as the height below it cuts the sun\'s heat through the glass by about 32% on the south and 30% on the west. ' + (lat > 22.9 ? 'In late June the noon sun is almost directly above ' + name + ', so the roof takes the strongest sun.' : name + ' lies south of the Tropic of Cancer. For part of the summer the noon sun comes from the north, so the north windows need some shade too.'), CODE + ', Tables 49 and 51; sun position calculated from the latitude');

    const roof = card('Insulate the roof', 'The code limits the heat passing through a roof to 1.2 W/m²K. A bare 150 mm concrete slab lets through about ' + (cold ? '4.3, which is more than three times the limit' : '3.3, which is nearly three times the limit') + '. By our calculation, about 25 mm of foam insulation over the slab, protected by waterproofing and tiles, brings it within the limit.' + (cold ? ' In a cold place it is worth asking for more than this.' : ''), CODE + ', clause 5.2.1.3; calculated with Tables 45 and 46');

    const last = cold
      ? card('Insulate the walls too', 'For the cold zone, the code limits the average heat loss through walls and windows together to 1.8 W/m²K. A plastered 230 mm brick wall is at about 2.1 even before you count the windows. Adding 25 mm of foam insulation brings the wall to about 0.8. A 200 mm wall of AAC block is also at about 0.8.', CODE + ', clause 5.2.1.5; calculated with Tables 45 and 46')
      : card('Set the AC at 24°C', 'Room air conditioners with a BEE star label have started at 24°C since January 2020, and there is a good reason to leave them there. The government estimates that moving from 20°C to 24°C saves about 24% of the electricity. A ceiling fan running at the same time helps you to stay comfortable.', '<a href="https://pib.gov.in/PressReleasePage.aspx?PRID=1537124">Ministry of Power, 2018</a> and <a href="https://pib.gov.in/PressReleasePage.aspx?PRID=1598508">2020</a>');

    root.innerHTML = '<h2>If your home is in ' + name + '</h2><p>' + place + differ + ' The code is written for larger housing projects, but its figures are a good target for any home.</p>' +
      '<div class="card openable"><h3>Have enough windows that open</h3><p>In this zone, the windows that open should add up to at least ' + PART[z] + ' of the carpet area (' + OPEN[z] + '%).</p>' +
      '<label for="carpet">Carpet area of your home (sq ft)</label><input type="number" id="carpet" inputmode="numeric" min="100" max="20000" step="10" value="650"><p id="carpetOut" aria-live="polite"></p>' +
      '<p class="src">Source: ' + CODE + ', clause 5.2.1.1 and Table 44, adapted there from the National Building Code 2016</p></div>' +
      '<div class="grid cols-2">' + sun + air + roof + last + '</div>' +
      '<p>For rainwater, the length of your dry season decides the size of the tank. <a href="rainwater-tank.html">Work out a tank for ' + name + '</a>.</p>' +
      '<p class="note">These points are a starting point, explained in our own words. They are not a compliance check, and your local building bye-laws come first.</p>';
    root.hidden = false;

    const area = root.querySelector('#carpet'), out = root.querySelector('#carpetOut');
    const work = () => {
      const a = parseFloat(area.value);
      if (!(a >= 100 && a <= 20000)) { out.textContent = 'Please enter an area between 100 and 20,000 sq ft.'; return; }
      const need = a * OPEN[z] / 100, n = f => Math.ceil(need / (16 * f) - 0.05);
      out.innerHTML = 'You need about <strong>' + Math.round(need) + ' sq ft</strong> (' + (need * 0.092903).toFixed(1) + ' m²) that opens. That is roughly ' + n(0.9) + ' hinged windows of 4 ft by 4 ft, or ' + n(0.5) + ' sliding ones, because a two-panel sliding window opens only half its area. Doors to a balcony count too.';
    };
    area.addEventListener('input', work); work();
  };
})();
