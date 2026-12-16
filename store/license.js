/* license.js - \u0628\u0648\u0627\u0628\u0629 \u062a\u0641\u0639\u064a\u0644 \u00ab\u0635\u0646\u062f\u0648\u0642\u00bb \u0644\u0623\u064a \u0628\u0631\u0646\u0627\u0645\u062c \u0635\u0641\u062d\u0629 \u0648\u0627\u062d\u062f\u0629 (HTML).
 *
 * \u0628\u064a\u0634\u062a\u063a\u0644 \u0623\u0648\u0641\u0644\u0627\u064a\u0646 \u0628\u0627\u0644\u0643\u0627\u0645\u0644\u060c \u0645\u0646 \u063a\u064a\u0631 \u0625\u0646\u062a\u0631\u0646\u062a \u0648\u0645\u0646 \u063a\u064a\u0631 \u0623\u064a \u0645\u0643\u062a\u0628\u0629.
 * \u0627\u0644\u062a\u062d\u0642\u0642 \u062a\u0648\u0642\u064a\u0639 Ed25519 \u0628\u0645\u0641\u062a\u0627\u062d \u0639\u0627\u0645 \u0645\u062f\u0645\u062c\u060c \u0646\u0641\u0633 \u0646\u0638\u0627\u0645 license.py \u0628\u0627\u0644\u0638\u0628\u0637\u060c
 * \u0641\u0623\u064a \u0643\u0648\u062f \u0628\u064a\u0637\u0644\u0639 \u0645\u0646 \u0627\u0644\u0645\u0648\u0644\u0651\u062f \u0628\u064a\u0634\u062a\u063a\u0644 \u0647\u0646\u0627 \u0628\u0631\u0636\u0647.
 *
 * \u0627\u0644\u062a\u0631\u0643\u064a\u0628 (\u0628\u064a\u0639\u0645\u0644\u0647\u0627 install_license.py \u0644\u0648\u062d\u062f\u0647):
 *   1) \u062d\u0637 \u0627\u0644\u0645\u0644\u0641 \u062f\u0647 \u062c\u0646\u0628 \u0635\u0641\u062d\u0629 \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062c.
 *   2) \u063a\u064a\u0651\u0631 PROGRAM \u0644\u0643\u0648\u062f \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062c (P01 .. P25).
 *   3) \u062d\u0637 \u0641\u064a \u0623\u0648\u0644 <head> \u0641\u064a \u0627\u0644\u0635\u0641\u062d\u0629:  <script src="license.js"></script>
 */
(function (root) {
  "use strict";

  var PROGRAM = "P01";
  var PROGRAM_NAME = "";
  var PUBKEY_HEX = "1fa59c681e27e581dca25e542ed9a345ff16388e4fb1a601ed9c62420694e3f8";

  // ===== SHA-512 =====
  var K = [
    0x428a2f98d728ae22n,
    0x7137449123ef65cdn,
    0xb5c0fbcfec4d3b2fn,
    0xe9b5dba58189dbbcn,
    0x3956c25bf348b538n,
    0x59f111f1b605d019n,
    0x923f82a4af194f9bn,
    0xab1c5ed5da6d8118n,
    0xd807aa98a3030242n,
    0x12835b0145706fben,
    0x243185be4ee4b28cn,
    0x550c7dc3d5ffb4e2n,
    0x72be5d74f27b896fn,
    0x80deb1fe3b1696b1n,
    0x9bdc06a725c71235n,
    0xc19bf174cf692694n,
    0xe49b69c19ef14ad2n,
    0xefbe4786384f25e3n,
    0x0fc19dc68b8cd5b5n,
    0x240ca1cc77ac9c65n,
    0x2de92c6f592b0275n,
    0x4a7484aa6ea6e483n,
    0x5cb0a9dcbd41fbd4n,
    0x76f988da831153b5n,
    0x983e5152ee66dfabn,
    0xa831c66d2db43210n,
    0xb00327c898fb213fn,
    0xbf597fc7beef0ee4n,
    0xc6e00bf33da88fc2n,
    0xd5a79147930aa725n,
    0x06ca6351e003826fn,
    0x142929670a0e6e70n,
    0x27b70a8546d22ffcn,
    0x2e1b21385c26c926n,
    0x4d2c6dfc5ac42aedn,
    0x53380d139d95b3dfn,
    0x650a73548baf63den,
    0x766a0abb3c77b2a8n,
    0x81c2c92e47edaee6n,
    0x92722c851482353bn,
    0xa2bfe8a14cf10364n,
    0xa81a664bbc423001n,
    0xc24b8b70d0f89791n,
    0xc76c51a30654be30n,
    0xd192e819d6ef5218n,
    0xd69906245565a910n,
    0xf40e35855771202an,
    0x106aa07032bbd1b8n,
    0x19a4c116b8d2d0c8n,
    0x1e376c085141ab53n,
    0x2748774cdf8eeb99n,
    0x34b0bcb5e19b48a8n,
    0x391c0cb3c5c95a63n,
    0x4ed8aa4ae3418acbn,
    0x5b9cca4f7763e373n,
    0x682e6ff3d6b2b8a3n,
    0x748f82ee5defb2fcn,
    0x78a5636f43172f60n,
    0x84c87814a1f0ab72n,
    0x8cc702081a6439ecn,
    0x90befffa23631e28n,
    0xa4506cebde82bde9n,
    0xbef9a3f7b2c67915n,
    0xc67178f2e372532bn,
    0xca273eceea26619cn,
    0xd186b8c721c0c207n,
    0xeada7dd6cde0eb1en,
    0xf57d4f7fee6ed178n,
    0x06f067aa72176fban,
    0x0a637dc5a2c898a6n,
    0x113f9804bef90daen,
    0x1b710b35131c471bn,
    0x28db77f523047d84n,
    0x32caab7b40c72493n,
    0x3c9ebe0a15c9bebcn,
    0x431d67c49c100d4cn,
    0x4cc5d4becb3e42b6n,
    0x597f299cfc657e2an,
    0x5fcb6fab3ad6faecn,
    0x6c44198c4a475817n
  ];
  var H0 = [0x6a09e667f3bcc908n, 0xbb67ae8584caa73bn, 0x3c6ef372fe94f82bn, 0xa54ff53a5f1d36f1n, 0x510e527fade682d1n, 0x9b05688c2b3e6c1fn, 0x1f83d9abfb41bd6bn, 0x5be0cd19137e2179n];
  var M64 = (1n << 64n) - 1n;

  function rotr(x, n) {
    var b = BigInt(n);
    return ((x >> b) | (x << (64n - b))) & M64;
  }

  function sha512(bytes) {
    var l = bytes.length;
    var total = Math.ceil((l + 17) / 128) * 128;
    var buf = new Uint8Array(total);
    buf.set(bytes);
    buf[l] = 0x80;
    var bits = BigInt(l) * 8n;
    for (var i = 0; i < 16; i++) {
      buf[total - 1 - i] = Number(bits & 255n);
      bits >>= 8n;
    }
    var H = H0.slice();
    var w = new Array(80);
    for (var off = 0; off < total; off += 128) {
      for (i = 0; i < 16; i++) {
        var v = 0n;
        for (var j = 0; j < 8; j++) v = (v << 8n) | BigInt(buf[off + i * 8 + j]);
        w[i] = v;
      }
      for (i = 16; i < 80; i++) {
        var s0 = rotr(w[i - 15], 1) ^ rotr(w[i - 15], 8) ^ (w[i - 15] >> 7n);
        var s1 = rotr(w[i - 2], 19) ^ rotr(w[i - 2], 61) ^ (w[i - 2] >> 6n);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) & M64;
      }
      var a = H[0], b = H[1], c = H[2], d = H[3],
          e = H[4], f = H[5], g = H[6], h = H[7];
      for (i = 0; i < 80; i++) {
        var S1 = rotr(e, 14) ^ rotr(e, 18) ^ rotr(e, 41);
        var ch = (e & f) ^ ((~e & M64) & g);
        var t1 = (h + S1 + ch + K[i] + w[i]) & M64;
        var S0 = rotr(a, 28) ^ rotr(a, 34) ^ rotr(a, 39);
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var t2 = (S0 + maj) & M64;
        h = g; g = f; f = e; e = (d + t1) & M64;
        d = c; c = b; b = a; a = (t1 + t2) & M64;
      }
      H[0] = (H[0] + a) & M64; H[1] = (H[1] + b) & M64;
      H[2] = (H[2] + c) & M64; H[3] = (H[3] + d) & M64;
      H[4] = (H[4] + e) & M64; H[5] = (H[5] + f) & M64;
      H[6] = (H[6] + g) & M64; H[7] = (H[7] + h) & M64;
    }
    var out = new Uint8Array(64);
    for (i = 0; i < 8; i++) {
      var x = H[i];
      for (var k = 7; k >= 0; k--) {
        out[i * 8 + k] = Number(x & 255n);
        x >>= 8n;
      }
    }
    return out;
  }

  // ===== Ed25519 (\u062a\u062d\u0642\u0642 \u0641\u0642\u0637) =====
  var P = (1n << 255n) - 19n;
  var L = (1n << 252n) + 27742317777372353535851937790883648493n;
  var MASK = (1n << 255n) - 1n;

  function mod(a) { var r = a % P; return r < 0n ? r + P : r; }
  function powmod(b, e) {
    var r = 1n; b = mod(b);
    while (e > 0n) {
      if (e & 1n) r = r * b % P;
      b = b * b % P;
      e >>= 1n;
    }
    return r;
  }
  function inv(a) { return powmod(a, P - 2n); }
  var D = mod(-121665n * inv(121666n));
  var SQ = powmod(2n, (P - 1n) / 4n);

  function recoverX(y, sign) {
    if (y >= P) return null;
    var x2 = mod((y * y - 1n) * inv(D * y * y + 1n));
    if (x2 === 0n) return sign ? null : 0n;
    var x = powmod(x2, (P + 3n) / 8n);
    if (mod(x * x - x2) !== 0n) x = mod(x * SQ);
    if (mod(x * x - x2) !== 0n) return null;
    if (Number(x & 1n) !== sign) x = P - x;
    return x;
  }

  var GY = mod(4n * inv(5n));
  var GX = recoverX(GY, 0);
  var G = [GX, GY, 1n, mod(GX * GY)];
  var IDENT = [0n, 1n, 1n, 0n];

  function padd(p, q) {
    var A = mod((p[1] - p[0]) * (q[1] - q[0]));
    var B = mod((p[1] + p[0]) * (q[1] + q[0]));
    var C = mod(2n * p[3] * q[3] * D);
    var Dd = mod(2n * p[2] * q[2]);
    var E = mod(B - A), F = mod(Dd - C), Gg = mod(Dd + C), H = mod(B + A);
    return [mod(E * F), mod(Gg * H), mod(F * Gg), mod(E * H)];
  }
  function pmul(s, p) {
    var q = IDENT;
    while (s > 0n) {
      if (s & 1n) q = padd(q, p);
      p = padd(p, p);
      s >>= 1n;
    }
    return q;
  }
  function compress(p) {
    var z = inv(p[2]);
    var x = mod(p[0] * z), y = mod(p[1] * z);
    var v = y | ((x & 1n) << 255n);
    var out = new Uint8Array(32);
    for (var i = 0; i < 32; i++) { out[i] = Number(v & 255n); v >>= 8n; }
    return out;
  }
  function decompress(bytes) {
    var v = 0n;
    for (var i = 31; i >= 0; i--) v = (v << 8n) | BigInt(bytes[i]);
    var sign = Number(v >> 255n);
    var y = v & MASK;
    var x = recoverX(y, sign);
    if (x === null) return null;
    return [x, y, 1n, mod(x * y)];
  }
  function bytesEq(a, b) {
    if (a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
  }
  function leBig(bytes) {
    var v = 0n;
    for (var i = bytes.length - 1; i >= 0; i--) v = (v << 8n) | BigInt(bytes[i]);
    return v;
  }
  function concat() {
    var n = 0, i;
    for (i = 0; i < arguments.length; i++) n += arguments[i].length;
    var out = new Uint8Array(n), o = 0;
    for (i = 0; i < arguments.length; i++) { out.set(arguments[i], o); o += arguments[i].length; }
    return out;
  }
  function hexToBytes(hex) {
    var out = new Uint8Array(hex.length / 2);
    for (var i = 0; i < out.length; i++) out[i] = parseInt(hex.substr(i * 2, 2), 16);
    return out;
  }
  function strBytes(s) {
    var out = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) out[i] = s.charCodeAt(i) & 255;
    return out;
  }

  function verify(pub, msg, sig) {
    if (sig.length !== 64 || pub.length !== 32) return false;
    var R = decompress(sig.subarray(0, 32));
    var A = decompress(pub);
    if (!R || !A) return false;
    var S = leBig(sig.subarray(32));
    if (S >= L) return false;
    var k = leBig(sha512(concat(sig.subarray(0, 32), pub, msg))) % L;
    return bytesEq(compress(pmul(S, G)), compress(padd(R, pmul(k, A))));
  }

  // ===== \u0641\u0643 \u0627\u0644\u0643\u0648\u062f =====
  var ALNUM = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  var B32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  var PREFIX = "SBXLIC1";

  function normalize(code) {
    if (!code) return "";
    var up = String(code).toUpperCase(), out = "";
    for (var i = 0; i < up.length; i++) if (ALNUM.indexOf(up.charAt(i)) >= 0) out += up.charAt(i);
    return out;
  }
  function b32decode(s) {
    var bits = 0, value = 0, out = [];
    for (var i = 0; i < s.length; i++) {
      var idx = B32.indexOf(s.charAt(i));
      if (idx < 0) return null;
      value = (value << 5) | idx;
      bits += 5;
      if (bits >= 8) {
        bits -= 8;
        out.push((value >> bits) & 255);
      }
    }
    return new Uint8Array(out);
  }

  function check(code, program) {
    program = (program || PROGRAM || "").toUpperCase();
    var s = normalize(code);
    if (!s) return { ok: false, why: "\u0645\u0641\u064a\u0634 \u0643\u0648\u062f." };
    if (s.slice(0, 3) !== "SBX") return { ok: false, why: "\u062f\u0647 \u0645\u0634 \u0643\u0648\u062f \u0635\u0646\u062f\u0648\u0642." };
    var tag = s.slice(3, 6), body = s.slice(6);
    if (!(tag === "ALL") && (tag.length !== 3 || tag.charAt(0) !== "P" || isNaN(Number(tag.slice(1))))) {
      return { ok: false, why: "\u0627\u0644\u0643\u0648\u062f \u0641\u064a\u0647 \u063a\u0644\u0637." };
    }
    if (program && tag !== program && tag !== "ALL") return { ok: false, why: "\u0627\u0644\u0643\u0648\u062f \u062f\u0647 \u0644\u0628\u0631\u0646\u0627\u0645\u062c \u062a\u0627\u0646\u064a." };
    var raw = b32decode(body);
    if (!raw || raw.length !== 73) return { ok: false, why: "\u0627\u0644\u0643\u0648\u062f \u0646\u0627\u0642\u0635 \u0623\u0648 \u0645\u062a\u0644\u0627\u0639\u0628 \u0641\u064a\u0647." };
    var msg = concat(strBytes(PREFIX), strBytes(tag), raw.subarray(0, 9));
    var good = verify(hexToBytes(PUBKEY_HEX), msg, raw.subarray(9));
    return good ? { ok: true, why: "" } : { ok: false, why: "\u0627\u0644\u0643\u0648\u062f \u0645\u0634 \u0635\u062d." };
  }

  var API = {
    version: "1.0",
    program: PROGRAM,
    sha512: sha512,
    verify: verify,
    check: check,
    normalize: normalize,
    hexToBytes: hexToBytes
  };

  if (typeof module !== "undefined" && module.exports) module.exports = API;
  if (root) root.SandouqLicense = API;
})(typeof globalThis !== "undefined" ? globalThis : this);
