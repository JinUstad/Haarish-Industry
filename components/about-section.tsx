import { CheckCircle2 } from 'lucide-react'

export default function AboutSection() {
  return (
    <section className="py-16 sm:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Image */}
          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-r from-primary/20 to-primary/10 rounded-lg blur-xl group-hover:blur-2xl transition-all duration-300"></div>
            <img
              src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&h=500&fit=crop"
              alt="HaarisH Industrial Machinery"
              className="relative w-full h-auto rounded-lg object-cover shadow-lg"
            />
          </div>

          {/* Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
              About <span className="text-primary">HaarisH</span>
            </h2>

            <p className="text-base sm:text-lg text-muted-foreground mb-6 leading-relaxed">
              HaarisH is a leading manufacturer of industrial machinery and equipment, dedicated to providing innovative solutions for the food processing, grain milling, and manufacturing sectors.
            </p>

            <p className="text-base sm:text-lg text-muted-foreground mb-8 leading-relaxed">
              With over a decade of expertise, we have successfully delivered more than 500 machines to satisfied clients across the globe. Our commitment to quality, reliability, and customer satisfaction drives every product we create.
            </p>

            <div className="space-y-4">
              {[
                'Premium Quality Manufacturing',
                'Advanced Engineering & Design',
                'Expert Technical Support',
                'Timely Delivery & Installation',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <span className="text-base sm:text-lg text-foreground">{item}</span>
                </div>
              ))}
            </div>

            <button className="mt-8 px-6 sm:px-8 py-3 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
