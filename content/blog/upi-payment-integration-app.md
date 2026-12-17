---
title: UPI and Payment Gateway Integration in Mobile Apps
shortTitle: UPI Payment Integration in Apps
category: Technology
tag: Payments
date: 08 Dec 2026
imageAlt: Mobile app checkout with UPI, cards and wallet payment options
excerpt: A smooth checkout decides whether customers complete their payment. This guide explains how UPI and payment gateways work in mobile apps, the main payment flows, security, refunds and common pitfalls.
metaTitle: UPI Payment Gateway Integration for Apps: Guide | WebDigiGrow
metaDescription: How UPI payment gateway integration works in apps and websites: intent and collect flows, cards, subscriptions, refunds, security and verification.
service: /app-development
---

In India, how customers pay has changed dramatically. UPI has become the everyday payment method for millions of people, alongside cards, wallets, net banking and, for some purchases, cash on delivery. If your app sells products or services, a smooth payment experience is essential. A confusing or unreliable checkout loses customers at the final step.

This guide explains how payments work inside a mobile app, the main UPI flows, how payment gateways fit in and what to get right for a secure, reliable checkout.

## How app payments work

Most businesses do not connect to banks or UPI directly. They use a payment gateway, a licensed company that handles payment processing. Well-known gateways in India include Razorpay, PayU, Cashfree, PhonePe's payment gateway, Paytm and others.

The basic flow:

1. The customer chooses what to buy and taps "Pay".
2. Your server creates an order with the payment gateway.
3. The app opens the gateway's checkout, where the customer chooses a payment method.
4. The customer completes the payment, for example in their UPI app.
5. The gateway confirms the payment result to your server.
6. Your server marks the order as paid, and the app shows confirmation.

The gateway handles sensitive payment details, so your app and servers never need to store card numbers or UPI PINs.

## UPI payment flows

### UPI intent

The app opens a list of UPI apps installed on the phone, such as Google Pay, PhonePe, Paytm or BHIM. The customer picks one, approves the payment with their PIN and returns to your app. This is fast and familiar, and it is the most popular flow on Android.

### UPI collect

The customer enters their UPI ID, and a payment request appears in their UPI app to approve. This works across devices but involves more steps. Note that the use of collect requests has been changing under NPCI guidelines, so check with your gateway which flows are currently supported for your business.

### UPI QR code

A QR code is shown on screen, which the customer scans with another device. This suits web checkouts on computers more than phone apps.

### UPI AutoPay

For recurring payments, such as subscriptions, memberships, insurance or loan instalments, UPI AutoPay lets customers set up a mandate once. Payments are then collected automatically according to the agreed schedule, within limits and rules set by NPCI.

## Other payment methods

- **Cards:** credit and debit cards, with saved cards handled through tokenisation according to RBI rules.
- **Net banking:** still preferred by some customers for larger payments.
- **Wallets:** popular for smaller, frequent payments.
- **Pay later and EMI options:** offered by many gateways for eligible customers.
- **Cash on delivery:** common in e-commerce and food delivery, though it adds operational effort.

Offer the methods your customers actually use. Too many options can clutter the checkout.

## Choosing a payment gateway

Compare gateways on:

- **Payment methods supported**, including UPI intent, AutoPay, cards, wallets and EMI.
- **Success rates and reliability**, especially during peak times.
- **Mobile SDKs** for Android, iOS and cross-platform frameworks such as Flutter and React Native.
- **Settlement timelines**: how quickly money reaches your bank account.
- **Fees and pricing structure**, compared for your expected payment mix.
- **Features** such as refunds, payment links, split payments, payouts and subscriptions.
- **Dashboard and reports** for reconciliation.
- **Support quality**, which matters when payments fail.
- **Onboarding requirements**, such as business documents and verification.

## Designing a smooth checkout

- **Show the total clearly**, including delivery charges, taxes and discounts, before payment.
- **Put preferred methods first.** UPI is often the most popular choice.
- **Remember choices** where allowed, such as the customer's preferred UPI app.
- **Keep steps to a minimum.**
- **Show clear status messages:** processing, successful, failed or pending.
- **Make retrying easy** if a payment fails, without losing the cart.

## Handling payment results correctly

This is where many apps get it wrong.

### Always verify on the server

Never rely only on the app to say a payment succeeded. The app could be manipulated, or the customer might close it before the result arrives. Your server should confirm the payment with the gateway, using signature verification and webhooks, before marking an order as paid.

### Handle pending payments

Sometimes a payment is neither clearly successful nor failed, for example when a bank responds slowly. Your system should treat it as pending, check its status again, and update the order automatically when the result is known. Tell the customer clearly what is happening.

### Prevent duplicate orders

If a customer taps "Pay" twice or retries, make sure they are not charged twice or given duplicate orders.

## Refunds and cancellations

Plan refunds from the start:

- Full and partial refunds through the gateway's API.
- Automatic refunds for cancelled or failed orders where appropriate.
- Clear communication about refund timelines.
- Records for accounting and reconciliation.

## Marketplaces and split payments

If your app connects customers with multiple sellers, restaurants, doctors or service providers, you may need to split payments: collecting from the customer and distributing amounts to each party after your commission. Many gateways offer split payment and payout features to manage this. Plan this carefully, including compliance requirements.

## Security and compliance

- Use the gateway's official SDK and hosted checkout so card data never touches your servers.
- Keep secret API keys only on your server, never inside the app.
- Verify payment signatures and webhooks.
- Use HTTPS for all communication.
- Follow RBI rules on card tokenisation and recurring payments through your gateway.

Read our guide to [mobile app security](/blog/mobile-app-security) for broader security practices.

## iPhone apps and digital goods

On iPhones, payments for physical goods and real-world services, such as products, food, bookings and appointments, can use payment gateways. Digital goods and subscriptions consumed inside the app are generally expected to use Apple's in-app purchase system. Rules vary by app type and region and have been changing, so check before finalising your approach. Google Play has its own billing policies for digital goods too.

## Reconciliation and reporting

Every payment should be matched with an order, and every settlement with your bank statement. Good integration records payment IDs, statuses, refunds and settlement details, making accounting simpler. Connect payment data to your accounting or ERP software where possible. Our guide to [API integration](/blog/payment-gateway-crm-api-integration) explains how systems connect.

## Testing payments

Test every flow before launch, in the gateway's test mode and then with real small payments:

- Successful payments for each method.
- Failed and cancelled payments.
- Pending payments and delayed confirmations.
- Refunds.
- Customers closing the app mid-payment.
- Slow or interrupted network connections.

## How WebDigiGrow helps

At WebDigiGrow we integrate payments into [Android and iOS apps](/app-development) with leading Indian gateways: UPI intent and AutoPay, cards, wallets, net banking, cash on delivery, refunds and split payments. We verify every payment on the server, handle pending and failed cases properly and connect payment data to your reporting and accounting.

## Frequently asked questions

### Can my app accept UPI payments directly without a payment gateway?

Most businesses use a payment gateway, which handles UPI processing, confirmations, refunds and settlements reliably. Direct integration is complex and not practical for most apps.

### What is UPI intent?

It is a payment flow where your app opens the list of UPI apps on the customer's phone. The customer picks one, approves the payment with their PIN and returns to your app.

### How do I handle a payment that shows as pending?

Mark the order as pending, check the status with the gateway, and update it automatically when confirmed. Tell the customer clearly what is happening, and refund if the payment ultimately fails.

### Can I collect subscription payments through UPI?

Yes. UPI AutoPay lets customers set up a mandate for recurring payments, which are then collected automatically according to the agreed schedule and NPCI rules.
