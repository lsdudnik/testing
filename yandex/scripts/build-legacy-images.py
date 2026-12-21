"""Build lossless PNG fallbacks for browsers without WebP (requires Pillow)."""
import base64
import concurrent.futures
import io
import json
from pathlib import Path
import re
from PIL import Image

root = Path(__file__).resolve().parent.parent
html = (root / 'index.html').read_text(encoding='utf-8')
images = list(dict.fromkeys(re.findall(r'data:image/webp;base64,([A-Za-z0-9+/=]+)', html)))
prefixes = [image[:32] for image in images]
if len(set(prefixes)) != len(images):
    raise SystemExit('Коллизия идентификаторов изображений')
output = root / 'legacy-images'
output.mkdir(exist_ok=True)
def convert(pair):
    index, encoded = pair
    image = Image.open(io.BytesIO(base64.b64decode(encoded)))
    name = '%03d.png' % index
    image.save(output / name, 'PNG', compress_level=6)
    with Image.open(output / name) as result:
        if image.mode != result.mode or image.size != result.size or image.tobytes() != result.tobytes():
            raise ValueError('Изображение изменилось: ' + name)
    return name
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
    names = list(pool.map(convert, enumerate(images)))
for existing in output.glob('*.png'):
    if re.fullmatch(r'\d{3}\.png', existing.name) and existing.name not in names:
        existing.unlink()
(output / 'map.json').write_text(json.dumps(dict(zip(prefixes,names)), separators=(',',':')), encoding='utf-8')
print('lossless PNG:', len(names), 'bytes:', sum((output / n).stat().st_size for n in names))
