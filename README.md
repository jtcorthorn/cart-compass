# Cart Compass

Your shopping history, turned into better decisions.

[Open the interactive demo](https://jtcorthorn.github.io/cart-compass/) · [Shopping playbook](PLAYBOOK.md) · [CSV template](orders.csv) · [Privacy](PRIVACY.md)

Try **Next receipt** to see how fees and discounts change an order. Open **My Profile** to compare recent and earlier shops. Select a repeat purchase and enter a new offer in **Shopping Advisor**. The demo has 72 fictional orders across Taobao and Ele.me.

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
