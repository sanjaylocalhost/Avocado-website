export default function Farming() {
  return (
    <div className="py-16 bg-gray-50">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-display font-bold text-center mb-12">Our Farming Practices</h1>

          <div className="space-y-8">
            {/* Farming Practices */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-semibold text-avocado-green mb-4">
                Sustainable Farming Methods
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                At Greenstone Avocado, we employ sustainable farming practices that ensure 
                the highest quality planting materials while protecting the environment.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-avocado-green mr-2">🌱</span>
                  <span><strong>Organic Cultivation:</strong> We use natural fertilizers and pest control methods.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-avocado-green mr-2">💧</span>
                  <span><strong>Water Conservation:</strong> Drip irrigation and rainwater harvesting systems.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-avocado-green mr-2">🌿</span>
                  <span><strong>Soil Health:</strong> Regular soil testing and crop rotation to maintain fertility.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-avocado-green mr-2">🐝</span>
                  <span><strong>Biodiversity:</strong> Promoting beneficial insects and maintaining natural habitats.</span>
                </li>
              </ul>
            </div>

            {/* Farmer Support */}
            <div className="bg-avocado-dark text-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-semibold mb-4">Farmer Support Program</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                We provide comprehensive support to our farmers throughout their avocado farming journey.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white/10 p-4 rounded-lg">
                  <h3 className="font-semibold mb-2">📚 Training</h3>
                  <p className="text-sm text-gray-300">Workshops on best practices, pest management, and harvesting techniques.</p>
                </div>
                <div className="bg-white/10 p-4 rounded-lg">
                  <h3 className="font-semibold mb-2">🔬 Quality Control</h3>
                  <p className="text-sm text-gray-300">Regular quality checks and certification of planting materials.</p>
                </div>
                <div className="bg-white/10 p-4 rounded-lg">
                  <h3 className="font-semibold mb-2">📞 Technical Support</h3>
                  <p className="text-sm text-gray-300">Expert advice and guidance via phone, email, or on-site visits.</p>
                </div>
                <div className="bg-white/10 p-4 rounded-lg">
                  <h3 className="font-semibold mb-2">🤝 Market Access</h3>
                  <p className="text-sm text-gray-300">Connecting farmers with markets and buyers for their produce.</p>
                </div>
              </div>
            </div>

            {/* FAQ Section */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-semibold text-avocado-green mb-6">
                Frequently Asked Questions
              </h2>
              
              <div className="space-y-4">
                <FaqItem 
                  question="How long does it take for avocado seeds to germinate?"
                  answer="Avocado seeds typically germinate within 4-8 weeks under optimal conditions. We recommend keeping the soil moist and providing adequate warmth and sunlight."
                />
                <FaqItem 
                  question="When is the best time to plant avocado saplings?"
                  answer="The best time to plant avocado saplings is at the beginning of the rainy season, usually March-April or October-November in Kenya, to ensure adequate water for establishment."
                />
                <FaqItem 
                  question="What is the ideal spacing for avocado trees?"
                  answer="For optimal growth, space avocado trees 8-10 meters apart to allow for proper canopy development and air circulation."
                />
                <FaqItem 
                  question="How soon do avocado trees start producing fruit?"
                  answer="Grafted avocado trees typically start producing fruit within 2-3 years, while trees grown from seeds may take 5-10 years to bear fruit."
                />
                <FaqItem 
                  question="Do you provide delivery services?"
                  answer="Yes, we offer delivery services across Kenya. Contact us for specific delivery options and rates based on your location."
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const FaqItem = ({ question, answer }) => (
  <div className="border-b border-gray-200 pb-4">
    <h3 className="font-semibold text-lg mb-2">{question}</h3>
    <p className="text-gray-600">{answer}</p>
  </div>
);