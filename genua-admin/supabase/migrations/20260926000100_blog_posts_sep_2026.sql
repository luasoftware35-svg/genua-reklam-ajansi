-- Dört güncel haber (Eylül 2026). Kapaklar mevcut blog görsellerini kullanır.

UPDATE blog_posts
SET is_featured = FALSE
WHERE slug <> 'instagram-tiktok-80ler-90lar-akimi';
