import { Cog, Zap, Wind, Radio, Box, Warehouse } from 'lucide-react'

const machines = [
  { name: 'Screw Conveyor', icon: Cog, description: 'Efficient material handling' },
  { name: 'Belt Conveyor', icon: Radio, description: 'Smooth continuous transport' },
  { name: 'Bucket Elevator', icon: Warehouse, description: 'Vertical lifting solutions' },
  { name: 'Chain Conveyor', icon: Radio, description: 'Heavy-duty power transmission' },
  { name: 'Aspiration Ducting', icon: Wind, description: 'Air flow management' },
  { name: 'MS Spouting', icon: Box, description: 'Material flow control' },
]

export default function OurMachines() {
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Our Machines
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            We specialize in high-quality industrial machinery designed to enhance productivity and efficiency in your manufacturing operations.
          </p>
        </div>

        {/* Machine Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {machines.map((machine) => {
            const Icon = machine.icon
            return (
              <div
                key={machine.name}
                className="group relative bg-card border border-border rounded-lg p-6 sm:p-8 hover:shadow-lg hover:border-primary/50 transition-all duration-300 overflow-hidden"
              >
                {/* Background accent */}
                <div className="absolute -right-8 -top-8 w-24 h-24 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-all duration-300"></div>

                <div className="relative z-10">
                  <div className="w-14 h-14 bg-primary/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-all duration-300">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2">
                    {machine.name}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground">
                    {machine.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
