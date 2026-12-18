#!/usr/bin/env python3
"""Phase 3 research operations: fetch, normalize, dedupe, summarize, and queue.

This script prepares candidates and a clinical-trial snapshot. It does not publish.
Approved content only reaches the digest through scripts/review.py.
"""
from __future__ import annotations

import argparse
import hashlib
import html
import json
import re
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "src" / "data"
DATA.mkdir(exist_ok=True)

EUROPE_PMC = "https://www.ebi.ac.uk/europepmc/webservices/rest/search"
TRIALS = "https://clinicaltrials.gov/api/v2/studies"

QUERIES = {
    "senolytics": 'TITLE="senolytic" AND HAS_ABSTRACT:Y',
    "telomeres": 'TITLE="telomere" AND HAS_ABSTRACT:Y',
    "partial-reprogramming": 'TITLE="reprogramming" AND HAS_ABSTRACT:Y',
    "dna-repair": 'TITLE="DNA repair" AND HAS_ABSTRACT:Y',
}

TRIAL_TERMS = ["senolytic", "telomerase", "partial reprogramming"]
KEYWORDS = {
    "senolytics": {"senolytic", "senescence", "senomorphic"},
    "telomeres": {"telomere", "telomerase"},
    "partial-reprogramming": {"reprogramming", "iPSC", "induced pluripotent"},
    "dna-repair": {"DNA repair", "rad51", "double-strand"},
}


def now() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat()


def get_json(url: str, timeout: int = 25) -> dict[str, Any]:
    last_error: Exception | None = None
    for attempt in range(3):
        request = urllib.request.Request(
            url,
            headers={
                "User-Agent": "enqodex-biotech-phase3/1.0 (educational research preparation)",
                "Accept": "application/json",
            },
        )
        try:
            with urllib.request.urlopen(request, timeout=timeout) as response:
                return json.load(response)
        except (urllib.error.HTTPError, urllib.error.URLError) as exc:
            last_error = exc
            if getattr(exc, "code", None) not in (429, 500, 502, 503, 504) or attempt == 2:
                break
            time.sleep(1.5 * (attempt + 1))
    assert last_error is not None
    raise last_error


def clean(text: str | None, limit: int = 700) -> str:
    if not text:
        return ""
    text = html.unescape(re.sub(r"<[^>]+>", " ", text))
    text = re.sub(r"\s+", " ", text).strip()
    if len(text) <= limit:
        return text
    cut = text[:limit]
    if "." in cut:
        cut = cut[: cut.rfind(".") + 1]
    return cut.strip()


def summarize_abstract(abstract: str | None) -> tuple[str, str]:
    if not abstract or len(abstract) < 120:
        return "", "metadata_only"
    text = clean(abstract, 2400)
    sentences = re.split(r"(?<=[.!?])\s+", text)
    summary = " ".join(sentences[:3]).strip()
    if not summary:
        summary = text[:500]
    return clean(summary, 1200), "abstract_extract"


def dedupe_key(item: dict[str, Any]) -> str:
    doi = (item.get("doi") or "").lower().rstrip(".")
    pmid = (item.get("pmid") or "").lower()
    if doi:
        return f"doi:{doi}"
    if pmid:
        return f"pmid:{pmid}"
    title = re.sub(r"\s+", " ", item.get("title", "")).lower()
    return f"title:{title[:160]}"


def item_id(key: str) -> str:
    return hashlib.sha1(key.encode("utf-8")).hexdigest()[:14]


def fetch_articles(query: str, category: str, limit: int) -> list[dict[str, Any]]:
    params = {
        "query": query,
        "format": "json",
        "pageSize": str(limit),
        "resultType": "core",
    }
    url = EUROPE_PMC + "?" + urllib.parse.urlencode(params)
    payload = get_json(url)
    results = payload.get("resultList", {}).get("result", [])
    items: list[dict[str, Any]] = []
    for result in results:
        title = (result.get("title") or "").strip()
        abstract = result.get("abstractText") or ""
        summary, method = summarize_abstract(abstract)
        pub_types = result.get("pubTypeList", {}).get("pubType", []) or []
        pub_types_text = " ".join(pub_types).lower()
        is_preprint = "preprint" in pub_types_text
        source_type = "preprint" if is_preprint else "journal-article"
        peer_review = "not_peer_reviewed" if is_preprint else "not_verified"
        doi = (result.get("doi") or "").strip()
        pmid = (result.get("pmid") or "").strip()
        journal = result.get("journalTitle") or "Europe PMC"
        year = result.get("pubYear") or result.get("firstPublicationDate") or ""
        date = result.get("firstPublicationDate") or year
        url = f"https://doi.org/{doi}" if doi else (
            f"https://europepmc.org/article/MED/{pmid}" if pmid else "https://europepmc.org/"
        )
        items.append(
            {
                "id": item_id(dedupe_key({
                    "doi": doi,
                    "pmid": pmid,
                    "title": title,
                })),
                "title": title,
                "source": journal,
                "source_type": source_type,
                "peer_review_status": peer_review,
                "date": str(date),
                "doi": doi,
                "pmid": pmid,
                "url": url,
                "summary": summary,
                "summary_method": method,
                "verification_status": (
                    "source_metadata_checked_abstract_available"
                    if method == "abstract_extract"
                    else "source_metadata_checked_no_abstract"
                ),
                "review_status": "pending",
                "evidence_label": "unreviewed",
                "category": category,
                "relevance_query": query,
                "published_at": result.get("firstPublicationDate") or result.get("pubYear") or "",
            }
        )
    return items


def fetch_trials(term: str, limit: int) -> list[dict[str, Any]]:
    params = {
        "query.intr": term,
        "pageSize": str(limit),
        "fields": "NCTId,BriefTitle,OverallStatus,Phase,Condition,InterventionName,EnrollmentCount,StartDate,StudyType",
    }
    url = TRIALS + "?" + urllib.parse.urlencode(params)
    payload = get_json(url)
    studies = payload.get("studies", [])
    items: list[dict[str, Any]] = []
    for study in studies:
        protocol = study.get("protocolSection", {})
        ident = protocol.get("identificationModule", {})
        status = protocol.get("statusModule", {})
        design = protocol.get("designModule", {})
        conditions = protocol.get("conditionsModule", {}).get("conditions", []) or []
        interventions = protocol.get("armsInterventionsModule", {}).get("interventions", []) or []
        text = " ".join(
            [
                ident.get("briefTitle", ""),
                " ".join(conditions),
                " ".join(i.get("name", "") for i in interventions),
            ]
        ).lower()
        if not any(word in text for word in (term.lower(), "senescen", "telomere", "reprogram")):
            continue
        nct = ident.get("nctId", "")
        items.append(
            {
                "nctId": nct,
                "title": ident.get("briefTitle", ""),
                "status": status.get("overallStatus", ""),
                "phase": ", ".join(design.get("phases", []) or []),
                "conditions": conditions,
                "interventions": [i.get("name", "") for i in interventions],
                "enrollment": (design.get("enrollmentInfo") or {}).get("count"),
                "startDate": (status.get("startDateStruct") or {}).get("date", ""),
                "studyType": design.get("studyType", ""),
                "url": f"https://clinicaltrials.gov/study/{nct}",
                "source": "ClinicalTrials.gov",
                "snapshotDate": now()[:10],
                "note": "Registry snapshot, not a recommendation. Verify eligibility and status with the registry and a clinical team.",
            }
        )
    return items


def write_json(name: str, value: Any) -> None:
    (DATA / name).write_text(json.dumps(value, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--max-candidates", type=int, default=12)
    parser.add_argument("--max-trials", type=int, default=12)
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()

    run_id = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    candidates: dict[str, dict[str, Any]] = {}
    errors: list[str] = []
    previous_path = DATA / "phase3_candidates.json"
    previous_items: list[dict[str, Any]] = []
    if previous_path.exists():
        try:
            previous = json.loads(previous_path.read_text(encoding="utf-8"))
            if isinstance(previous.get("items"), list):
                previous_items = previous["items"]
        except Exception:
            previous_items = []

    for category, query in QUERIES.items():
        try:
            rows = fetch_articles(query, category, 5)
            for row in rows:
                key = dedupe_key(row)
                candidates.setdefault(key, row)
        except Exception as exc:
            errors.append(f"{category}: {type(exc).__name__}: {exc}")
        time.sleep(0.4)

    ordered = sorted(
        candidates.values(),
        key=lambda item: (item.get("source_type") == "preprint", item.get("published_at") or ""),
    )
    selected = ordered[: args.max_candidates]

    preserved = False
    if not selected and previous_items:
        selected = previous_items[: args.max_candidates]
        preserved = True
        errors.append("No fresh candidates; preserved previous queue to avoid emptying it during a source outage.")

    trials: dict[str, dict[str, Any]] = {}
    for term in TRIAL_TERMS:
        try:
            rows = fetch_trials(term, 5)
            for row in rows:
                trials[row["nctId"]] = row
        except Exception as exc:
            errors.append(f"trials:{term}: {type(exc).__name__}: {exc}")
        time.sleep(0.4)
    selected_trials = list(trials.values())[: args.max_trials]

    generated = {
        "generated_at": now(),
        "run_id": run_id,
        "count": len(selected),
        "items": selected,
        "errors": errors,
        "preserved_from_previous_run": preserved,
    }
    trial_data = {
        "generated_at": now(),
        "run_id": run_id,
        "count": len(selected_trials),
        "studies": selected_trials,
        "errors": errors,
    }

    print(json.dumps({
        "run_id": run_id,
        "candidates": len(selected),
        "trials": len(selected_trials),
        "errors": errors,
    }, indent=2))

    if args.dry_run:
        return 0

    write_json("phase3_candidates.json", generated)
    write_json("phase3_review_queue.json", {
        "generated_at": generated["generated_at"],
        "run_id": run_id,
        "count": len(selected),
        "items": selected,
        "errors": errors,
    })
    write_json("phase3_trials.json", trial_data)

    approved_path = DATA / "phase3_approved.json"
    if approved_path.exists():
        approved = json.loads(approved_path.read_text(encoding="utf-8"))
    else:
        approved = {"generated_at": generated["generated_at"], "count": 0, "items": []}
        write_json("phase3_approved.json", approved)
    approved_items = approved.get("items")
    if not isinstance(approved_items, list):
        approved_items = []
    write_json("phase3_digest.json", {
        "generated_at": generated["generated_at"],
        "run_id": run_id,
        "count": len(approved_items),
        "items": approved_items,
    })
    return 0


if __name__ == "__main__":
    raise SystemExit(main())