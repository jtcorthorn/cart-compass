# Cart Compass · Your AI personal shopper

[Try the demo](https://jtcorthorn.github.io/cart-compass/) · [Read the playbook](PLAYBOOK.md) · [Get the CSV](orders.csv) · [Privacy](PRIVACY.md)

Make a useful request in plain language. Let an assistant compare real options, handle the details you authorize and check what happened. Use the local dashboard to explore history, correct preferences and draft a week of meals.

## Your first five minutes

1. Open **Secret Santa**. Set a ¥50 limit, review the notebook and simulate the receipt. Try the office shirt or dinner with a different limit.
2. Open **My Profile**. Correct the six notes. In **Orders & Returns**, exclude gifts and unsuitable purchases. Use **Order Explorer** to search and **Shopping Advisor** to compare checkout totals.
3. In **Meal Planner**, select dishes, set a weekly budget and enter any known targets. Expand **Other intake** to include breakfast or snacks. Rebuild, swap a meal and prepare a search brief.
4. Open **Return a pair** and follow the two parcels to settlement. The sample slips are deliberately invalid.
5. Open **Playbook**, save the assistant instructions and give them to an assistant you trust. Add a specific request. For live work use an authorized signed-in browser and verify what the assistant can actually access.

The HTML runs locally with 72 fictional orders, illustrative offers and deterministic matching. It contains no AI service or live marketplace connection. A saved brief is plain text. Review it before sharing. Reloading or replacing history clears your edits. Download the profile or menu to keep a private copy.

## Use it offline

Open the demo and choose **Download offline app**, or download [index.html](https://github.com/jtcorthorn/cart-compass/raw/refs/heads/main/index.html). Open that file in a current browser. No installation, build, account or server is required. All CSS, sample data and JavaScript are included.

## Bring your own history

1. Choose **Import & Guide**. Download the CSV template and replace its example rows, or prepare a Taobao workbook using the [instructions](PLAYBOOK.md#prepare-your-orders).
2. Select all files together and press **Load history**. Check counts, currency and a few receipts. Reload to erase this session from the app and restart the demo.
3. Export a Markdown profile only if you want to keep it. Review it before sharing. The offline app download always contains the fictional example.

The Excel reader supports the first standard worksheet of a values-only Taobao .xlsx export in a browser with native raw DEFLATE support. Use CSV if the export layout differs. No automatic account access, live pricing or payment integration is included.

## Verify a copy

Open the demo. Expect 64 completed orders out of 72 and ¥3,857.00 in completed totals. Loading only the template should show two completed orders totaling ¥206.00. Selecting overlapping files should leave the current history intact. Try the theme switch, keyboard navigation, phone layout and reduced motion.

Independent project. Taobao, Tmall and Ele.me are referenced to identify compatible data sources.
