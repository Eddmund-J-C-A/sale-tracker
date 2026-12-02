#v.0.2.0
What changed

Templates: a "From template…" dropdown in Add product fills in the name, shorthand, labels, price and cost. "Save as template" is on the Add form and on each product's page, and you can delete templates from the Add product panel.
Shorthand names: each product can have one. It shows in lists, on the Sale Time tiles (the full name sits underneath), in search, in the tabs and in the CSV.
Old tabs: a row of buttons for your recently opened products (the last 8) sits under the header. Tap one to jump back to it, tap × to close it, or tap ⌂ All to go to the list. I took "old tabs" to mean recently opened products. If you meant open customer tabs in Sale Time, tell me and I'll add that.
Sale Time:
Instant logging: tapping a tile only updates that tile and the cart, and Log sale and Undo are instant. They save on your device first and sync to GitHub in the background.
Status badge: it shows ✓ Synced, ⏳ Syncing or 📴 Offline with a count of sales waiting, and you tap it to retry.
Quick find and screen: there's a quick-find box, and the screen stays awake while the mode is on.
Optional dates: sales and price entries have a "no date" checkbox. A product's first price is now saved as its original price with no date. Undated prices and sales still count in totals and in the price chart.

Working offline

Sign in online once: sign in online on each device first, because that saves an encrypted copy on the device. After that you can sign in and log sales with no signal, and everything uploads when you reconnect.
Loading the page offline: upload sw.js next to the HTML file in your repo. It lets the page itself load without a connection.
Same-time edits: if two devices change the same collection at once, sales are merged. Other offline edits, such as editing a product, can be overwritten by the other device's version.
