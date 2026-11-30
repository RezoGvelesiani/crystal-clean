# KETEA — ნატურალური კოსმეტიკის საიტი

სტატიკური საიტი (HTML/CSS/JS, ბაზის გარეშე). გვერდები ავტომატურად იწერება
`src/` საქაღალდის მონაცემებიდან — ტექსტს ერთ ადგილას ცვლი, საიტი კი მთლიანად განახლდება.

## როგორ შევცვალო რამე

| რა გინდა შეცვალო | ფაილი |
|---|---|
| ბრენდის სახელი, ტელეფონი, ელფოსტა, ფეისბუქი, WhatsApp, მიწოდების ფასები, აქციის ბანერი | `src/data/site.mjs` |
| პროდუქტები: სახელი, **ფასი**, შემადგენლობა, აღწერა, ფოტო | `src/data/products.mjs` |
| ინგრედიენტების ლექსიკონი, FAQ, ბლოგის სტატიები, შეფასებები | `src/data/content.mjs` |
| ფერები, შრიფტები, დიზაინი | `assets/css/style.css` (ზედა ნაწილში `:root`) |
| გვერდების სტრუქტურა | `src/templates/pages.mjs` |

შეცვლის შემდეგ გაუშვი:

```bash
node build.mjs
```

ეს თავიდან დაწერს ყველა `.html` ფაილს, `sitemap.xml`-სა და `robots.txt`-ს.

## ❗ პირველი, რაც უნდა გააკეთო

1. **ფასები.** `src/data/products.mjs`-ში ყველა პროდუქტს აწერია `price: null` —
   საიტზე ჩანს „ფასი — დაგვიკავშირდით“. ჩასვი რიცხვი, მაგ.:
   ```js
   price: 65,        // მიმდინარე ფასი
   oldPrice: 90,     // გადახაზული ძველი ფასი (არასავალდებულო)
   ```
2. **კონტაქტები.** `src/data/site.mjs` — `phone`, `phoneHref`, `email`,
   `facebook` (ჯგუფის ბმული), `messenger` (`https://m.me/შენი-გვერდი`), `whatsapp` (ციფრებით, მაგ. `995599123456`).
3. **ფოტოები.** `assets/img/products/` — თითოეულ პროდუქტს სჭირდება სამი ფაილი:
   `slug.jpg`, `slug.webp`, `slug@sm.webp` (კვადრატული, 900×900).

   ახლა იქ დევს **დახატული ქილები** — ისინი გენერირდება კოდიდან:
   ```bash
   node tools/render.mjs        # ყველა პროდუქტის ქილა/ბოთლი
   node tools/render-hero.mjs   # მთავარი გვერდის ვიზუალი
   ```
   ფერი, ხუფის ფერი და ჭურჭლის ტიპი იწერება `tools/mockup.mjs`-ის ზედა ნაწილში (`looks`).

   ფეისბუქიდან აღებული ნამდვილი ფოტოები შენახულია `assets/img/photos/`-ში.
   როცა ნამდვილი პროდუქტის ფოტოებს გადაიღებ, ჩაანაცვლე — კვადრატად დასაჭრელად:
   ```bash
   convert ფოტო.jpg -resize 900x900^ -gravity center -extent 900x900 -quality 88 assets/img/products/slug.jpg
   convert assets/img/products/slug.jpg -quality 80 assets/img/products/slug.webp
   convert assets/img/products/slug.jpg -resize 560x560 -quality 78 "assets/img/products/slug@sm.webp"
   ```
4. **საიტის მისამართი.** `src/data/site.mjs` → `url` (გამოიყენება canonical-სა და sitemap-ში).

## ახალი პროდუქტის დამატება

`src/data/products.mjs`-ში დააკოპირე არსებული ბლოკი, შეცვალე `slug`
(ლათინური, უნიკალური), სახელი, ტექსტები და `img`. ჩასვი ფოტოები და გაუშვი `node build.mjs`.
გვერდი თავისით შეიქმნება: `products/slug.html`.

## როგორ მუშაობს შეკვეთა

სერვერი არ გვჭირდება. კალათა ინახება ბრაუზერში (localStorage); „შეკვეთის გაგზავნაზე“
ფორმირდება ტექსტი და იხსნება Messenger ან WhatsApp. მონაცემები არსად ავტომატურად არ იგზავნება.

თუ მოგვიანებით გინდა ნამდვილი ონლაინ-გადახდა, იხილე `PLAN.md`.

## გამოქვეყნება

ფაილები სტატიკურია — მუშაობს GitHub Pages-ზე, Netlify-ზე ან ნებისმიერ ჰოსტინგზე.
ამჟამად: `https://rezogvelesiani.github.io/crystal-clean/cosmetics/`
