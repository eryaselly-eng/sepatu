import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="prose prose-lg max-w-none text-foreground">
            <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">About SepatuHub</h1>
            <p className="text-xl text-muted-foreground">
              Your ultimate destination for discovering the perfect pair of shoes for any occasion.
            </p>
            <p>
              Founded in 2024, SepatuHub was born from a simple passion: a love for great footwear. We believe that a good pair of shoes is more than just an accessory; it's a foundation for your day, a statement of your style, and a companion on your journey.
            </p>
            <p>
              Our mission is to provide an unparalleled selection of high-quality, authentic shoes from the world's leading brands, combined with an exceptional customer experience. We meticulously curate our collection to bring you the latest trends, timeless classics, and high-performance athletic footwear all in one place.
            </p>
             <p>
              At SepatuHub, we are more than just a retailer; we are a community of shoe enthusiasts. We are dedicated to helping you find the perfect fit, style, and function to step up your game, whether you're hitting the court, the trail, or the city streets.
            </p>
          </div>
          <div className="aspect-square relative rounded-lg overflow-hidden shadow-xl">
             <Image
                src="https://images.unsplash.com/photo-1557161026-4037852f72b2?w=800&h=800&fit=crop"
                alt="A collection of various stylish shoes"
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover"
                data-ai-hint="shoe collection"
              />
          </div>
        </div>
      </div>
    </div>
  );
}
