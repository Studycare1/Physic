import os, re, subprocess, time

PHYS = os.path.expanduser("~/Physic")

# Find Physics files with DEBUG INFO box
files = [f for f in os.listdir(PHYS) if f.endswith(".html")]
patched = []

for fname in files:
    fpath = os.path.join(PHYS, fname)
    try:
        with open(fpath, encoding="utf-8") as f:
            h = f.read()
    except Exception:
        continue

    if 'DEBUG INFO' not in h and 'debug-info-box' not in h:
        continue

    original = h

    # 1. Comment out the showDebugInfo call or auto-show logic
    # Look for setTimeout(showDebugInfo, ...) or similar
    h = re.sub(
        r'setTimeout\s*\(\s*(?:showDebugInfo|_showDebugInfo|window\.showDebugInfo)\s*,\s*\d+\s*\)',
        '// MUTED: debug info box removed\n    // setTimeout(showDebugInfo, 2000);',
        h
    )

    # 2. Also handle the load listener case
    h = re.sub(
        r'window\.addEventListener\s*\(\s*[\'"]load[\'"]\s*,\s*function\s*\(\)\s*\{\s*setTimeout\s*\(\s*showDebugInfo[^}]*\}\s*\)\s*;?\s*\}\s*\)\s*;',
        '// MUTED: debug info loader removed',
        h
    )

    # 3. Disable showDebugInfo function body itself — wrap with early return
    h = re.sub(
        r'(function\s+showDebugInfo\s*\([^)]*\)\s*\{)',
        r'\1\n    // MUTED: debug box disabled\n    return;',
        h, count=1
    )

    # 4. Also the DEBUG button in Physics — hide it too
    h = re.sub(
        r'<button[^>]*id=["\']debug-btn["\'][^>]*>.*?</button>',
        '<!-- MUTED: debug button removed -->',
        h, flags=re.DOTALL
    )

    # 5. Also look for `if (localStorage.getItem('studycare_chem_debug') !== '1') return;` pattern and replace with 'always return'
    h = re.sub(
        r'if\s*\(\s*localStorage\.getItem\s*\(\s*[\'"]studycare_chem_debug[\'"]\s*\)\s*!==\s*[\'"]1[\'"]\s*\)\s*return\s*;',
        'if (true) return; // MUTED: debug box always off',
        h
    )
    h = re.sub(
        r'if\s*\(\s*localStorage\.getItem\s*\(\s*[\'"]studycare_physics_debug[\'"]\s*\)\s*!==\s*[\'"]1[\'"]\s*\)\s*return\s*;',
        'if (true) return; // MUTED: debug box always off',
        h
    )

    # 6. Also — hide the entire debug box creation — replace `document.body.appendChild(box)` inside debug context
    # Too risky; the above should be enough.

    if h != original:
        with open(fpath, "w", encoding="utf-8") as f:
            f.write(h)
        patched.append(fname)
        print(f"✅ Patched: {fname}")
    else:
        print(f"⏩ No change: {fname}")

print(f"\nTotal patched: {len(patched)}")
print("Files:", patched)

# Verify all patched files
all_ok = True
for fname in patched:
    fpath = os.path.join(PHYS, fname)
    with open(fpath, encoding="utf-8") as f:
        h = f.read()
    scripts = re.findall(r'<script(?:\s[^>]*)?>([\s\S]*?)</script>', h)
    for i, s in enumerate(scripts):
        if len(s.strip()) < 30: continue
        tmp = os.path.join(PHYS, "_s.js")
        with open(tmp, "w", encoding="utf-8") as f: f.write(s)
        r = subprocess.run(["node", "--check", tmp], capture_output=True, text=True)
        os.remove(tmp)
        if r.returncode != 0:
            print(f"❌ {fname} block #{i} error: {r.stderr[:300]}")
            all_ok = False

if not all_ok:
    print("⚠️ Syntax error — not committing")
    raise SystemExit(1)
print("✅ ALL scripts OK")

os.chdir(PHYS)
subprocess.run(["git", "add"] + patched, check=True)
subprocess.run(["git", "commit", "-m", "Physics: mute debug info box (hide on load)"], check=True)
subprocess.run(["git", "push", "origin", "main"], check=True)
print("🚀 Pushed!")
