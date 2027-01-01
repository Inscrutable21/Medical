/**
 * Self-contained Offline ISO/IEC 18004 QR Code SVG Generator (Versions 1 to 6, ECC Level L, Byte Mode)
 * Supports URLs up to 134 bytes with zero external dependencies or network requests.
 */
(function (global) {
  "use strict";

  // Version specs for ECC Level L (all single-block for V1..V5, 2-block for V6)
  // V1: 21x21, data=19, ec=7, blocks=1, align=[]
  // V2: 25x25, data=34, ec=10, blocks=1, align=[6,18]
  // V3: 29x29, data=55, ec=15, blocks=1, align=[6,22]
  // V4: 33x33, data=80, ec=20, blocks=1, align=[6,26]
  // V5: 37x37, data=108, ec=26, blocks=1, align=[6,30]
  // V6: 41x41, data=136 (2x68), ec=18 per block, blocks=2, align=[6,34]
  var VERSIONS = [
    null,
    { size: 21, dataBytes: 19, ecBytesPerBlock: 7, blocks: 1, align: [] },
    { size: 25, dataBytes: 34, ecBytesPerBlock: 10, blocks: 1, align: [6, 18] },
    { size: 29, dataBytes: 55, ecBytesPerBlock: 15, blocks: 1, align: [6, 22] },
    { size: 33, dataBytes: 80, ecBytesPerBlock: 20, blocks: 1, align: [6, 26] },
    { size: 37, dataBytes: 108, ecBytesPerBlock: 26, blocks: 1, align: [6, 30] },
    { size: 41, dataBytes: 136, ecBytesPerBlock: 18, blocks: 2, align: [6, 34] }
  ];

  // GF(256) exp/log tables with primitive polynomial 0x11d
  var EXP = new Array(512);
  var LOG = new Array(256);
  (function initGF() {
    var x = 1;
    for (var i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (var j = 255; j < 512; j++) {
      EXP[j] = EXP[j - 255];
    }
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return EXP[LOG[a] + LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    var poly = [1];
    for (var i = 0; i < degree; i++) {
      var next = new Array(poly.length + 1).fill(0);
      var root = EXP[i];
      for (var j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], root);
      }
      poly = next;
    }
    return poly;
  }

  function rsEncode(data, ecLen) {
    var gen = rsGeneratorPoly(ecLen);
    var rem = new Array(ecLen).fill(0);
    for (var i = 0; i < data.length; i++) {
      var factor = data[i] ^ rem[0];
      rem.shift();
      rem.push(0);
      if (factor !== 0) {
        for (var j = 0; j < ecLen; j++) {
          rem[j] ^= gfMul(gen[j + 1], factor);
        }
      }
    }
    return rem;
  }

  function toUtf8Bytes(str) {
    var bytes = [];
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      if (c < 0x80) {
        bytes.push(c);
      } else if (c < 0x800) {
        bytes.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      } else {
        bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      }
    }
    return bytes;
  }

  function pickVersion(byteLen) {
    for (var v = 1; v <= 6; v++) {
      // Byte mode header takes 4 bits mode + 8 bits count = 12 bits (1.5 bytes) -> max payload = dataBytes - 2
      if (byteLen <= VERSIONS[v].dataBytes - 2) return v;
    }
    return 6;
  }

  function buildCodewords(bytes, spec) {
    var maxLen = spec.dataBytes - 2;
    if (bytes.length > maxLen) bytes = bytes.slice(0, maxLen);

    var bits = [];
    function pushBits(val, len) {
      for (var i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    }

    // Mode indicator: Byte mode = 0100
    pushBits(0x4, 4);
    pushBits(bytes.length, 8);
    for (var i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);

    // Terminator up to 4 zero bits
    var totalDataBits = spec.dataBytes * 8;
    var term = Math.min(4, totalDataBits - bits.length);
    pushBits(0, term);
    while (bits.length % 8 !== 0) bits.push(0);

    var dataCodewords = [];
    for (var b = 0; b < bits.length; b += 8) {
      var byteVal = 0;
      for (var k = 0; k < 8; k++) byteVal = (byteVal << 1) | bits[b + k];
      dataCodewords.push(byteVal);
    }

    var pads = [0xec, 0x11];
    var padIdx = 0;
    while (dataCodewords.length < spec.dataBytes) {
      dataCodewords.push(pads[padIdx % 2]);
      padIdx++;
    }

    if (spec.blocks === 1) {
      var ec = rsEncode(dataCodewords, spec.ecBytesPerBlock);
      return dataCodewords.concat(ec);
    }

    // Interleave blocks (for V6: 2 equal blocks of 68 bytes)
    var blockSize = spec.dataBytes / spec.blocks;
    var dataBlocks = [];
    var ecBlocks = [];
    for (var blk = 0; blk < spec.blocks; blk++) {
      var slice = dataCodewords.slice(blk * blockSize, (blk + 1) * blockSize);
      dataBlocks.push(slice);
      ecBlocks.push(rsEncode(slice, spec.ecBytesPerBlock));
    }
    var out = [];
    for (var col = 0; col < blockSize; col++) {
      for (var db = 0; db < spec.blocks; db++) out.push(dataBlocks[db][col]);
    }
    for (var ecol = 0; ecol < spec.ecBytesPerBlock; ecol++) {
      for (var eb = 0; eb < spec.blocks; eb++) out.push(ecBlocks[eb][ecol]);
    }
    return out;
  }

  function formatBitsForMask(eccLevelBits, mask) {
    // ECC Level L = 01
    var data = (eccLevelBits << 3) | mask;
    var rem = data << 10;
    for (var i = 14; i >= 10; i--) {
      if ((rem >> i) & 1) rem ^= 0x537 << (i - 10);
    }
    return ((data << 10) | rem) ^ 0x5412;
  }

  function generateMatrix(text) {
    var bytes = toUtf8Bytes(String(text || "https://upfsda.gov.in"));
    var v = pickVersion(bytes.length);
    var spec = VERSIONS[v];
    var size = spec.size;
    var modules = [];
    var isFunc = [];

    for (var r = 0; r < size; r++) {
      modules.push(new Array(size).fill(false));
      isFunc.push(new Array(size).fill(false));
    }

    function setFunc(r, c, dark) {
      if (r >= 0 && r < size && c >= 0 && c < size) {
        modules[r][c] = !!dark;
        isFunc[r][c] = true;
      }
    }

    function drawFinder(topR, leftC) {
      for (var dr = -1; dr <= 7; dr++) {
        for (var dc = -1; dc <= 7; dc++) {
          var rr = topR + dr;
          var cc = leftC + dc;
          if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
          var inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          var onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
          var inCore = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
          setFunc(rr, cc, inOuter && (onBorder || inCore));
        }
      }
    }

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Timing patterns
    for (var i = 8; i < size - 8; i++) {
      setFunc(6, i, i % 2 === 0);
      setFunc(i, 6, i % 2 === 0);
    }

    // Alignment patterns
    var coords = spec.align;
    for (var ai = 0; ai < coords.length; ai++) {
      for (var aj = 0; aj < coords.length; aj++) {
        if ((ai === 0 && aj === 0) || (ai === 0 && aj === coords.length - 1) || (ai === coords.length - 1 && aj === 0)) {
          continue;
        }
        var cr = coords[ai];
        var cc = coords[aj];
        for (var ar = -2; ar <= 2; ar++) {
          for (var ac = -2; ac <= 2; ac++) {
            setFunc(cr + ar, cc + ac, Math.max(Math.abs(ar), Math.abs(ac)) !== 1);
          }
        }
      }
    }

    // Reserve format bit cells & dark module
    for (var f = 0; f <= 8; f++) {
      if (f !== 6) {
        setFunc(8, f, false);
        setFunc(f, 8, false);
      }
    }
    for (var f2 = 0; f2 < 8; f2++) {
      setFunc(8, size - 1 - f2, false);
      if (f2 < 7) setFunc(size - 1 - f2, 8, false);
    }
    setFunc(size - 8, 8, true); // Dark module

    // Place data bits
    var codewords = buildCodewords(bytes, spec);
    var bitIdx = 0;
    var totalBits = codewords.length * 8;
    var upward = true;

    for (var right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var vert = 0; vert < size; vert++) {
        var row = upward ? size - 1 - vert : vert;
        for (var j = 0; j < 2; j++) {
          var col = right - j;
          if (!isFunc[row][col]) {
            var dark = false;
            if (bitIdx < totalBits) {
              dark = ((codewords[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1) === 1;
              bitIdx++;
            }
            // Apply Mask 0: (row + col) % 2 === 0
            if ((row + col) % 2 === 0) dark = !dark;
            modules[row][col] = dark;
          }
        }
      }
      upward = !upward;
    }

    // Write Format Information for ECC Level L (01) and Mask 0 (000)
    var fmt = formatBitsForMask(1, 0);
    for (var idx = 0; idx <= 5; idx++) setFunc(8, idx, ((fmt >> (14 - idx)) & 1) === 1);
    setFunc(8, 7, ((fmt >> 8) & 1) === 1);
    setFunc(8, 8, ((fmt >> 7) & 1) === 1);
    setFunc(7, 8, ((fmt >> 6) & 1) === 1);
    for (var idx2 = 9; idx2 < 15; idx2++) setFunc(14 - idx2, 8, ((fmt >> (14 - idx2)) & 1) === 1);

    for (var idx3 = 0; idx3 < 8; idx3++) setFunc(8, size - 1 - idx3, ((fmt >> idx3) & 1) === 1);
    for (var idx4 = 8; idx4 < 15; idx4++) setFunc(size - 15 + idx4, 8, ((fmt >> idx4) & 1) === 1);
    setFunc(size - 8, 8, true);

    return { size: size, modules: modules };
  }

  function renderQrSvg(text, options) {
    var opts = options || {};
    var darkColor = opts.darkColor || "#0a2540";
    var lightColor = opts.lightColor || "#ffffff";
    var margin = typeof opts.margin === "number" ? opts.margin : 3;
    var qr = generateMatrix(text);
    var viewSize = qr.size + margin * 2;
    var paths = [];

    for (var r = 0; r < qr.size; r++) {
      for (var c = 0; c < qr.size; c++) {
        if (qr.modules[r][c]) {
          paths.push("M" + (c + margin) + "," + (r + margin) + "h1v1h-1z");
        }
      }
    }

    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' +
      viewSize +
      " " +
      viewSize +
      '" shape-rendering="crispEdges" role="img" aria-label="Scannable Compliance QR Code">' +
      '<rect width="100%" height="100%" fill="' +
      lightColor +
      '" rx="1.5"/>' +
      '<path d="' +
      paths.join("") +
      '" fill="' +
      darkColor +
      '"/>' +
      "</svg>"
    );
  }

  global.PharmaQR = {
    renderSvg: renderQrSvg,
    generateMatrix: generateMatrix
  };
})(window);
