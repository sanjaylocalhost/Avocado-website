export default function Gallery() {
  const categories = [
    { name: 'Farm Photos', emoji: '🌳', color: 'bg-green-100' },
    { name: 'Nursery Plants', emoji: '🌱', color: 'bg-emerald-100' },
    { name: 'Seed Collection', emoji: '🫒', color: 'bg-amber-100' },
    { name: 'Plantation Activities', emoji: '👨‍🌾', color: 'bg-yellow-100' },
    { name: 'Harvest Season', emoji: '🍐', color: 'bg-orange-100' },
  ];

  return (
    <div className="py-16 bg-gray-50">
      <div className="container-custom">
        <h1 className="text-4xl font-display font-bold text-center mb-4">Gallery</h1>
        <p className="text-center text-gray-600 mb-12">
          A glimpse into our avocado farming journey
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div key={index} className="relative group">
              <div className={`${category.color} rounded-2xl shadow-md overflow-hidden transition-transform duration-300 group-hover:scale-105`}>
                <div className="h-64 flex flex-col items-center justify-center p-8">
                  <div className="text-7xl mb-4">{category.emoji}</div>
                  <h3 className="text-2xl font-semibold text-gray-800 mb-2">{category.name}</h3>
                  <p className="text-gray-600 text-sm text-center">
                    Placeholder image - Add your own photos here
                  </p>
                </div>
              </div>
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 rounded-2xl" />
            </div>
          ))}
        </div>

        <div className="mt-12 bg-avocado-cream rounded-2xl p-8 text-center">
          <p className="text-lg text-gray-700">
            📸 <strong>Coming soon:</strong> Real photos from our farm, nursery, and harvest seasons.
          </p>
          <p className="text-sm text-gray-600 mt-2">
            Contact us to request specific photos or schedule a farm visit.
          </p>
        </div>
      </div>
    </div>
  );
}