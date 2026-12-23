import os, re, subprocess, time

PHYS = os.path.expanduser("~/Physic")
files = [f for f in os.listdir(PHYS) if f.endswith(".html")]

def patch_file(fname):
    fpath = os.path.join(PHYS, fname)
    try:
        with open(fpath, encoding="utf-8") as f:
            h = f.read()
    except Exception:
        return False

    orig = h
    changed = False

    # 1. Mute showDebugInfo function (early return)
    if re.search(r'(function\s+(?:showDebugInfo|_showDebugInfo)\s*\([^)]*\)\s*\{)', h):
        h = re.sub(
            r'(function\s+(?:showDebugInfo|_showDebugInfo)\s*\([^)]*\)\s*\{)',
            r'\1\n    // MUTED: debug box disabled\n    return;',
            h, count=1
        )
        changed = True

    # 2. Mute window.showDebugInfo = function
    if re.search(r'window\.(?:showDebugInfo|_showDebugInfo)\s*=\s*function', h):
        h = re.sub(
            r'(window\.(?:showDebugInfo|_showDebugInfo)\s*=\s*function\s*\([^)]*\)\s*\{)',
            r'\1\n    // MUTED\n    return;',
            h, count=1
        )
        changed = True

    # 3. Comment out setTimeout(showDebugInfo, ...) calls
    h2 = re.sub(
        r'setTimeout\s*\(\s*(?:showDebugInfo|window\.showDebugInfo)\s*,\s*\d+\s*\)',
        '// MUTED: setTimeout debug removed',
        h
    )
    if h2 != h:
        h = h2
        changed = True

    # 4. Mute Health Check function
    if re.search(r'window\._runHealthCheck\s*=\s*function', h):
        h = re.sub(
            r'(window\._runHealthCheck\s*=\s*function\s*\([^)]*\)\s*\{)',
            r'\1\n    // MUTED: health check disabled\n    return;',
            h, count=1
        )
        changed = True

    # 5. Comment out _runHealthCheck() calls
    h2 = re.sub(
        r'(?<!// )(?<!MUTED: )_runHealthCheck\s*\(\s*\)\s*;',
        '// MUTED: _runHealthCheck() call removed\n    // _runHealthCheck();',
        h
    )
    if h2 != h:
        h = h2
        changed = True

    # 6. Health Check button onclick
    h2 = re.sub(
        r'onclick\s*=\s*"\s*_runHealthCheck\s*\(\s*\)\s*;?\s*"',
        'onclick="void(0)" data-muted="health-check"',
        h
    )
    if h2 != h:
        h = h2
        changed = True

    # 7. DEBUG button
    h2 = re.sub(
        r'<button[^>]*id\s*=\s*[\'"]sc-debug-btn[\'"][^>]*>.*?</button>',
        '<!-- MUTED: debug button -->',
        h, flags=re.DOTALL
    )
    if h2 != h:
        h = h2
        changed = True

    # 8. Health Check button
    h2 = re.sub(
        r'<button[^>]*id\s*=\s*[\'"]health-check-btn[\'"][^>]*>.*?</button>',
        '<!-- MUTED: health check button -->',
        h, flags=re.DOTALL
    )
    if h2 != h:
        h = h2
        changed = True

    # 9. debug-info-box creation block
    h2 = re.sub(
        r'(?:const|let|var)?\s*(\w+)\s*=\s*document\.createElement\s*\(\s*[\'"]div[\'"]\s*\)\s*;[\s\S]*?\.id\s*=\s*[\'"]debug-info-box[\'"][\s\S]*?document\.body\.appendChild\s*\(\s*\w+\s*\)\s*;',
        lambda m: '\n'.join('// MUTED: ' + line for line in m.group(0).split('\n')),
        h, count=1
    )
    if h2 != h:
        h = h2
        changed = True

    if changed:
        with open(fpath, "w", encoding="utf-8") as f:
            f.write(h)
        return True
    return False

patched = []
for fname in files:
    if patch_file(fname):
        patched.append(fname)
        print(f"✅ Patched: {fname}")

if not patched:
    print("⚠️ No files patched — debug/health check pattern not found in any file")
else:
    print(f"\nTotal patched: {len(patched)}")

# Verify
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

if patched:
    os.chdir(PHYS)
    subprocess.run(["git", "add"] + patched, check=True)
    subprocess.run(["git", "commit", "-m", "Physics: mute DEBUG INFO box + Health Check (auto-run + button + Ctrl+Shift+H)"], check=True)
    subprocess.run(["git", "push", "origin", "main"], check=True)
    print("🚀 Pushed!")
