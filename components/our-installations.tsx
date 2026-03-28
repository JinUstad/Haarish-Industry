import { MapPin } from 'lucide-react'

const installations = [
  {
    title: 'Atta Chakki Plant',
    description: 'Modern wheat grinding facility with advanced machinery',
    image: 'https://images.unsplash.com/photo-1581092162562-40038f56c539?w=400&h=300&fit=crop',
  },
  {
    title: 'Rice Mill Plant',
    description: 'Fully automated rice processing and packaging unit',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=300&fit=crop',
  },
  {
    title: 'Flour Mill Plant',
    description: 'State-of-the-art flour milling with quality control',
    image: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=400&h=300&fit=crop',
  },
  {
    title: 'Maize Mill Plant',
    description: 'Efficient maize processing and storage facility',
    image: 'https://images.unsplash.com/photo-1581092162562-40038f56c539?w=400&h=300&fit=crop',
  },
]

export default function OurInstallations() {
  return (
    <section className="py-16 sm:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Our Installations
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Showcasing our successful projects across various industrial sectors
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {installations.map((installation) => (
            <div
              key={installation.title}
              className="group bg-card border border-border rounded-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-48 sm:h-52">
                <img
                  src={installation.image}
                  alt={installation.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-300"></div>
              </div>

              {/* Content */}
              <div className="p-5 sm:p-6">
                <div className="flex items-start gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                  <h3 className="text-lg sm:text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                    {installation.title}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  {installation.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
