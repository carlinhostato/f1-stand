# F1 Stand — Project (Instructions)

## How to Run Locally

1. Open the `f1-stand` folder in your editor (VS Code recommended).
2. Serve the files:

   * **Option A (quick):** Open `index.html` in your browser (double-click).
   * **Option B (recommended):** Install the **Live Server** extension in VS Code and click **Open with Live Server** (it will open at `http://127.0.0.1:5500`).
   * **Option C (without extensions):** If you have Node.js installed, run:

     ```bash
     npx http-server -c-1
     ```

     Then open the URL displayed in the terminal.

## If You Use TypeScript

* This example is written in JavaScript. If you prefer TypeScript, compile `script.ts` to `js/script.js` using `tsc`.

## Validate HTML & CSS

* **HTML5:** Use the W3C Validator (https://validator.w3.org/) and upload each `.html` page for validation.
* **CSS3:** Use the W3C CSS Validator (https://jigsaw.w3.org/css-validator/) and upload `css/style.css`.

## Accessibility

* The project includes a **"Skip to Content"** link, improved color contrast, visible focus indicators, and properly labeled form fields.
* For automated accessibility audits, use **Lighthouse** (Chrome DevTools) or **WAVE**.

## Packaging (.zip)

* Select the `f1-stand` folder and compress it (right-click → **Send to → Compressed (zipped) folder**).
* Submit the file as `f1-stand.zip`.

## Notes

* Replace the images in the `images/` folder with royalty-free or properly licensed images.
* If hosting is required, **GitHub Pages** or **Netlify** are excellent options for static websites.
