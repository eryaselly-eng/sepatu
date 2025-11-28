import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, Truck, Undo2 } from 'lucide-react';

export default function ShippingReturnsPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">Shipping & Returns</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Information about our shipping process and how to make a return.
          </p>
        </div>

        <div className="space-y-12">
          <section>
            <h2 className="font-headline text-3xl font-bold mb-6 flex items-center gap-3"><Truck className="h-8 w-8 text-primary"/> Shipping Policy</h2>
            <div className="prose max-w-none text-muted-foreground">
              <p>We are committed to getting your order to you as quickly as possible. We offer standard and express shipping options across Indonesia.</p>
              <ul>
                <li><strong>Standard Shipping:</strong> Estimated delivery within 3-5 business days for Jabodetabek and 5-10 business days for other areas.</li>
                <li><strong>Express Shipping:</strong> Estimated delivery within 1-2 business days for Jabodetabek.</li>
                <li>All orders are processed and shipped within 1 business day.</li>
                <li>Shipping costs are calculated at checkout based on your location and the shipping method selected.</li>
                <li>We provide free standard shipping for all orders above IDR 500,000.</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="font-headline text-3xl font-bold mb-6 flex items-center gap-3"><Undo2 className="h-8 w-8 text-primary"/> Return Policy</h2>
            <div className="prose max-w-none text-muted-foreground">
              <p>We want you to be completely satisfied with your purchase. If you are not, you can return the item for a full refund or exchange within 30 days of the delivery date.</p>
              <p>To be eligible for a return, please ensure the following:</p>
              <ul>
                <li>The item must be unworn, unwashed, and in its original condition.</li>
                <li>The item must be in its original packaging, including the shoebox, with all tags attached.</li>
                <li>Proof of purchase is required for all returns.</li>
              </ul>
              <p>To initiate a return, please contact our customer service team at <a href="mailto:support@sepatuhub.com" className="text-primary hover:underline">support@sepatuhub.com</a> with your order number and reason for return.</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
