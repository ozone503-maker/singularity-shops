/* Welcome video card. Shows once art/welcome.mp4 exists. Settings ride on the script tag:
   data-name, data-greeting, data-portrait. */
(function () {
  var me = document.currentScript; if (!me) return;
  var name = me.dataset.name, greet = me.dataset.greeting, pic = me.dataset.portrait;
  var vid = "art/welcome.mp4", poster = "art/welcome-poster.jpg";
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }
  function play() {
    var o = el("div", "hv"), v = el("video"), x = el("button", "", "Close");
    v.src = vid; v.poster = poster; v.controls = true; v.autoplay = true; v.playsInline = true; v.setAttribute("playsinline", "");
    function close() { v.pause(); o.remove(); }
    x.onclick = close; o.onclick = function (e) { if (e.target === o) close(); }; v.onended = close;
    o.appendChild(v); o.appendChild(x); document.body.appendChild(o);
  }
  function go() {
    fetch(vid, { method: "HEAD" }).then(function (r) {
      if (!r.ok) return;
      var s = el("style");
      s.textContent = ".hc{display:flex;gap:16px;align-items:center;max-width:720px;margin:18px auto;padding:14px 16px;background:rgba(10,8,6,.72);" +
        "border:1px solid rgba(239,231,214,.22);border-radius:14px;color:#EFE7D6;font-family:system-ui,sans-serif;text-align:left;position:relative;z-index:5}" +
        ".hc img{width:84px;height:112px;object-fit:cover;border-radius:10px;flex:none}.hc b{display:block;font-size:1.05rem}" +
        ".hc q{display:block;margin:4px 0 10px;line-height:1.4}.hc button{font:700 .95rem system-ui;padding:9px 16px;border-radius:999px;border:0;background:#F2C230;color:#14100E;cursor:pointer}" +
        ".hv{position:fixed;inset:0;background:rgba(0,0,0,.88);display:flex;align-items:center;justify-content:center;z-index:2000}" +
        ".hv video{height:min(88vh,160vw);aspect-ratio:9/16;max-width:94vw;border-radius:14px;background:#000}" +
        ".hv button{position:absolute;top:14px;right:14px;font:700 1rem system-ui;padding:10px 14px;border-radius:999px;border:0;background:#EFE7D6;color:#14100E}";
      document.head.appendChild(s);
      var c = el("aside", "hc"); if (pic) { var i = new Image(); i.src = pic; i.alt = name; c.appendChild(i); }
      var t = el("div"); t.appendChild(el("b", "", name)); t.appendChild(el("q", "", greet));
      var b = el("button", "", "Watch hello"); b.onclick = play; t.appendChild(b); c.appendChild(t);
      var h = document.querySelector("h1"); var blk = h && (h.closest("header, section") || h);
      if (blk) blk.insertAdjacentElement("afterend", c); else document.body.insertBefore(c, document.body.firstChild);
    }).catch(function () {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();
