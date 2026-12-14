#!/usr/bin/env python3
"""Import the original archive without overwriting local changes or publishing references."""
from pathlib import Path
import sys
import zipfile

ROOT = Path(__file__).resolve().parents[1]
FILES = [
    "index.html", "app.js", "style.css", "content.js",
    *["assets/" + name + ".gif" for name in
      ("context", "question", "opening", "agenda", "ad", "geo", "final")],
]

def main():
    if len(sys.argv) != 2:
        raise SystemExit("Usage : python3 scripts/import_v1.py /chemin/MaxiQuizz_Projet_Codex.zip")
    archive = Path(sys.argv[1]).expanduser()
    with zipfile.ZipFile(archive) as source:
        entries = {name: source.read("MaxiQuizz/" + name) for name in FILES}
    conflicts = [name for name, data in entries.items()
                 if (ROOT / name).exists() and (ROOT / name).read_bytes() != data]
    if conflicts:
        raise SystemExit("Fichiers modifiés, import annulé : " + ", ".join(conflicts))
    for name, data in entries.items():
        dest = ROOT / name
        dest.parent.mkdir(parents=True, exist_ok=True)
        if not dest.exists():
            dest.write_bytes(data)
        print("OK", name)
    print("Import terminé. Les références privées et la documentation n'ont pas été écrasées.")
    print("Vérifiez git status, puis committez et poussez les fichiers importés.")

if __name__ == "__main__":
    main()
