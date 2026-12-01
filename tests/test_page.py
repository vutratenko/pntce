from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / "index.html"
HERO_BACKGROUND = ROOT / "assets" / "hero-fox-bg.png"


class HeroDesignTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.page = INDEX.read_text(encoding="utf-8")

    def test_fox_is_rendered_as_part_of_the_hero_background(self):
        self.assertIn("assets/hero-fox-bg.png", self.page)
        self.assertNotIn('class="fox"', self.page)
        self.assertNotIn('class="crystals"', self.page)

    def test_generated_background_is_checked_into_the_site(self):
        self.assertTrue(HERO_BACKGROUND.is_file())
        self.assertGreater(HERO_BACKGROUND.stat().st_size, 100_000)

    def test_hero_copy_does_not_use_arrow_glyphs(self):
        self.assertNotIn("Начать пилот →", self.page)
        self.assertNotIn("Продолжить пилот →", self.page)
        self.assertNotIn("Подвести итоги →", self.page)

    def test_full_bleed_hero_does_not_create_horizontal_scroll(self):
        self.assertIn("overflow-x:hidden", self.page)


if __name__ == "__main__":
    unittest.main()
