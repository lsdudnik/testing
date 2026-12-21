import importlib.util
import json
from pathlib import Path
import tempfile
import unittest
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('package_release', ROOT / 'scripts/package-release.py')
release = importlib.util.module_from_spec(spec)
spec.loader.exec_module(release)


class ReleaseTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name) / 'game'
        for name in release.FILES:
            file = self.root / name
            file.parent.mkdir(parents=True, exist_ok=True)
            file.write_text('{}' if name.endswith('map.json') else 'content', encoding='utf-8')
        self.map = self.root / 'legacy-images/map.json'
        self.map.write_text(json.dumps({'a': '000.png'}), encoding='utf-8')
        (self.root / 'legacy-images/000.png').write_bytes(b'png')
        (self.root / 'secret.txt').write_text('do not include')
        self.output = Path(self.temp.name) / 'release.zip'

    def test_archive_is_whitelisted_and_reproducible(self):
        release.package(self.root, self.output)
        first = self.output.read_bytes()
        with ZipFile(self.output) as archive:
            self.assertIsNone(archive.testzip())
            self.assertIn('index.html', archive.namelist())
            self.assertIn('legacy-images/000.png', archive.namelist())
            self.assertNotIn('secret.txt', archive.namelist())
        release.package(self.root, self.output)
        self.assertEqual(first, self.output.read_bytes())

    def test_missing_files_and_unsafe_names_fail(self):
        (self.root / 'legacy-images/000.png').unlink()
        with self.assertRaises(ValueError):
            release.package(self.root, self.output)
        self.map.write_text(json.dumps({'a': '../secret.txt'}), encoding='utf-8')
        with self.assertRaises(ValueError):
            release.package(self.root, self.output)
        self.assertFalse(self.output.exists())

    def test_size_limit_fails(self):
        original = release.LIMIT
        release.LIMIT = 1
        self.addCleanup(setattr, release, 'LIMIT', original)
        with self.assertRaises(ValueError):
            release.package(self.root, self.output)
        self.assertFalse(self.output.exists())


if __name__ == '__main__':
    unittest.main()
