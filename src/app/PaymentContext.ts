import { PaymentProviderFactory } from "../core/PaymentProviderFactory";
import { PaymentProvider } from "../core/PaymentProvider";

export class PaymentContext {
  private paymentProvider: PaymentProvider;
  constructor(private factory: PaymentProviderFactory) {
    this.paymentProvider = this.factory.createPaymentProvider();
  } 
  processPayment(amount: number): void { 
    this.paymentProvider.authorize(amount)
    const transactionId = Math.random().toString(36).substring(2, 12);
    this.paymentProvider.capture(transactionId)
    this.paymentProvider.refund(transactionId)
  }
  
  
}
