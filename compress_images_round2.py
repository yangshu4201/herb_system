from pathlib import Path
from PIL import Image
import time
import shutil

ROOT = Path.cwd()

BACKUP_ROOT = Path(r"D:\专业实习\removed_for_upload") / (
    "compress_round2_" + time.strftime("%Y%m%d_%H%M%S")
)

IMAGE_SUFFIXES = {
    ".jpg",
    ".jpeg",
    ".png",
    ".webp"
}

TEXT_SUFFIXES = {
    ".js",
    ".json",
    ".wxml",
    ".wxss"
}


def backup_file(path: Path):
    relative = path.relative_to(ROOT)
    target = BACKUP_ROOT / relative
    target.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(path, target)


def replace_reference(old_ref: str, new_ref: str):
    for path in ROOT.rglob("*"):
        if not path.is_file():
            continue

        if path.suffix.lower() not in TEXT_SUFFIXES:
            continue

        try:
            text = path.read_text(
                encoding="utf-8",
                errors="ignore"
            )
        except Exception:
            continue

        if old_ref not in text:
            continue

        text = text.replace(old_ref, new_ref)

        path.write_text(
            text,
            encoding="utf-8"
        )

        print(
            "替换引用：",
            path.relative_to(ROOT),
            old_ref,
            "→",
            new_ref
        )


def has_alpha(img: Image.Image):
    if img.mode in ("RGBA", "LA"):
        return True

    if img.mode == "P":
        return "transparency" in img.info

    return False


def compress_image(path: Path):
    suffix = path.suffix.lower()

    try:
        old_size = path.stat().st_size
        backup_file(path)

        with Image.open(path) as img:
            img.load()

            width, height = img.size

            max_width = 520

            if width > max_width:
                ratio = max_width / width
                img = img.resize(
                    (
                        max_width,
                        int(height * ratio)
                    ),
                    Image.LANCZOS
                )

            relative = path.relative_to(ROOT)
            old_ref = "/" + relative.as_posix()

            # PNG 大于 20KB 的都转 JPG
            if suffix == ".png" and old_size > 20 * 1024:
                if has_alpha(img):
                    bg = Image.new(
                        "RGB",
                        img.size,
                        (245, 237, 223)
                    )

                    if img.mode != "RGBA":
                        img = img.convert("RGBA")

                    bg.paste(
                        img,
                        mask=img.split()[-1]
                    )

                    img = bg
                else:
                    img = img.convert("RGB")

                new_path = path.with_suffix(".jpg")

                img.save(
                    new_path,
                    "JPEG",
                    quality=24,
                    optimize=True,
                    progressive=True
                )

                path.unlink()

                new_relative = new_path.relative_to(ROOT)
                new_ref = "/" + new_relative.as_posix()

                replace_reference(
                    old_ref,
                    new_ref
                )

                print(
                    "PNG转JPG：",
                    relative,
                    "%.1fKB → %.1fKB" %
                    (
                        old_size / 1024,
                        new_path.stat().st_size / 1024
                    )
                )

                return

            # JPG / JPEG / WEBP 强压
            if suffix in {
                ".jpg",
                ".jpeg",
                ".webp"
            }:
                img = img.convert("RGB")

                img.save(
                    path,
                    "JPEG",
                    quality=24,
                    optimize=True,
                    progressive=True
                )

                new_size = path.stat().st_size

                if new_size < old_size:
                    print(
                        "压缩图片：",
                        relative,
                        "%.1fKB → %.1fKB" %
                        (
                            old_size / 1024,
                            new_size / 1024
                        )
                    )

                return

            # 小 PNG 只优化，不强转，避免图标异常
            if suffix == ".png":
                img.save(
                    path,
                    "PNG",
                    optimize=True
                )

                new_size = path.stat().st_size

                if new_size < old_size:
                    print(
                        "优化PNG：",
                        relative,
                        "%.1fKB → %.1fKB" %
                        (
                            old_size / 1024,
                            new_size / 1024
                        )
                    )

    except Exception as error:
        print(
            "处理失败：",
            path.relative_to(ROOT),
            error
        )


def size_report():
    total = 0
    large = []

    image_total = 0
    image_count = 0

    for path in ROOT.rglob("*"):
        if not path.is_file():
            continue

        size = path.stat().st_size
        total += size

        if path.suffix.lower() in IMAGE_SUFFIXES:
            image_total += size
            image_count += 1

        if size > 50 * 1024:
            large.append(
                (
                    size,
                    path.relative_to(ROOT)
                )
            )

    print()
    print("========== 第二轮压缩结果 ==========")
    print(
        "项目总大小：%.2f MB" %
        (total / 1024 / 1024)
    )
    print(
        "图片总大小：%.2f MB，图片数量：%d" %
        (
            image_total / 1024 / 1024,
            image_count
        )
    )

    print()
    print("超过 50KB 的文件：")

    if not large:
        print("无")
    else:
        for size, path in sorted(
            large,
            reverse=True
        ):
            print(
                "%.1fKB  %s" %
                (
                    size / 1024,
                    path
                )
            )

    print()
    print("图片备份位置：")
    print(BACKUP_ROOT)


def main():
    print("当前处理目录：")
    print(ROOT)

    if not ROOT.exists():
        raise FileNotFoundError(ROOT)

    BACKUP_ROOT.mkdir(
        parents=True,
        exist_ok=True
    )

    for path in list(ROOT.rglob("*")):
        if not path.is_file():
            continue

        if path.suffix.lower() in IMAGE_SUFFIXES:
            compress_image(path)

    size_report()


if __name__ == "__main__":
    main()