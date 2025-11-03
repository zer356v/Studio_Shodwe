import { Navbar } from "@/components/Navbar";
import speakerHero from "@/assets/speaker-hero.jpg";

export default function About() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="pt-24 pb-20">
        {/* Hero Section */}
        <div className="px-6 md:px-12 lg:px-20 mb-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-light mb-6">
                About Sparke
              </h1>
              <p className="text-lg text-muted-foreground mb-6">
                We are dedicated to bringing you the finest selection of electronics,
                carefully curated by our team of experts.
              </p>
              <p className="text-muted-foreground">
                Since our founding, we've been committed to providing exceptional
                quality, outstanding service, and the latest technology to enhance
                your digital lifestyle.
              </p>
            </div>
            <div className="aspect-square bg-secondary rounded-sm overflow-hidden">
              <img
                src={speakerHero}
                alt="About Sparke"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Mission Section */}
        <div className="bg-secondary py-20 px-6 md:px-12 lg:px-20 mb-20">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-light mb-6">Our Mission</h2>
            <p className="text-lg text-muted-foreground mb-4">
              To deliver premium electronics that combine cutting-edge technology
              with elegant design, making advanced technology accessible to everyone.
            </p>
            <p className="text-muted-foreground">
              We believe in the power of technology to transform lives and create
              meaningful connections in our digital world.
            </p>
          </div>
        </div>

        {/* Values Section */}
        <div className="px-6 md:px-12 lg:px-20">
          <h2 className="text-3xl md:text-4xl font-light mb-12 text-center">
            Our Values
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <h3 className="text-xl font-medium mb-4">Quality First</h3>
              <p className="text-muted-foreground">
                Every product is carefully selected and tested to meet our high
                standards of excellence.
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-medium mb-4">Customer Focus</h3>
              <p className="text-muted-foreground">
                Your satisfaction is our priority. We're here to help you find the
                perfect technology solutions.
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-medium mb-4">Innovation</h3>
              <p className="text-muted-foreground">
                We stay ahead of trends to bring you the latest and most innovative
                products in the market.
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer className="py-8 px-6 border-t border-border text-center text-sm text-muted-foreground">
        <p>© 2024 Sparke Electronics. All rights reserved.</p>
      </footer>
    </div>
  );
}
