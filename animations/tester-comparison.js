/* Astemes "Tester Comparison": hero panel for the tester-modernization pages.
   Same chrome, palette and contract as the other hero animations. It is NOT listed in
   manifest.js: the tester-modernization pages load it on their own.
   The old and the new system measure the same reference unit, step by step. Each row shows both
   readings and the shift between them as a share of the agreed limit. When every shift is inside
   the limit, the new system is ready to take over. The values are illustrative. */
(function () {
  var C = { green: '#79C5A6', amber: '#D8A657', light: '#CFD8DC', mut: '#8a98a3', dim: '#5a6873' };
  // name, old reading, new reading, shift as a share of the agreed limit (-1..1)
  var ROWS = [
    ['Supply 3V3',    '3.302 V',  '3.301 V',  -0.20],
    ['Supply 5V0',    '5.012 V',  '5.014 V',   0.27],
    ['Idle current',  '41.8 mA',  '41.9 mA',   0.12],
    ['Load current',  '1.204 A',  '1.201 A',  -0.38],
    ['Clock',         '7.9999 MHz', '7.9999 MHz', 0.03],
    ['Ripple',        '12.1 mV',  '11.8 mV',  -0.31],
    ['Insulation',    '512 M\u03A9', '509 M\u03A9', -0.16]
  ];
  var N = ROWS.length, STEP = 800, HOLD = 4200, Y0 = 232, DY = 34;
  var BX = 494, BW = 58;                       // centre and half-width of the limit band

  function rowSvg(r, i) {
    var y = Y0 + i * DY;
    return '<g>' +
      '<text x="40" y="' + y + '" fill="' + C.light + '" font-size="12.5">' + r[0] + '</text>' +
      '<text data-old="' + i + '" x="272" y="' + y + '" text-anchor="end" fill="#9E9E9E" font-size="12.5"></text>' +
      '<text data-new="' + i + '" x="392" y="' + y + '" text-anchor="end" fill="' + C.light + '" font-size="12.5"></text>' +
      '<rect x="' + (BX - BW) + '" y="' + (y - 11) + '" width="' + (2 * BW) + '" height="14" rx="3" fill="rgba(121,197,166,0.12)"/>' +
      '<path d="M' + BX + ' ' + (y - 11) + 'v14" stroke="#455A64"/>' +
      '<circle data-dot="' + i + '" cx="' + BX + '" cy="' + (y - 4) + '" r="4.5" fill="' + C.green + '" opacity="0"/>' +
      '</g>';
  }

  var SVG =
    '<svg viewBox="0 0 600 560" role="img" ' +
    'aria-label="Illustration: the old and the new test system measure the same reference unit. For each measurement the shift between the two readings stays inside an agreed limit." ' +
    'font-family="\'DM Mono\', ui-monospace, monospace">' +
    '<rect x="16" y="16" width="568" height="528" rx="18" fill="rgba(43,54,64,0.55)" stroke="#455A64" stroke-width="1.5"/>' +
    '<rect x="40" y="31" width="12" height="12" rx="2" fill="#607D8B"/>' +
    '<text x="60" y="42" fill="#CFD8DC" font-size="13" font-family="\'Space Grotesk\',sans-serif" font-weight="600" letter-spacing="1">OLD / NEW COMPARISON</text>' +
    '<path d="M16 58H584" stroke="#455A64" stroke-opacity="0.5"/>' +
    '<text x="40" y="84" fill="#9E9E9E" font-size="9" letter-spacing="1.5">REFERENCE UNIT</text>' +
    '<text x="40" y="100" fill="#CFD8DC" font-size="13">REF-01</text>' +
    '<text x="560" y="84" text-anchor="end" fill="#9E9E9E" font-size="9" letter-spacing="1.5">MEASUREMENTS</text>' +
    '<text data-count x="560" y="100" text-anchor="end" fill="#CFD8DC" font-size="13"></text>' +
    '<rect data-banner x="32" y="120" width="536" height="50" rx="8" stroke-width="1.5"/>' +
    '<text data-status x="52" y="151" font-size="17" font-family="\'Space Grotesk\',sans-serif" font-weight="600" letter-spacing="0.5"></text>' +
    '<g fill="#9E9E9E" font-size="9" letter-spacing="1.5">' +
      '<text x="40" y="204">MEASUREMENT</text><text x="272" y="204" text-anchor="end">OLD</text>' +
      '<text x="392" y="204" text-anchor="end">NEW</text><text x="' + BX + '" y="204" text-anchor="middle">SHIFT / LIMIT</text></g>' +
    ROWS.map(rowSvg).join('') +
    '<path d="M40 468H560" stroke="#455A64" stroke-opacity="0.5"/>' +
    '<rect x="40" y="488" width="520" height="8" rx="4" fill="rgba(96,125,139,0.18)"/>' +
    '<rect data-bar x="40" y="488" width="0" height="8" rx="4" fill="' + C.green + '"/>' +
    '<text x="40" y="520" fill="' + C.mut + '" font-size="11">Same unit, same limits, both systems</text>' +
    '</svg>';

  window.AstemesAnim.register({
    id: 'tester-comparison', name: 'Tester Comparison', weight: 1, isDefault: true,
    mount: function (stage) {
      stage.innerHTML = SVG;
      var q = function (s) { return stage.querySelector(s); };
      var timer = null;

      function show(n) {                       // n = number of finished rows
        for (var i = 0; i < N; i++) {
          var on = i < n;
          q('[data-old="' + i + '"]').textContent = on ? ROWS[i][1] : '\u2014';
          q('[data-new="' + i + '"]').textContent = on ? ROWS[i][2] : '\u2014';
          var dot = q('[data-dot="' + i + '"]');
          dot.setAttribute('opacity', on ? 1 : 0);
          dot.setAttribute('cx', BX + ROWS[i][3] * BW);
        }
        var done = n === N, col = done ? C.green : C.amber;
        q('[data-count]').textContent = n + ' / ' + N;
        q('[data-bar]').setAttribute('width', (520 * n / N).toFixed(1));
        q('[data-banner]').setAttribute('stroke', col);
        q('[data-banner]').setAttribute('fill', done ? 'rgba(121,197,166,0.10)' : 'rgba(216,166,87,0.10)');
        q('[data-status]').setAttribute('fill', col);
        q('[data-status]').textContent = done ? 'ALL SHIFTS WITHIN LIMITS' : 'COMPARING';
      }

      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        show(N);
      } else {
        var n = 0;
        (function tick() {
          show(n);
          timer = setTimeout(tick, n === N ? HOLD : STEP);
          n = n === N ? 0 : n + 1;
        })();
      }
      return function teardown() { clearTimeout(timer); stage.innerHTML = ''; };
    }
  });
})();
