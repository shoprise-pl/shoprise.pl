# Microsoft Clarity w sklepie internetowym: co daje

> Microsoft Clarity w sklepie na Shopify: nagrania sesji, mapy cieplne, rage clicks, instalacja, zgoda na pliki cookie, raporty o ruchu z AI i ograniczenia.

Strona: https://shoprise.pl/blog/microsoft-clarity-w-sklepie-internetowym
Kontakt: biuro@shoprise.pl, tel. +48 730 329 052

Narzędzia

# Microsoft Clarity w sklepie internetowym: co pokazuje, jak włączyć i na co uważać

Bezpłatne narzędzie Microsoftu pokazuje, co klienci robią na karcie produktu: gdzie klikają, dokąd przewijają i w którym miejscu rezygnują. Wyjaśniamy, jak włączyć je w Shopify i dlaczego bez banera zgody dane z Europy będą niepełne.

  * 16 listopada 2026
  * 10 min czytania
  * Maks z Shoprise

## W skrócie

  * Microsoft Clarity to bezpłatne narzędzie, które pokazuje, co klienci robią w sklepie: nagrania wizyt, mapy cieplne i sygnały frustracji, np. rage clicks i dead clicks.
  * GA4 liczy wizyty, źródła ruchu i zakupy. Clarity pokazuje pojedynczą wizytę i miejsce na stronie, w którym klient się zatrzymał.
  * W Shopify instalujesz oficjalną aplikację „Microsoft Clarity: AI Insights” i włączasz jeden przełącznik. Kodu nie wklejasz.
  * Od 31 października 2025 roku Clarity nie ustawia plików cookie gościom z EOG, Wielkiej Brytanii i Szwajcarii bez sygnału zgody. Bez banera zgody dane będą niepełne.
  * Clarity ma też raporty o AI: wejścia z ChatGPT, Copilota, Gemini, Claude i Perplexity, cytowania i ruch botów. Podsumowania Copilota trzeba sprawdzać.

Raport w GA4 powie Ci, że kartę produktu obejrzało wiele osób, a kupiło niewiele. Nie powie, dlaczego. Nie zobaczysz w nim, że klient kilka razy kliknął w zdjęcie, które się nie powiększa, albo że nie dotarł do wymiarów.

Do tego służy Microsoft Clarity. Wyjaśniamy, co pokazuje, jak je włączyć w Shopify, co ze zgodą na pliki cookie i czego nie zrobi. Stan na 16 listopada 2026 roku.

## Czym jest Microsoft Clarity

Clarity to narzędzie Microsoftu do analizy zachowania użytkowników na stronie. Ma cztery główne części:

  * **Nagrania sesji.** Odtworzenie wizyty krok po kroku: przewijanie, kliknięcia, przejścia między stronami. To nie film z ekranu klienta, tylko rekonstrukcja z zapisanego kodu HTML i działań użytkownika.
  * **Mapy cieplne (heatmaps).** Pokazują, gdzie klienci klikają, jak daleko przewijają stronę i ile czasu spędzają w danej jej części.
  * **Panel (dashboard).** Zbiera wskaźniki z całego sklepu, w tym sygnały frustracji i dane o zakupach.
  * **Copilot.** Pisze podsumowania map cieplnych i odpowiada na pytania o dane z panelu.

Microsoft podaje, że Clarity jest bezpłatne, nie ma limitu ruchu ani płatnej wersji. Ma za to limity techniczne: do 100 000 nagranych sesji na projekt dziennie i do 100 000 odsłon na jedną mapę cieplną. Nagrania są przechowywane 30 dni, a ulubione lub opisane etykietą oraz dane map cieplnych do 9 miesięcy.

Według Microsoftu skrypt ładuje się asynchronicznie i nie wpływa na szybkość strony. To deklaracja producenta, więc porównaj wynik sklepu w PageSpeed Insights przed instalacją i po niej.

## Co Clarity pokazuje, a czego nie widać w GA4

GA4 zbiera dane o odwiedzonych stronach, źródłach ruchu i zakupach, a potem układa je w raporty. Odpowiada na pytania „ile” i „skąd”. Clarity pokazuje, co działo się w trakcie wizyty, i samo oznacza sesje, w których coś poszło nie tak.

Sygnały frustracji w Microsoft Clarity i co sprawdzić w sklepie Sygnał| Co oznacza według Microsoftu| Co sprawdzić w sklepie  
---|---|---  
Rage clicks| Kilka szybkich kliknięć w jednym miejscu| Elementy, które wyglądają na klikalne, a nie reagują  
Dead clicks| Kliknięcie, po którym nic się nie zmienia i nie ma przejścia na inną stronę| Zepsute przyciski, wolne odpowiedzi strony, zdjęcia i teksty udające linki  
Quick backs| Przejście na inną stronę i szybki powrót na poprzednią| Linki i nazwy w menu, które obiecują coś innego, niż daje strona docelowa  
Excessive scrolling| Więcej przewijania w pionie niż przeciętnie| Czy cenę, wymiary i informacje o dostawie łatwo znaleźć  
  
Na telefonie przewiń tabelę w bok.

Te same sygnały działają jako filtry. Możesz wybrać tylko nagrania z telefonu, z konkretnej kampanii (po parametrach UTM) i z rage clicks, a potem zapisać taki zestaw jako segment. Tak sprawdzisz stronę, na którą kierujesz reklamy. O karcie produktu jako stronie docelowej piszemy w poradniku o [Google Ads dla sklepu z meblami](<https://shoprise.pl/blog/google-ads-dla-sklepu-z-meblami>).

Clarity ma też lejki (funnels). Układasz je bez kodu z odwiedzin stron i tzw. smart events, czyli zdarzeń wykrywanych automatycznie. Jest ich dziewięć typów, między innymi Add to Cart, Begin Checkout i Purchase. Przy każdym kroku widzisz, ile sesji przeszło dalej, a ile odpadło.

Oba narzędzia da się połączyć: Clarity potrafi pobrać dane z Google Analytics i pokazać je we własnym panelu. Nie wysyła natomiast do GA4 linków do nagrań i nie obsługuje segmentów z GA4.

## Jak włączyć Clarity w sklepie na Shopify

W Shopify Clarity instaluje się przez oficjalną aplikację „Microsoft Clarity: AI Insights”. Jest bezpłatna, a w Shopify App Store jest dostępna od 17 lipca 2025 roku. Kroki według dokumentacji Microsoftu:

  1. **Zainstaluj aplikację.** Znajdź ją w Shopify App Store i kliknij „Install”. Przeczytaj listę uprawnień: aplikacja prosi między innymi o dostęp do danych klientów, produktów i zamówień.
  2. **Włącz skrypt.** Kliknij „Go to app settings”. Sprawdź, czy przełącznik „Clarity JS” jest włączony, i zapisz zmiany.
  3. **Wróć do karty instalacji i poczekaj.** Microsoft pisze, że panel wypełnia się danymi w ciągu kilku godzin.

Dwie rzeczy, o których łatwo zapomnieć:

  * Jeśli kod Clarity był wcześniej wklejony do pliku theme.liquid, aplikacja sama przenosi instalację, bez zmian w kodzie. Istniejący projekt podłączysz przyciskiem „Connect Project”.
  * Po zmianie motywu sprawdź, czy dane nadal spływają. Microsoft ostrzega, że przy większych zmianach wyglądu skrypt Clarity może zniknąć ze sklepu.

## Zgoda na pliki cookie: haczyk w Europie

Bez banera zgody Clarity zbiera w Europie tylko część danych. Od 31 października 2025 roku przy wizytach z Europejskiego Obszaru Gospodarczego, Wielkiej Brytanii i Szwajcarii nie ustawia plików cookie, dopóki nie dostanie sygnału zgody.

Bez pliku cookie Clarity nie łączy kolejnych stron w jedną wizytę: wejście na stronę A, a potem na stronę B liczy jako dwie osobne sesje. Odsłony i podstawowe interakcje nadal są zbierane, ale nagrania, mapy cieplne i lejki mogą być niepełne albo niedostępne.

W Shopify rozwiązanie jest proste. Microsoft pisze, że wystarczy włączyć wbudowany baner plików cookie, a Clarity samo odczyta zgodę. Baner znajdziesz w panelu sklepu w „Settings > Customer privacy > Cookie banner”. Najpierw trzeba opublikować politykę prywatności. Baner z innej aplikacji powinien być według Shopify poprawnie zintegrowany z jego Customer Privacy API.

Jak to sprawdzić? Wyczyść pliki cookie, wejdź do sklepu i odrzuć zgodę. W przeglądarce nie powinno być plików _clck ani _clsk.

To nie jest porada prawna

Microsoft pisze, że odwiedzających trzeba poinformować o plikach cookie Clarity, a sygnał zgody przekazać do narzędzia. Baner zgody jest więc potrzebny. Szczegóły sprawdź w dokumentacji Microsoftu i Shopify albo zapytaj prawnika.

## Od czego zacząć na karcie produktu

Zacznij od jednej karty produktu z największym ruchem i ustaw filtr na telefony. Wystarczą cztery kroki:

  1. **Mapa przewijania.** Pokazuje, jaki odsetek osób dociera do danej części strony. Sprawdź, ile osób widzi przycisk „Dodaj do koszyka”, wymiary, informacje o dostawie i opinie.
  2. **Mapa kliknięć w widoku dead clicks i rage clicks.** Pokazuje elementy, w które klienci klikają bez skutku. Sprawdź zwłaszcza zdjęcia, ikony i teksty, które wyglądają jak linki.
  3. **Nagrania z filtrem.** Ustaw urządzenie mobilne, adres tej karty i rage clicks. Obejrzyj kilkanaście wizyt, zanim wyciągniesz wniosek.
  4. **Lejek.** Ułóż kroki: wizyta na karcie produktu, Add to Cart, Begin Checkout, Purchase. Zobaczysz, na którym etapie odpada najwięcej sesji.

W sklepie [AMOR meble](<https://shoprise.pl/realizacje>), który zbudowaliśmy na Shopify, karty produktów mają wymiary, wagę i rysunki techniczne, a łóżko można złożyć w konfiguratorze. Przy tak rozbudowanej karcie mapa przewijania odpowiada na konkretne pytanie: ile osób w ogóle dociera do wymiarów i rysunku.

W domyślnym trybie maskowania („Balanced”) Clarity traktuje liczby i adresy e-mail jako treść wrażliwą, więc ceny i wymiary mogą być w nagraniu zasłonięte. Mapy cieplne nie pokazują też kliknięć w elementy, które pojawiają się dopiero po najechaniu lub kliknięciu, na przykład w rozwijane menu.

## Zakupy i kasa: co widać w Shopify, a co w Shopify Plus

Dane o zakupach Clarity pokazuje tylko w sklepach na Shopify, a porzucenia w kasie tylko w Shopify Plus.

  * **Purchases.** Odsetek sesji zakończonych zakupem. Nagrania możesz filtrować: sesje z zakupem albo bez.
  * **Checkout Abandonment.** Odsetek sesji porzuconych w kasie, z podziałem na kroki: dane kontaktowe, dostawa, płatność i „Other”. Tylko w Shopify Plus.

Współczynnik zakupów w Clarity może się nieznacznie różnić od tego w Shopify, bo Clarity liczy go z własnych danych.

Dokumentacja Microsoftu mówi o śledzeniu stron kasy i stron po zakupie przez piksel Shopify tylko przy kontach Shopify Plus. Shopify wymienia z kolei wśród ograniczeń pikseli przewijanie strony oraz kliknięcia i ruchy myszy potrzebne do map cieplnych. Na zwykłym planie nie zakładaj więc, że zobaczysz nagrania z kasy.

## Ruch z AI: wejścia, cytowania i boty

Clarity ma kilka raportów o AI i każdy mierzy coś innego.

  * **Kanały AIPlatform i PaidAIPlatform.** Sesje osób, które kliknęły link w ChatGPT, Copilocie, Gemini, Claude albo Perplexity. Pierwszy kanał obejmuje zwykłe odpowiedzi, drugi płatne reklamy.
  * **Citations w sekcji AI Visibility.** Ile razy Twoje strony były cytowane w odpowiedziach AI, które adresy i po jakich zapytaniach. Raport łączy sygnały z Bing Webmaster Tools i Clarity. To reprezentatywna próbka, a nie pełny rejestr.
  * **Bot Activity.** Które boty i systemy AI pobierają Twoje strony i jak często. Raport działa na logach serwera, więc wymaga podłączenia obsługiwanej sieci CDN, na przykład Cloudflare. Dokumentacja nie wymienia przy nim Shopify.

Trzeba znać granice tych raportów. Kanał AIPlatform liczy tylko wejścia z samodzielnych serwisów, takich jak chatgpt.com. Wejść z podsumowań AI w Google (AI Overviews) nie da się oddzielić od zwykłego wyszukiwania, bo mają to samo źródło odesłania. Gdy źródło jest ukryte, wizyta może trafić do kanału Direct. Samo pobranie strony przez bota nie znaczy, że AI jej użyło albo ją zacytowało.

Jest też Agent Dashboard. Nie dotyczy on agentów, którzy kupują w imieniu klienta, tylko usługi Brand agents: czatu AI osadzonego w Twoim sklepie. Usługa jest w wersji beta. O agentach zakupowych piszemy w tekście o [zakupach przez agentów AI](<https://shoprise.pl/blog/zakupy-przez-agentow-ai>), a o trafianiu do odpowiedzi AI w poradniku o [pozycjonowaniu w ChatGPT](<https://shoprise.pl/blog/pozycjonowanie-w-chatgpt>).

## Czego Clarity nie zrobi

Clarity pokazuje, co klient zrobił, ale nie mówi, dlaczego. Ma też twarde ograniczenia:

  * **AI może się mylić.** Microsoft zaznacza, że podsumowania Copilota mogą zawierać treści bez pokrycia w danych, nie są zaleceniami eksperta i nie wykonują obliczeń.
  * **Liczby nie muszą zgadzać się z GA4.** Clarity kończy sesję po 30 minutach bezczynności, a bez zgody na pliki cookie dzieli jedną wizytę na kilka sesji.
  * **Boty w danych.** Clarity wykrywa ruch botów, ale Microsoft zastrzega, że część takich sesji mimo to trafia do nagrań.

Rozsądny podział pracy: w GA4 znajdujesz stronę ze słabym wynikiem, w Clarity oglądasz, co się na niej dzieje. Po zmianie wracasz do liczb.

Budujesz albo przebudowujesz sklep?

Projektujemy [sklepy internetowe na Shopify](<https://shoprise.pl/sklepy-internetowe>): szybkie, z czytelnymi kartami produktów i pomiarem od pierwszego dnia.

[Poproś o bezpłatną wycenę ](<https://shoprise.pl/#kontakt>)

## Najczęstsze pytania

### Czy Microsoft Clarity jest darmowe?

Tak. Microsoft podaje, że Clarity jest bezpłatne, bez limitu ruchu i bez płatnej wersji. Limity są techniczne, na przykład 100 000 nagranych sesji na projekt dziennie.

### Czy Clarity zastąpi GA4?

Nie. GA4 liczy wizyty, źródła ruchu i zakupy, a Clarity pokazuje zachowanie na stronie.

### Czy Clarity nagrywa to, co klient wpisuje w formularzu?

Nie. Zawartość pól formularzy jest maskowana w każdym trybie i nie da się tego zmienić. Według Microsoftu zamaskowane dane nie są wysyłane do Clarity.

### Czy do Clarity potrzebny jest baner zgody na pliki cookie?

Tak, jeśli masz klientów z EOG, Wielkiej Brytanii lub Szwajcarii. Bez sygnału zgody Clarity nie ustawia tam plików cookie i dzieli wizyty na osobne sesje. W Shopify wystarczy wbudowany baner plików cookie.

## Źródła

  1. [Microsoft Learn: Microsoft Clarity, najczęstsze pytania (dostęp 16 listopada 2026)](<https://learn.microsoft.com/en-us/clarity/faq>)
  2. [Microsoft Learn: przechowywanie danych w Clarity (aktualizacja 30 czerwca 2026)](<https://learn.microsoft.com/en-us/clarity/data-retention>)
  3. [Microsoft Clarity Blog: zmiana w obsłudze zgody na pliki cookie (31 października 2025)](<https://clarity.microsoft.com/blog/clarity-cookie-consent-update/>)
  4. [Microsoft Learn: zgoda na pliki cookie w Clarity na platformach zewnętrznych, w tym Shopify (aktualizacja 30 czerwca 2026)](<https://learn.microsoft.com/en-us/clarity/third-party-integrations/cookie-integrations>)
  5. [Microsoft Learn: instalacja Clarity w Shopify (aktualizacja 23 lipca 2025)](<https://learn.microsoft.com/en-us/clarity/third-party-integrations/shopify>)
  6. [Shopify App Store: aplikacja Microsoft Clarity: AI Insights (dostęp 16 listopada 2026)](<https://apps.shopify.com/microsoft-clarity>)
  7. [Shopify Help Center: ustawienia prywatności klientów i baner plików cookie (dostęp 16 listopada 2026)](<https://help.shopify.com/en/manual/privacy-and-security/privacy/customer-privacy-settings/privacy-settings>)
  8. [Shopify Help Center: piksele i ograniczenia piaskownicy (dostęp 16 listopada 2026)](<https://help.shopify.com/en/manual/promoting-marketing/pixels/overview>)
  9. [Microsoft Learn: wskaźniki Clarity, m.in. rage clicks, dead clicks, quick backs (aktualizacja 1 grudnia 2025)](<https://learn.microsoft.com/en-us/clarity/insights/semantic-metrics>)
  10. [Microsoft Learn: kanały AIPlatform i PaidAIPlatform w Clarity (aktualizacja 23 września 2025)](<https://learn.microsoft.com/en-us/clarity/insights/ai-channel-group>)

Maks z Shoprise

Projektujemy i wdrażamy sklepy na Shopify i Shoperze oraz strony internetowe dla firm, a klientów sprowadzamy kampaniami Google Ads i Meta Ads. Sami prowadzimy e-commerce, więc piszemy o tym, co sprawdziliśmy w praktyce.

## Czytaj dalej

### [Google Ads dla sklepu z meblami: co przygotować w sklepie przed startem kampanii](<https://shoprise.pl/blog/google-ads-dla-sklepu-z-meblami>)

Lista kontrolna od strony sklepu: dane produktów i wymiary, warianty, cena i dostępność, dostawa i zwroty, szybkość karty produktu, pomiar i zgody.

  * 16 listopada 2026
  * 9 min czytania

### [Pozycjonowanie w ChatGPT i AI Overviews: jak sprawić, żeby AI polecało Twoją firmę](<https://shoprise.pl/blog/pozycjonowanie-w-chatgpt>)

Od czego zależy, czy asystent AI wymieni Twoją firmę, i sześć kroków, które zrobisz sam: od robots.txt po dane produktowe i opinie.

  * 26 października 2026
  * 11 min czytania

## Sklep, który znajdą Google i AI?

Budujemy sklepy i strony, które od startu są szybkie, zaindeksowane i czytelne dla wyszukiwarek. Odpiszemy w ciągu 24 godzin, zwykle tego samego dnia.

[Poproś o bezpłatną wycenę](<https://shoprise.pl/#kontakt>) [730 329 052](<tel:+48730329052>)
