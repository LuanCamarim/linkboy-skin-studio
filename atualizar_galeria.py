import os
import json
import zipfile

skins_dir = "skins"
catalog = []

if os.path.isdir(skins_dir):
    for folder in sorted(os.listdir(skins_dir)):
        fpath = os.path.join(skins_dir, folder)
        if not os.path.isdir(fpath):
            continue

        skin_file = None
        img_file = None
        for fname in sorted(os.listdir(fpath)):
            low = fname.lower()
            if low.endswith((".lbskin", ".zip")):
                skin_file = fname
            elif low.endswith((".png", ".jpg", ".jpeg", ".webp")):
                img_file = fname

        if not skin_file:
            continue

        official_name = folder.replace("-", " ").replace("_", " ").title()
        author = "Comunidade"

        try:
            with zipfile.ZipFile(os.path.join(fpath, skin_file), "r") as zf:
                for zname in zf.namelist():
                    if zname.lower().endswith("info.json"):
                        info = json.loads(zf.read(zname).decode("utf-8"))
                        if info.get("name"):
                            official_name = info["name"]
                        if info.get("author"):
                            author = info["author"]
                        break
        except Exception:
            pass

        catalog.append({
            "folder": folder,
            "name": official_name,
            "author": author,
            "skinUrl": f"skins/{folder}/{skin_file}",
            "filename": skin_file,
            "imgUrl": f"skins/{folder}/{img_file}" if img_file else None
        })

with open("skins.json", "w", encoding="utf-8") as f:
    json.dump(catalog, f, indent=2, ensure_ascii=False)

print(f"skins.json atualizado com {len(catalog)} skin(s)!")
