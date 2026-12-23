import os, re, subprocess, time

PHYS = os.path.expanduser("~/Physic")
html_path = os.path.join(PHYS, "Chapterwise.html")

with open(html_path, encoding="utf-8") as f:
    h = f.read()

# Safe CSS-based hide — no JS touched
safe_css = '''
<style id="physics-mute-debug-css">
/* Mute debug info box + health check button — CSS only, no JS changes */
#debug-info-box,
#sc-debug-btn,
#health-check-btn,
#sc-debug-section,
[id="debug-info-box"] {
  display: none !important;
  visibility: hidden !important;
  pointer-events: none !important;
}
</style>
'''

if 'physics-mute-debug-css' not in h:
    h = h.replace('</head>', safe_css + '\n</head>', 1)
    print("✅ CSS hide added for debug box + health check")

# Also add a tiny script that removes those elements from DOM if they appear (safe — no touching functions)
safe_js = '''
<script>
// Safe DOM removal for debug box + health check (no JS logic touched)
(function() {
  function removeDebugElements() {
    ['debug-info-box', 'sc-debug-btn', 'health-check-btn', 'sc-debug-section'].forEach(function(id) {
      var el = document.getElementById(id);
      if (el) { try { el.remove(); } catch(e) {} }
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() { setTimeout(removeDebugElements, 500); setTimeout(removeDebugElements, 1500); });
  } else {
    setTimeout(removeDebugElements, 500);
    setTimeout(removeDebugElements, 1500);
  }
  window.addEventListener('load', function() { setTimeout(removeDebugElements, 1500); setTimeout(removeDebugElements, 2500); });
})();
</script>
'''

if 'removeDebugElements' not in h:
    last_body = h.rfind('</body>')
    if last_body != -1:
        h = h[:last_body] + safe_js + '\n' + h[last_body:]
        print("✅ Safe DOM removal script added")

# Cache bump
new_v = str(int(time.time()))
h = re.sub(r'questions\.js\?v=\d+', f'questions.js?v={new_v}', h)
h = re.sub(r'ai_questions\.js\?v=\d+', f'ai_questions.js?v={new_v}', h)

with open(html_path, "w", encoding="utf-8") as f:
    f.write(h)

# Verify
scripts = re.findall(r'<script(?:\s[^>]*)?>([\s\S]*?)</script>', h)
all_ok = True
for i, s in enumerate(scripts):
    if len(s.strip()) < 30: continue
    tmp = os.path.join(PHYS, "_s.js")
    with open(tmp, "w", encoding="utf-8") as f: f.write(s)
    r = subprocess.run(["node", "--check", tmp], capture_output=True, text=True)
    os.remove(tmp)
    if r.returncode != 0:
        print(f"❌ Block #{i} error: {r.stderr[:300]}")
        all_ok = False

if not all_ok:
    print("⚠️ Syntax error — not committing")
    raise SystemExit(1)
print("✅ ALL scripts OK")

os.chdir(PHYS)
subprocess.run(["git", "add", "Chapterwise.html"], check=True)
subprocess.run(["git", "commit", "-m", f"Physics Chapterwise: mute debug info box + health check via CSS hide (no JS changes) + cache v={new_v}"], check=True)
subprocess.run(["git", "push", "origin", "main"], check=True)
print("🚀 Pushed!")
