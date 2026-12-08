# Media assets

GitHub Pages dobrze nadaje się do obrazów i krótkich, zoptymalizowanych filmów.

Duże filmy lepiej hostować poza repozytorium (np. YouTube, Cloudinary lub Firebase Storage) i wkleić ich publiczny adres w panelu admina. Dzięki temu repozytorium pozostaje lekkie, a publikacja Pages działa szybciej.

Aktualna konfiguracja kategorii została przeniesiona do `../data.js`. Ścieżki lokalne do katalogu `filmy/` działają podczas lokalnych testów; przed publikacją w GitHub Pages trzeba zastąpić je publicznymi URL-ami albo zoptymalizowanymi plikami w `docs/assets/videos/`.
