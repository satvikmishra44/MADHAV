import asyncio
import json
import time
import httpx

URL = "http://127.0.0.1:8000/query/stream"

PAYLOAD = {
    "query": "mujhe dharma aur karma ka antar samjhao",
    "history": [],
    "top_k": 5
}

async def measure_ttft():
    timeout = httpx.Timeout(connect=10.0, read=60.0, write=10.0, pool=10.0)

    async with httpx.AsyncClient(timeout=timeout) as client:
        started_at = time.perf_counter()
        first_chunk_at = None
        first_text = None
        full_text = []

        async with client.stream(
            "POST",
            URL,
            headers={
                "Content-Type": "application/json",
                "Accept": "text/event-stream",
            },
            json=PAYLOAD,
        ) as response:
            status_code = response.status_code

            async for line in response.aiter_lines():
                if not line or not line.startswith("data: "):
                    continue

                raw = line[6:].strip()

                try:
                    payload = json.loads(raw)
                except json.JSONDecodeError:
                    continue

                if payload.get("type") == "chunk":
                    text = payload.get("text", "")
                    if text:
                        if first_chunk_at is None:
                            first_chunk_at = time.perf_counter()
                            first_text = text
                        full_text.append(text)

                elif payload.get("type") == "done":
                    break

        ended_at = time.perf_counter()

    ttft_ms = None if first_chunk_at is None else (first_chunk_at - started_at) * 1000
    total_ms = (ended_at - started_at) * 1000

    print({
        "status_code": status_code,
        "ttft_ms": round(ttft_ms, 2) if ttft_ms is not None else None,
        "total_ms": round(total_ms, 2),
        "first_text": first_text,
        "response_chars": len("".join(full_text)),
    })

if __name__ == "__main__":
    asyncio.run(measure_ttft())