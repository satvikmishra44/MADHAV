import asyncio
import json
import time
import statistics
import httpx

URL = "http://127.0.0.1:8000/query/stream"

BASE_PAYLOAD = {
    "query": "mujhe dharma aur karma ka antar samjhao",
    "history": [],
    "top_k": 5
}

CONCURRENCY = 10
TOTAL_REQUESTS = 10

def percentile(sorted_values, p):
    if not sorted_values:
        return None
    if len(sorted_values) == 1:
        return sorted_values[0]
    k = (len(sorted_values) - 1) * (p / 100)
    f = int(k)
    c = min(f + 1, len(sorted_values) - 1)
    if f == c:
        return sorted_values[f]
    d0 = sorted_values[f] * (c - k)
    d1 = sorted_values[c] * (k - f)
    return d0 + d1

async def one_request(client, idx, semaphore):
    async with semaphore:
        payload = dict(BASE_PAYLOAD)
        payload["query"] = f"{BASE_PAYLOAD['query']} [{idx}]"

        started_at = time.perf_counter()
        first_chunk_at = None
        ended_at = None
        status_code = None
        chars = 0
        error = None

        try:
            async with client.stream(
                "POST",
                URL,
                headers={
                    "Content-Type": "application/json",
                    "Accept": "text/event-stream",
                },
                json=payload,
            ) as response:
                status_code = response.status_code

                async for line in response.aiter_lines():
                    if not line or not line.startswith("data: "):
                        continue

                    raw = line[6:].strip()

                    try:
                        event = json.loads(raw)
                    except json.JSONDecodeError:
                        continue

                    if event.get("type") == "chunk":
                        text = event.get("text", "")
                        if text:
                            chars += len(text)
                            if first_chunk_at is None:
                                first_chunk_at = time.perf_counter()

                    elif event.get("type") == "done":
                        break

            ended_at = time.perf_counter()

        except Exception as e:
            ended_at = time.perf_counter()
            error = str(e)

        return {
            "id": idx,
            "status_code": status_code,
            "ttft_ms": None if first_chunk_at is None else (first_chunk_at - started_at) * 1000,
            "total_ms": None if ended_at is None else (ended_at - started_at) * 1000,
            "chars": chars,
            "error": error,
        }

async def main():
    timeout = httpx.Timeout(connect=10.0, read=120.0, write=10.0, pool=30.0)
    limits = httpx.Limits(max_keepalive_connections=100, max_connections=100)
    semaphore = asyncio.Semaphore(CONCURRENCY)

    async with httpx.AsyncClient(timeout=timeout, limits=limits) as client:
        tasks = [one_request(client, i + 1, semaphore) for i in range(TOTAL_REQUESTS)]
        results = await asyncio.gather(*tasks)

    ok = [r for r in results if r["ttft_ms"] is not None and not r["error"]]
    failed = [r for r in results if r["error"] or r["ttft_ms"] is None]

    ttfts = sorted(r["ttft_ms"] for r in ok)
    totals = sorted(r["total_ms"] for r in ok)

    summary = {
        "total_requests": TOTAL_REQUESTS,
        "concurrency": CONCURRENCY,
        "success": len(ok),
        "failed": len(failed),
        "ttft_ms_min": round(min(ttfts), 2) if ttfts else None,
        "ttft_ms_p50": round(percentile(ttfts, 50), 2) if ttfts else None,
        "ttft_ms_p95": round(percentile(ttfts, 95), 2) if ttfts else None,
        "ttft_ms_max": round(max(ttfts), 2) if ttfts else None,
        "total_ms_p50": round(percentile(totals, 50), 2) if totals else None,
        "total_ms_p95": round(percentile(totals, 95), 2) if totals else None,
    }

    print("\nSUMMARY")
    print(summary)

    print("\nPER REQUEST")
    for r in results:
        print({
            "id": r["id"],
            "status_code": r["status_code"],
            "ttft_ms": round(r["ttft_ms"], 2) if r["ttft_ms"] is not None else None,
            "total_ms": round(r["total_ms"], 2) if r["total_ms"] is not None else None,
            "chars": r["chars"],
            "error": r["error"],
        })

if __name__ == "__main__":
    asyncio.run(main())