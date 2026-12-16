/* license-key-for-site.js
 * يولّد ملف license.key من الكود، لصفحة الموقع.
 * الملف اللي بيطلع منه هو نفسه اللي البرامج بتقراه (نص عادي فيه الكود).
 *
 * الاستخدام في صفحة الموقع:
 *   <script src="license.js"></script>            <!-- للتحقق من الكود -->
 *   <script src="license-key-for-site.js"></script>
 *
 *   var res = SandouqLicense.check(code, "");     // "" = اقبل أي كود صالح (ALL أو برنامج واحد)
 *   if (!res.ok) { alert(res.why); return; }
 *   SandouqKeyFile.downloadKey(code);             // ينزّل license.key
 */
(function (root) {
  "use strict";

  function normalize(code) {
    return String(code || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  }

  // نص ملف license.key بالظبط
  function keyFileText(code) {
    var s = normalize(code);
    if (s.length < 10 || s.slice(0, 3) !== "SBX") throw new Error("الكود مش صحيح");
    var tag = s.slice(3, 6);
    var body = s.slice(6).replace(/(.{5})(?=.)/g, "$1-");
    return "SBX-" + tag + "-" + body + "\n";
  }

  // ينزّل الملف على جهاز المشتري
  function downloadKey(code, filename) {
    var text = keyFileText(code);
    var blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename || "license.key";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1500);
  }

  root.SandouqKeyFile = { keyFileText: keyFileText, downloadKey: downloadKey, normalize: normalize };
})(typeof window !== "undefined" ? window : globalThis);
