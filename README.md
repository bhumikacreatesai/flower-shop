# Petal Pixels · a florist website made of moving dots

A concept website for a flower shop. You scroll, and the page tells a story:

1. A pencil sketch of the shop draws itself, then fills with colour. People walk up to the door.
2. The camera pushes through the shop window and lands inside, at a shelf with three bouquets.
3. One by one, each bouquet zooms into the spotlight with its name and price, and its own petals fly around it.
4. Scroll on to the product cards, press **Add to cart**, and the bouquet flies into the cart.

**Live site:** https://bhumikacreatesai.github.io/flower-shop/

https://github.com/user-attachments/assets/e68528f8-dca4-482d-bacb-d033ca7172b6

| Shop front | Bouquet spotlight | Product cards |
|---|---|---|
| ![Shop](demo/shop.jpg) | ![Roses](demo/roses.jpg) | ![Products](demo/products.jpg) |

## How it works
- Every flower starts from a reference flower image: each pixel becomes a dot that flies into place and keeps moving gently.
- The wrapping paper and ribbon are made of dots too, so the bouquet looks like one piece.
- The shop, the people and the petals are drawn with code on an HTML canvas.
- Plain HTML, CSS and JavaScript. No libraries.

## Files
| File | What it does |
|---|---|
| `index.html` | The page, its layout and the scroll story |
| `bq.js` | Turns a flower photo into a dot bouquet, plus the falling petals |
| `facade.js` | The shop front (sketch and painted) and the people walking in |
| `img/` | The three reference flower images (roses, sunflowers, lilies) |
| `fonts/` | Playfair Display and Jost |

## Run it yourself
Open the folder with any small local server, for example `python3 -m http.server`, then visit `http://localhost:8000`.

## Note
This is a demo project. The shop is not real and no orders are taken.

Made by Bhumika Chhabra with AI-written code (vibe coding) · Instagram [@bhumikacreates.ai](https://www.instagram.com/bhumikacreates.ai/)
