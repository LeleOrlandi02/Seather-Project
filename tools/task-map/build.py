"""Genera tasks.js per la mappa delle task di Seather.

Legge da GitHub, tramite la CLI `gh` già autenticata, tutte le issue del
repository con milestone, etichette e dipendenze ("bloccata da"), e le
scrive in tasks.js accanto a index.html.

Uso:  python tools/task-map/build.py [owner/repo]
"""

import json
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

DEFAULT_REPO = "LeleOrlandi02/Seather-Project"
OUT = Path(__file__).with_name("tasks.js")


def gh_api(path: str):
    result = subprocess.run(
        ["gh", "api", "--paginate", "--slurp", path],
        capture_output=True, text=True, encoding="utf-8", check=False,
    )
    if result.returncode != 0:
        sys.exit(f"Errore chiamando gh api {path}:\n{result.stderr.strip()}")
    pages = json.loads(result.stdout)
    return [item for page in pages for item in page] if pages and isinstance(pages[0], list) else pages


def main() -> None:
    repo = sys.argv[1] if len(sys.argv) > 1 else DEFAULT_REPO
    raw = gh_api(f"repos/{repo}/issues?state=all&per_page=100")
    issues = [i for i in raw if "pull_request" not in i]

    tasks = []
    for issue in sorted(issues, key=lambda i: i["number"]):
        summary = issue.get("issue_dependencies_summary") or {}
        blocked_by = []
        if summary.get("total_blocked_by", 1):
            deps = gh_api(f"repos/{repo}/issues/{issue['number']}/dependencies/blocked_by")
            blocked_by = sorted(d["number"] for d in deps)
        milestone = issue.get("milestone") or {}
        tasks.append({
            "number": issue["number"],
            "title": issue["title"],
            "state": issue["state"],
            "url": issue["html_url"],
            "body": issue.get("body") or "",
            "labels": [{"name": l["name"], "color": l["color"]} for l in issue["labels"]],
            "milestone": milestone.get("title"),
            "milestoneNumber": milestone.get("number"),
            "assignees": [a["login"] for a in issue.get("assignees") or []],
            "blockedBy": blocked_by,
        })
        print(f"#{issue['number']:>3}  {issue['title']}  <- {blocked_by or '-'}")

    data = {
        "repo": repo,
        "generatedAt": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "tasks": tasks,
    }
    OUT.write_text(
        "// File generato da build.py: non modificarlo a mano.\n"
        f"window.SEATHER_TASKS = {json.dumps(data, ensure_ascii=False, indent=2)};\n",
        encoding="utf-8",
    )
    print(f"\n{len(tasks)} task scritte in {OUT}")


if __name__ == "__main__":
    main()
