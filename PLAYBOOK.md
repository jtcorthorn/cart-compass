# Cart Compass shopping playbook

[Try the demo](https://jtcorthorn.github.io/cart-compass/) · [Example CSV](orders.csv) · [Privacy](PRIVACY.md)

Use a prior order to answer two questions. Would I choose the same thing again? What would be a fair delivered price today?

## Prepare your orders

### Taobao 淘宝 and Tmall 天猫

Open 已买到的宝贝 → 全部订单. Export manageable batches with no overlap. Keep the order number as text. Exclude logistics, recipients and addresses. Use a values-only workbook with the first worksheet in this order.

```text
订单号  订单提交时间  订单状态  店铺名称  商品名称  商品链接  型号款式  商品数量  商品金额  实付金额  运费
```

Keep blank order-level cells on continuation rows. The tool counts 实付金额 once per order and omits product links. Mixed orders remain searchable but stay out of exact price comparisons. Review 退款/售后 separately. A completed transaction can still have a later refund. Use the CSV route to mark affected orders.

### Ele.me 饿了么 / Taobao Shangou 淘宝闪购

| Screen | What to do | What to retain |
| --- | --- | --- |
| 订单 → 全部 | Scroll until the last coverage notice. Stop if loading fails. | Record the visible window separately. |
| 店铺 → 商品 → 共2件 | Read the order card. Do not tap 再买一单. | One shop, two units, one total. Leave product blank if the basket is mixed or only photos appear. |
| 已送达 / 已取消 | Check delivery status. | completed / cancelled |
| 退款 | Check the period this tab covers. | Use refunded or partial for affected orders. Earlier periods may be unknown. |

Example card and matching CSV row, both fictional.

```text
Harbour Rice                      已送达
Ginger chicken rice · Regular    共1件
                                  ¥40.00
                 ↓
Ele.me,e1,,completed,Harbour Rice,Ginger chicken rice,Regular,1,40.00,,,,
```

### Common CSV

Use the [UTF-8 template](orders.csv). Remove its samples. Use one row per order with a unique local key per platform. Reuse keys across exports to detect overlap. Do not merge overlapping lists by position. Two identical meals may be two real orders.

- Use Taobao or Ele.me. Use YYYY-MM-DD or leave the date blank. If any date is absent, the app preserves the selected file and row sequence. Prepare newest first. Compare one platform at a time when timelines differ.
- Use completed, cancelled, pending, refunded or partial. Only completed orders enter summaries. Keep partially refunded purchases out until you reconcile them.
- Supply shop, optional product and variant, positive quantity and the final order total in CNY. Use a decimal point. Quote fields containing commas and double any internal quotes.
- For mixed baskets leave product empty. For a pack give the pack size in variant and count packs in quantity. Blank charges mean unknown. When supplied together, subtotal minus discount plus shipping and packing must equal total.

## Read the evidence

Check the first and last records and reconcile counts and totals. Keep the date range and refund coverage with your source. List order alone cannot support monthly estimates. An undated order contributes to totals but never to a calendar month.

Start with feedback, then repeated purchases of the same variant. Exclude gifts, other people's orders and unresolved issues from personal preference analysis by filtering your file beforehand. Do not infer dietary restrictions, health needs or fit from a single purchase.

The profile compares recent completed orders with the preceding group. Read the group sizes before comparing counts. Two or three matches are repeated and four or more are frequent. Both labels describe behavior. Neither proves satisfaction. Exact basket comparisons require the same platform, shop, product, variant and quantity. Different titles can split otherwise identical products.

## Compare an offer

Check seller, branch, size, composition, condition, quantities and return eligibility. For delivery, confirm the intended destination and ETA. Compare like units and quote the full delivered price. Keep a substitute and the option to wait.

Enter the offer in Shopping Advisor. Replace all prefilled values with current ones. If only a prior total is known, the calculator starts with that amount and zero assumed fees. A historical median is a reference, never a spending limit.

For example, ¥42 of food less ¥6 plus ¥3 shipping and ¥1 packing gives ¥40. A second shop offering the same food at ¥38 plus ¥5 delivery costs ¥3 more.

## Validate promotions and checkout

Read the conditions for each coupon, including eligible products, minimum spend, deadline, stacking, membership and payment method. Compare the combined cart with practical splits. Count each limited coupon only once. Check whether a split adds shipping or changes the next order's eligibility. Never assume the second order gets the first order's discount.

Check 明细 at checkout. Confirm quantity, destination, recipient, shipping, optional extras, invoicing and timing. For a trial, use an empty basket and remove the trial item afterward. Stop before 提交订单 or 立即支付. Only the account holder can authorize a specific purchase and maximum total. This app does not place orders.

## Close the loop

Record receipt totals and direct feedback. For a return, check the exact item, return window, pickup and reimbursement method. Verify the money or credit actually arrived. Adjust the next import accordingly. Do not include return codes or personal details.

## Prompts to reuse

**Personal shopper**

> Use the redacted history below. Separate recent purchases from older habits and distinguish repeated items from repeated stores. Recommend one option and one substitute. Cite comparable orders and flag missing details. Do not buy.

**Offer review**

> Compare my current checkout with these prior orders in CNY. Match size, quantity and fees, apply each eligible coupon once, and explain the price difference. Give me one reason to wait.

**After delivery**

> I am sharing direct feedback about this specific variant. Update the recommendation for this use only. Keep returns, gifts and unresolved refunds out of positive examples.
