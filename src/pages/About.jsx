// import { AvocadoLogo } from '../components/AvocadoLogo';

export default function About() {
  return (
    <div className="py-16 bg-gray-50">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center space-x-4 mb-8">
            {/* <AvocadoLogo size="lg" /> */}
            <h1 className="text-4xl font-display font-bold text-center">About Us</h1>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-avocado-green mb-4">Our Story</h2>
              <p className="text-gray-700 leading-relaxed">
                Greenstone Avocado Farm & Nursery is a family-owned enterprise dedicated to 
                providing premium avocado seeds and saplings to farmers across Kenya. 
                Established in 2010, we have grown from a small nursery to a leading supplier 
                of certified avocado planting materials.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-avocado-green mb-4">Our Mission</h2>
              <p className="text-gray-700 leading-relaxed">
                To empower farmers with access to high-quality, disease-free avocado 
                planting materials and expert knowledge, contributing to sustainable 
                agriculture and improved livelihoods in the region.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-avocado-green mb-4">Why Choose Us</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-avocado-cream p-4 rounded-lg">
                  <h3 className="font-semibold mb-2">✓ Certified Quality</h3>
                  <p className="text-sm text-gray-600">All our seeds and saplings are certified by agricultural authorities.</p>
                </div>
                <div className="bg-avocado-cream p-4 rounded-lg">
                  <h3 className="font-semibold mb-2">✓ Expert Support</h3>
                  <p className="text-sm text-gray-600">Ongoing technical support and guidance for farmers.</p>
                </div>
                <div className="bg-avocado-cream p-4 rounded-lg">
                  <h3 className="font-semibold mb-2">✓ Sustainable Practices</h3>
                  <p className="text-sm text-gray-600">Environmentally sustainable farming methods.</p>
                </div>
                <div className="bg-avocado-cream p-4 rounded-lg">
                  <h3 className="font-semibold mb-2">✓ Community Impact</h3>
                  <p className="text-sm text-gray-600">Supporting local farmers and contributing to food security.</p>
                </div>
              </div>
            </div>

            <div className="bg-avocado-dark text-white p-8 rounded-xl text-center">
              <p className="text-xl font-display italic">
                "Growing together for a greener future"
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}