"""Live test with your AI key: start start.bat, then run  python test_canvas.py  (20+ AI calls)."""
import httpx, canvas
c = httpx.Client(base_url="http://127.0.0.1:8000", timeout=300)
c.cookies.set("space", c.post("/api/spaces", json={"text": "Canvas test"}).json()["id"])
try:
    for n, t in (("a.txt", b"The library opens at 9 AM. The membership fee is 300 rupees."), ("b.txt", b"Library members may borrow 4 books for 14 days.")):
        c.post("/api/quest/upload", files={"file": (n, t)})
    for name in canvas.SECTIONS:
        for kind, q in (("simple", "What is the membership fee?"), ("complex", "What are the library opening time, fee and borrowing rules, and how should a new member start?"),
                        ("insufficient", "What is the library's annual budget?"), ("multi-source", "Summarise the membership fee and borrowing limit.")):
            r = c.post("/api/agents/test", json={"name": name, "text": q}).json()
            a = r.get("answer", "")
            ok = all(canvas.part(a, h) for h in canvas.heads(name)) and "did not provide this section" not in a
            print("PASS" if ok else "FAIL", name, kind, "| sources:", len({s["doc"] for s in r.get("sources", [])}), "" if ok else str(r)[:200])
finally:
    c.delete("/api/spaces")
