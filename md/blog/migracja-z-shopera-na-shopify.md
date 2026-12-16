# Migracja sklepu z Shopera na Shopify: jak nie stracić pozycji w Google

> Migracja z Shopera na Shopify krok po kroku: mapa adresów, przekierowania 301, import z pliku CSV, Search Console i lista adresów, których Shopify nie przekieruje.

Strona: https://shoprise.pl/blog/migracja-z-shopera-na-shopify
Kontakt: biuro@shoprise.pl, tel. +48 730 329 052

Platformy

Pozycje w Google traci się na zmianie adresów bez przekierowań, a nie na zmianie platformy. Opisujemy kolejność prac na podstawie dokumentacji Google i Shopify.

  * 16 grudnia 2026
  * 6 min czytania
  * Maks z Shoprise

## W skrócie

  * Google podaje, że przekierowania 301 nie powodują utraty PageRank. Pozycje spadają wtedy, gdy stare adresy zaczynają zwracać błąd 404.
  * Każdy stary adres kieruj na jego nowy odpowiednik. Przekierowanie wszystkiego na stronę główną Google może potraktować jak błąd (soft 404).
  * Shopify importuje przekierowania z pliku CSV. Limit to 100 000 przekierowań na sklep.
  * Przekierowanie w Shopify działa tylko z adresu, który zwraca 404. Kilka początków ścieżek jest zablokowanych, a adresy z parametrami mogą nie zadziałać.
  * Przekierowania trzymaj co najmniej rok. Wahania pozycji w trakcie przenosin są według Google normalne.

Właściciele sklepów na Shoperze odkładają zmianę platformy ze strachu przed utratą ruchu z Google. Ten strach jest uzasadniony tylko wtedy, gdy migracja kończy się na przeniesieniu produktów.

Dlaczego polecamy Shopify, opisujemy w porównaniu [Shopify czy Shoper](https://shoprise.pl/blog/shopify-czy-shoper). Tutaj zajmujemy się samą przeprowadzką. Opieramy się na dokumentacji Google i Shopify, bez obietnic co do pozycji.

## Skąd biorą się spadki po migracji

Shopify ma własną, stałą strukturę adresów: produkty są pod /products/, a kolekcje pod /collections/. Shoper buduje adresy inaczej. Domyślny adres produktu ma tam według dokumentacji Shopera postać twojadomena.pl/pl/p/Nazwa-produktu/36, a sklep może mieć też własne „przyjazne” adresy, np. twojadomena.pl/nazwa-produktu, ustawione ręcznie albo aplikacją. Żaden z tych wzorów nie pokrywa się z adresami Shopify. Dla Google to przeniesienie strony ze zmianą adresów, nawet jeśli domena zostaje ta sama.

Jeśli stary adres produktu po migracji zwraca 404, Google z czasem usuwa go z wyników, a linki z innych stron prowadzą donikąd. Przekierowanie 301 mówi wyszukiwarce, pod jakim adresem jest teraz ta sama treść.

## Przed migracją: spisz adresy i dane

Zacznij od listy wszystkich adresów starego sklepu. Google radzi zebrać ją z mapy strony, z listy stron o największym ruchu i z systemu sklepu.

  * **Mapa strony.** Pobierz plik sitemap starego sklepu, zanim go wyłączysz.
  * **Search Console.** Wyeksportuj strony z raportu skuteczności. To adresy, które dziś przynoszą ruch.
  * **Produkty.** Eksport CSV w Shoperze według jego dokumentacji nie obejmuje wariantów, atrybutów ani promocji produktów. Te dane trzeba przenieść osobno.
  * **Tytuły i opisy SEO.** Spisz je razem z adresami. To one są dziś w wynikach Google.

## Mapa adresów: stary adres, nowy adres

Mapa to arkusz z dwiema kolumnami: adres w starym sklepie i jego odpowiednik w nowym. Produkt kieruj na ten sam produkt, kategorię na odpowiadającą jej kolekcję, wpis na wpis.

Dla wycofanych produktów wybierz najbliższą kolekcję. Nie kieruj wielu starych adresów na stronę główną. Google pisze, że takie przekierowanie myli użytkowników i może zostać potraktowane jak soft 404.

Kieruj od razu na adres docelowy. Google zaleca unikać łańcuchów przekierowań: najlepiej poniżej trzech kroków.

## Przekierowania w Shopify: co działa, a co nie

Shopify ma wbudowane przekierowania i import z pliku CSV z polami „Redirect from” i „Redirect to”. Sklep może mieć do 100 000 przekierowań, a w planie Plus do 200 milionów. Z dokumentacji Shopify wynikają cztery ograniczenia, o których warto wiedzieć przed startem:

| Ograniczenie | Co to znaczy przy migracji |
| Tylko z adresów, które nie działają | Jeśli stary adres nadal otwiera jakąś stronę w nowym sklepie, przekierowanie nie zadziała |
| Zablokowane początki ścieżek | Nie przekierujesz adresów zaczynających się m.in. od /apps, /cart, /orders, /services i /shop |
| Adres z końcówką .html | Nie przekierujesz go na ten sam adres bez .html, bo Shopify traktuje oba jako jeden adres. Ograniczenie dotyczy tylko takiej pary |
| Adresy z parametrami (ze znakiem ?) | Według dokumentacji mogą nie działać z przekierowaniami zgodnie z oczekiwaniem |

Domyślne adresy produktów w Shoperze zaczynają się od /pl/p/, czyli nie wpadają w zablokowane początki ścieżek. Co do zasady da się je więc przekierować. Jedno zastrzeżenie: Shopify stosuje przekierowania także do podkatalogów językowych i rynkowych. Jeśli nowy sklep ma podkatalog /pl, sprawdź kilka starych adresów na sklepie testowym, zanim przełączysz domenę.

Tego nie da się rozstrzygnąć z samej dokumentacji. Przed migracją robimy listę wzorów adresów starego sklepu i testujemy po jednym adresie z każdego wzoru.

## Dzień przełączenia

Kolejność, której się trzymamy:

  * **Sklep gotowy przed zmianą domeny.** Produkty, kolekcje, strony i treści są w Shopify, zanim domena zacznie na niego wskazywać.
  * **Przekierowania zaimportowane.** Plik CSV z mapą adresów jest w sklepie przed przełączeniem.
  * **Weryfikacja Search Console.** Google przypomina, że weryfikacja plikiem HTML albo znacznikiem meta musi trafić także do nowej wersji strony.
  * **Test po przełączeniu.** Otwórz stare adresy z listy i sprawdź, czy każdy prowadzi tam, gdzie powinien.
  * **Nowa mapa strony.** Zgłoś ją w Search Console.

Narzędzie „Zmiana adresu” w Search Console służy do przenosin między domenami. Gdy domena zostaje ta sama, a zmieniają się tylko ścieżki, nie używa się go.

## Pierwsze tygodnie po migracji

Google uprzedza, że w trakcie przenosin pozycje czasowo się wahają. W małym i średnim serwisie przeniesienie większości stron trwa zwykle kilka tygodni.

  * W raporcie indeksowania w Search Console sprawdzaj adresy z błędem 404 i dopisuj brakujące przekierowania.
  * Popraw linki wewnętrzne, żeby prowadziły prosto na nowe adresy, a nie przez przekierowanie.
  * Przekierowania zostaw na co najmniej rok. Google radzi trzymać je tak długo, jak to możliwe.

Ile kosztuje sam sklep po przenosinach, liczymy w tekście [ile kosztuje sklep na Shopify](https://shoprise.pl/blog/ile-kosztuje-sklep-na-shopify). Migrację robimy w ramach usługi [agencja Shopify](https://shoprise.pl/agencja-shopify).

## Najczęstsze pytania

### Czy po migracji z Shopera na Shopify stracę pozycje w Google?

Nie musisz. Google podaje, że przekierowania 301 nie powodują utraty PageRank, ale uprzedza o czasowych wahaniach pozycji w trakcie przenosin. Trwałe spadki biorą się zwykle z adresów bez przekierowań.

### Jak długo trzymać przekierowania 301?

Co najmniej rok. Google radzi trzymać je tak długo, jak to możliwe, także ze względu na użytkowników, którzy mają stare linki.

### Czy mogę przekierować wszystkie stare adresy na stronę główną?

Nie warto. Google pisze, że przekierowanie wielu starych adresów na jedną niezwiązaną stronę może zostać potraktowane jak soft 404. Każdy adres powinien prowadzić do swojego odpowiednika.

### Ile przekierowań można dodać w Shopify?

Do 100 000 na sklep, a w planie Shopify Plus do 200 milionów (pomoc Shopify, stan na 16 grudnia 2026). Można je zaimportować z pliku CSV.

### Czy muszę zgłosić zmianę adresu w Search Console?

Nie, jeśli domena zostaje ta sama. Narzędzie „Zmiana adresu” dotyczy przenosin między domenami. Przy zmianie samych ścieżek wystarczą przekierowania i nowa mapa strony.

## Źródła

  * [Google Search Central: przenoszenie strony ze zmianą adresów URL (stan na 15 grudnia 2026)](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)
  * [Shopify Help Center: tworzenie przekierowań URL i import z pliku CSV (stan na 16 grudnia 2026)](https://help.shopify.com/en/manual/online-store/menus-and-links/url-redirect)
  * [Search Console: narzędzie „Zmiana adresu”](https://support.google.com/webmasters/answer/9370220)
  * [Shoper: import i eksport danych za pomocą pliku CSV (aktualizacja 26 czerwca 2026)](https://www.shoper.pl/learn/artykul/opis-import-eksport-csv)
  * [Shoper: zakładka Pozycjonowanie, domyślny i przyjazny adres URL produktu (aktualizacja 6 lipca 2026)](https://www.shoper.pl/learn/artykul/zakladka-pozycjonowanie)
  * [Shopify Help Center: pliki CSV do importu i eksportu produktów](https://help.shopify.com/pl/manual/products/import-export/using-csv)
