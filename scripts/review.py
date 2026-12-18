#!/usr/bin/env python3
"""Editorial review for Phase 3 candidates.

Approved records move a candidate into the public digest. The scheduled workflow may
auto-approve new candidates when the owner has enabled that mode.
"""
from __future__ import annotations

import argparse
import json
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "src" / "data"


def now() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat()


def load(name: str, default: Any) -> Any:
    path = DATA / name
    if not path.exists():
        return default
    return json.loads(path.read_text(encoding="utf-8"))


def save(name: str, value: Any) -> None:
    (DATA / name).write_text(json.dumps(value, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def refresh_outputs() -> None:
    approved = load("phase3_approved.json", {"generated_at": now(), "count": 0, "items": []})
    candidates = load("phase3_candidates.json", {"generated_at": now(), "count": 0, "items": []})
    queue = load("phase3_review_queue.json", {"generated_at": now(), "count": 0, "items": []})
    digest = {
        "generated_at": now(),
        "count": len(approved.get("items", [])),
        "items": approved.get("items", []),
    }
    save("phase3_approved.json", approved)
    save("phase3_digest.json", digest)
    save("phase3_review_queue.json", {
        "generated_at": queue.get("generated_at", now()),
        "run_id": queue.get("run_id", ""),
        "count": len(queue.get("items", [])),
        "items": queue.get("items", []),
        "errors": queue.get("errors", []),
    })


def main() -> int:
    parser = argparse.ArgumentParser()
    sub = parser.add_subparsers(dest="command", required=True)

    sub.add_parser("list", help="List the review queue")

    approve_all = sub.add_parser("approve-all", help="Approve every pending candidate")
    approve_all.add_argument("--note", default="Auto-approved by scheduled workflow")
    approve_all.add_argument("--reviewer", default="auto-pipeline")

    approve = sub.add_parser("approve", help="Approve a candidate into the public digest")
    approve.add_argument("candidate_id")
    approve.add_argument("--note", default="")
    approve.add_argument("--reviewer", default="owner")

    reject = sub.add_parser("reject", help="Remove a candidate from the review queue")
    reject.add_argument("candidate_id")
    reject.add_argument("--note", default="")
    reject.add_argument("--reviewer", default="owner")

    args = parser.parse_args()

    if args.command == "list":
        queue = load("phase3_review_queue.json", {"items": []})
        items = queue.get("items", [])
        print(f"Review queue: {len(items)}")
        for item in items:
            print(f"{item.get('id', '?')} | {item.get('review_status', 'pending')} | {item.get('title', '')[:120]}")
        return 0

    if args.command == "approve-all":
        approved = load("phase3_approved.json", {"generated_at": now(), "count": 0, "items": []})
        approved_items = approved.get("items")
        if not isinstance(approved_items, list):
            approved_items = []
        approved_ids = {item.get("id") for item in approved_items if isinstance(item, dict)}

        queue = load("phase3_review_queue.json", {"items": []})
        queue_items = queue.get("items", [])
        pending = [
            item for item in queue_items
            if isinstance(item, dict) and item.get("id") not in approved_ids and item.get("review_status") == "pending"
        ]

        for match in pending:
            approved_item = dict(match)
            approved_item["review_status"] = "approved"
            approved_item["reviewed_at"] = now()
            approved_item["reviewed_by"] = args.reviewer
            approved_item["review_note"] = args.note
            approved_items.append(approved_item)
            approved_ids.add(approved_item["id"])

        if pending:
            approved["count"] = len(approved_items)
            approved["items"] = approved_items
            save("phase3_approved.json", approved)

            candidates = load("phase3_candidates.json", {"items": []})
            candidate_items = candidates.get("items", [])
            candidates["items"] = [item for item in candidate_items if item.get("id") not in approved_ids]
            candidates["count"] = len(candidates["items"])
            save("phase3_candidates.json", candidates)

            queue["items"] = [item for item in queue_items if item.get("id") not in approved_ids]
            queue["count"] = len(queue["items"])
            save("phase3_review_queue.json", queue)

        refresh_outputs()
        print(f"Auto-approved: {len(pending)}")
        print(f"Approved total: {approved.get('count', 0)} | Queue: {len(queue.get('items', []))}")
        return 0

    candidates = load("phase3_candidates.json", {"items": []})
    items = candidates.get("items", [])
    match = next((item for item in items if item.get("id") == args.candidate_id), None)
    if match is None:
        print(f"Candidate not found: {args.candidate_id}", file=__import__("sys").stderr)
        return 1

    match["review_status"] = "approved" if args.command == "approve" else "rejected"
    match["reviewed_at"] = now()
    match["reviewed_by"] = args.reviewer
    match["review_note"] = args.note

    if args.command == "approve":
        approved = load("phase3_approved.json", {"generated_at": now(), "count": 0, "items": []})
        approved_items = approved.get("items")
        if not isinstance(approved_items, list):
            approved_items = []
        if not any(item.get("id") == match["id"] for item in approved_items):
            approved_items.append(match)
        approved["count"] = len(approved_items)
        approved["items"] = approved_items
        save("phase3_approved.json", approved)
        print(f"Approved: {match['id']} — {match.get('title', '')[:160]}")
    else:
        print(f"Rejected: {match['id']} — {match.get('title', '')[:160]}")

    candidates["items"] = [item for item in items if item.get("id") != match["id"]]
    candidates["count"] = len(candidates["items"])
    save("phase3_candidates.json", candidates)

    queue = load("phase3_review_queue.json", {"generated_at": now(), "run_id": "", "items": [], "errors": []})
    queue["items"] = [item for item in queue.get("items", []) if item.get("id") != match["id"]]
    queue["count"] = len(queue["items"])
    save("phase3_review_queue.json", queue)

    refresh_outputs()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())