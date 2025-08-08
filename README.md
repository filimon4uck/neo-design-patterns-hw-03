# 📢 Design Patterns – Homework 03: Payment System

This is a homework project for the **Design Patterns** course.

## ✨ Description

The project implements a **mock payment system** using the **Factory Method** and **Abstract Factory** design patterns.  
The system supports multiple payment providers (**Stripe**, **PayPal**, **ApplePay**) and can easily be extended with new ones.

The goal is to **separate object creation from its usage**, hide `new` calls inside factories, and make the system flexible and easy to extend.

---

## 🏗 Implemented Interfaces

- **`PaymentProvider`** – abstraction for a payment service with:
  - `authorize(amount: number)`
  - `capture(transactionId: string)`
  - `refund(transactionId: string)`

- **`PaymentProviderFactory`** – abstraction for factories that create `PaymentProvider` instances.

---

## 🛠 Implemented Classes

- **StripePaymentProvider**, **PaypalPaymentProvider**, **ApplePaymentProvider** – simulate payment operations (via `console.log`)
- **StripeFactory**, **PaypalFactory**, **AppleFactory** – create payment providers without using `new` directly in the main code
- **PaymentContext** – accepts a factory and performs a full payment cycle

---

## 🚀 How to Run

1. **Install dependencies**:
   ```bash
   npm install
2. **Run with a specific provider**:
   ```bash
   npm start [stripe, paypal, apple] one of variants
