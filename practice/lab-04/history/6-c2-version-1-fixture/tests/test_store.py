import json
import os
import shutil
import unittest
from datetime import datetime
from pathlib import Path
from unittest import mock

from shelf.models import SCHEMA_VERSION
from shelf.store import BookNotFound, Store, UnsupportedVersion, default_path
from tests.support import ShelfTestCase

FIXTURES = Path(__file__).resolve().parent / "fixtures"


class StoreTest(ShelfTestCase):
    def setUp(self) -> None:
        super().setUp()
        self.store = Store(self.shelf_path)

    def test_a_missing_file_is_an_empty_shelf(self):
        self.assertEqual(self.store.load(), [])

    def test_add_assigns_increasing_ids_and_persists(self):
        self.store.add("Dune", "Frank Herbert")
        self.store.add("Kindred", "Octavia E. Butler", "reading")

        books = Store(self.shelf_path).load()

        self.assertEqual([(b.id, b.title, b.status) for b in books], [
            (1, "Dune", "to-read"),
            (2, "Kindred", "reading"),
        ])

    def test_the_file_has_the_version_and_the_books(self):
        self.store.add("Dune", "Frank Herbert")

        data = json.loads(self.shelf_path.read_text(encoding="utf-8"))

        self.assertEqual(set(data), {"version", "books"})
        self.assertEqual(data["version"], SCHEMA_VERSION)
        self.assertEqual(
            set(data["books"][0]), {"id", "title", "author", "status", "added_at", "finished_at"}
        )

    def test_finishing_a_book_records_when(self):
        book = self.store.add("Dune", "Frank Herbert")
        self.assertIsNone(book.finished_at)

        finished = self.store.move(book.id, "done")

        self.assertEqual(finished.status, "done")
        datetime.fromisoformat(finished.finished_at)  # raises if not a timestamp

    def test_moving_an_unknown_book_fails(self):
        with self.assertRaises(BookNotFound):
            self.store.move(42, "reading")

    def test_storage_paths_for_checkout_override_and_installed_cli(self):
        with mock.patch.dict(os.environ, {"SHELF_PATH": str(self.shelf_path)}):
            self.assertEqual(default_path(), self.shelf_path)
        with mock.patch.dict(os.environ, {"HOME": str(self.home), "USERPROFILE": str(self.home)}):
            os.environ.pop("SHELF_PATH", None)
            checkout = Path(__file__).resolve().parents[1]
            with mock.patch.object(Path, "cwd", return_value=checkout):
                self.assertEqual(default_path(), checkout / "books.json")
            with mock.patch.object(Path, "cwd", return_value=self.home):
                self.assertEqual(default_path(), self.home / ".shelf.json")


class FileVersionTest(ShelfTestCase):
    def test_an_unknown_version_is_refused_and_the_file_is_kept(self):
        self.shelf_path.write_text('{"version": 99, "books": []}\n', encoding="utf-8")
        before = self.shelf_path.read_bytes()

        with self.assertRaises(UnsupportedVersion):
            Store(self.shelf_path).load()

        self.assertEqual(self.shelf_path.read_bytes(), before)

    @unittest.skip("version 1 migration not written yet")
    def test_a_version_1_file_loads_and_is_rewritten_only_on_save(self):
        shutil.copy(FIXTURES / "shelf-v1.json", self.shelf_path)
        before = self.shelf_path.read_bytes()

        store = Store(self.shelf_path)
        books = store.load()

        self.assertEqual([b.title for b in books], ["Dune", "Kindred"])
        self.assertEqual(self.shelf_path.read_bytes(), before)

        store.save(books)
        data = json.loads(self.shelf_path.read_text(encoding="utf-8"))
        self.assertEqual(data["version"], SCHEMA_VERSION)
        self.assertEqual([b["title"] for b in data["books"]], ["Dune", "Kindred"])
