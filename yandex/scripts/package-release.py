"""Create and verify the upload archive. Run via npm run package-release."""
import json
import re
import shutil
import sys
import tempfile
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LIMIT = 100_000_000
FILES = [
    'index.html', 'compat.js', 'legacy.css',
    *('compiled/' + name + '.js' for name in ('bootstrap', 'cloud', 'game', 'yandex')),
    *('vendor/' + name for name in ('core-js.js', 'core-js.LICENSE', 'dialog-polyfill.js',
                                     'dialog-polyfill.css', 'dialog-polyfill.LICENSE')),
    'legacy-images/map.json',
]


def release_files(root):
    mapping = json.loads((root / 'legacy-images/map.json').read_text(encoding='utf-8'))
    if not isinstance(mapping, dict) or not mapping:
        raise ValueError('Пустая или неверная карта PNG')
    images = list(mapping.values())
    if any(not isinstance(name, str) or not re.fullmatch(r'\d{3}\.png', name) for name in images):
        raise ValueError('Неверное имя PNG в карте')
    if len(images) != len(set(images)):
        raise ValueError('Повторяющееся имя PNG в карте')
    names = sorted(FILES + ['legacy-images/' + name for name in images])
    for name in names:
        source = root / name
        if not source.is_file() or source.is_symlink() or any(p.is_symlink() for p in source.parents if p != root and root in p.parents):
            raise ValueError('Файл отсутствует или является ссылкой: ' + name)
    size = sum((root / name).stat().st_size for name in names)
    if size > LIMIT:
        raise ValueError('Распакованная сборка превышает 100 МБ: ' + str(size))
    return names, size


def package(root, output):
    names, size = release_files(root)
    output.parent.mkdir(parents=True, exist_ok=True)
    temporary = None
    try:
        with tempfile.NamedTemporaryFile(prefix='.buro-', suffix='.zip', dir=output.parent, delete=False) as tmp:
            temporary = Path(tmp.name)
        with zipfile.ZipFile(temporary, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=9) as archive:
            for name in names:
                info = zipfile.ZipInfo(name, (2020, 1, 1, 0, 0, 0))
                info.compress_type = zipfile.ZIP_DEFLATED
                info.external_attr = 0o100644 << 16
                with (root / name).open('rb') as source, archive.open(info, 'w', force_zip64=False) as target:
                    shutil.copyfileobj(source, target)
        if temporary.stat().st_size > LIMIT:
            raise ValueError('Архив превышает 100 МБ')
        with zipfile.ZipFile(temporary) as archive:
            if archive.namelist() != names or archive.testzip() is not None:
                raise ValueError('Архив не прошёл проверку целостности')
        temporary.replace(output)
        print('Архив:', output)
        print('Файлов:', len(names), 'распаковано:', size, 'байт; архив:', output.stat().st_size, 'байт')
    finally:
        if temporary is not None:
            temporary.unlink(missing_ok=True)


if __name__ == '__main__':
    try:
        package(ROOT, ROOT / 'dist/buro-yandex.zip')
    except (OSError, ValueError, zipfile.BadZipFile) as error:
        print('Ошибка сборки:', error, file=sys.stderr)
        sys.exit(1)
