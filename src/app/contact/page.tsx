import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Contact Us</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          We'd love to hear from you! Whether you have a question about our products, an order, or anything else, our team is ready to answer all your questions.
        </p>
      </div>

      <div className="max-w-4xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="text-center">
          <CardHeader>
            <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit">
              <Mail className="h-8 w-8" />
            </div>
          </CardHeader>
          <CardContent>
            <CardTitle className="font-headline text-xl mb-2">Email Us</CardTitle>
            <p className="text-muted-foreground">
              Send us an email and we'll get back to you shortly.
            </p>
            <a href="mailto:asse181086@gmail.com" className="text-primary font-semibold mt-4 block hover:underline">
              asse181086@gmail.com
            </a>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader>
            <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit">
              <Phone className="h-8 w-8" />
            </div>
          </CardHeader>
          <CardContent>
            <CardTitle className="font-headline text-xl mb-2">Call Us</CardTitle>
            <p className="text-muted-foreground">
              Speak to our customer service team during business hours.
            </p>
            <a href="tel:085768312188" className="text-primary font-semibold mt-4 block hover:underline">
              085768312188
            </a>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader>
            <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit">
              <MapPin className="h-8 w-8" />
            </div>
          </CardHeader>
          <CardContent>
            <CardTitle className="font-headline text-xl mb-2">Visit Us</CardTitle>
            <p className="text-muted-foreground">
              Find our main office at the address below.
            </p>
            <p className="font-semibold mt-4 text-foreground">
              Desa Batumarta 1, Kecamatan Lubuk Raja, Kabupaten OKU, Sumatera Selatan
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
