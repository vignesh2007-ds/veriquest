"""Tests the running app and prints PASS or FAIL. Start start.bat first."""
import httpx

c = httpx.Client(base_url="http://127.0.0.1:8000", timeout=180)
bad = []

def check(name, fn):
    try:
        fn(); print("PASS ", name)
    except Exception as e:
        bad.append(name); print("FAIL ", name, "->", str(e)[:250] or type(e).__name__)

def ok(r):
    if r.status_code != 200: raise Exception(f"{r.status_code} {r.text[:200]}")
    return r

def need(cond, why):
    if not cond: raise Exception(why)

def pages(): ok(c.get("/")); ok(c.get("/quest"))
def upload():
    ok(c.post("/api/quest/upload", files={"file": ("selftest.txt", b"The library opens at 9 AM. The membership fee is 300 rupees.")}, data={"world": "Test"}))
def chat():
    t = ok(c.post("/api/chat/stream", json={"text": "Say hello in one short line"})).text
    need(t and "not connected" not in t and "[No full reply" not in t, t)
def cited():
    r = ok(c.get("/api/quest/ask", params={"query": "What is the membership fee?"})).json()
    need(r["hits"], "no evidence found")
    need("300" in r["answer"] and "[S" in r["answer"], r["answer"])
def research():
    r = ok(c.get("/api/quest/research", params={"query": "library opening time and membership fee"})).json()
    need(r["hits"] and "No AI key" not in r["report"], r["report"])

try:
    c.get("/")
except httpx.HTTPError:
    raise SystemExit("The app is not running. Start start.bat, then run this again.")
space = ok(c.post("/api/spaces", json={"text": "Self test"})).json()["id"]
c.cookies.set("space", space)
try:
    for name, fn in [("Pages load", pages), ("Upload", upload), ("Chat reply", chat), ("Cited answer", cited), ("Deep research", research)]:
        check(name, fn)
finally:
    if c.delete("/api/spaces").status_code != 200:
        print("Note: delete the 'Self test' space yourself (update app.py).")
print("All passed." if not bad else f"{len(bad)} failed: {', '.join(bad)}")
