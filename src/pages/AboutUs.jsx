import { Package, Plane, Search } from "lucide-react";
import { useState } from "react";

const products = [
  {
    image: "https://www.apple.com/newsroom/images/product/iphone/standard/Apple-iPhone-14-Pro-iPhone-14-Pro-Max-hero-220907_Full-Bleed-Image.jpg.large.jpg",
    title: "iPhone 16 Pro Max",
    brand: "Apple",
    landPrice: 45.99,
    airPrice: 65.99,
  },
  {
    image: "https://www.apple.com/newsroom/images/product/iphone/standard/Apple-iPhone-14-iPhone-14-Plus-hero-220907_Full-Bleed-Image.jpg.large.jpg",
    title: "iPhone 15",
    brand: "Apple",
    landPrice: 42.50,
    airPrice: 58.99,
  },
  {
    image: "https://www.apple.com/newsroom/images/product/iphone/standard/apple_iphone-13-pro_09142021_big.jpg.large.jpg",
    title: "iPhone 14",
    brand: "Apple",
    landPrice: 38.75,
    airPrice: 52.50,
  },
  {
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23e8f5e9' width='200' height='200'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='16' fill='%23666'%3ESamsung S24%3C/text%3E%3C/svg%3E",
    title: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    landPrice: 48.50,
    airPrice: 68.99,
  },
  {
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23e3f2fd' width='200' height='200'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='16' fill='%23666'%3ESamsung A54%3C/text%3E%3C/svg%3E",
    title: "Samsung Galaxy A54",
    brand: "Samsung",
    landPrice: 32.99,
    airPrice: 46.50,
  },
  {
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23fff3e0' width='200' height='200'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='16' fill='%23666'%3EOppo Find X7%3C/text%3E%3C/svg%3E",
    title: "Oppo Find X7 Pro",
    brand: "Oppo",
    landPrice: 41.99,
    airPrice: 59.99,
  },
  {
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23fce4ec' width='200' height='200'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='16' fill='%23666'%3EOppo Reno 11%3C/text%3E%3C/svg%3E",
    title: "Oppo Reno 11 Pro",
    brand: "Oppo",
    landPrice: 36.50,
    airPrice: 51.99,
  },
  {
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23f3e5f5' width='200' height='200'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='16' fill='%23666'%3EHuawei P60%3C/text%3E%3C/svg%3E",
    title: "Huawei P60 Pro",
    brand: "Huawei",
    landPrice: 43.99,
    airPrice: 62.50,
  },
  {
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23e0f2f1' width='200' height='200'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='16' fill='%23666'%3EHuawei Mate 60%3C/text%3E%3C/svg%3E",
    title: "Huawei Mate 60 Pro",
    brand: "Huawei",
    landPrice: 46.99,
    airPrice: 66.50,
  },
  {
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23e8eaf6' width='200' height='200'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='16' fill='%23666'%3EVivo X100%3C/text%3E%3C/svg%3E",
    title: "Vivo X100 Pro",
    brand: "Vivo",
    landPrice: 44.50,
    airPrice: 63.99,
  },
  {
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23fff9c4' width='200' height='200'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='16' fill='%23666'%3EVivo V30%3C/text%3E%3C/svg%3E",
    title: "Vivo V30 Pro",
    brand: "Vivo",
    landPrice: 37.99,
    airPrice: 53.50,
  },
  {
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23ffebee' width='200' height='200'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='16' fill='%23666'%3EHonor Magic 6%3C/text%3E%3C/svg%3E",
    title: "Honor Magic 6 Pro",
    brand: "Honor",
    landPrice: 42.99,
    airPrice: 60.99,
  },
  {
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23e1f5fe' width='200' height='200'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='16' fill='%23666'%3EHonor 90%3C/text%3E%3C/svg%3E",
    title: "Honor 90 Pro",
    brand: "Honor",
    landPrice: 34.99,
    airPrice: 49.50,
  },
];

const AboutUs = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState("All");

  const brands = ["All", "Apple", "Samsung", "Oppo", "Huawei", "Vivo", "Honor"];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.landPrice.toString().includes(searchTerm) ||
      product.airPrice.toString().includes(searchTerm) ||
      product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesBrand = selectedBrand === "All" || product.brand === selectedBrand;
    
    return matchesSearch && matchesBrand;
  });

  const displayProducts = selectedProduct ? [selectedProduct] : filteredProducts;

  const handleProductSelect = (product) => {
    setSelectedProduct(product);
    setSearchTerm(product.title);
    setShowDropdown(false);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setSelectedProduct(null);
    setShowDropdown(true);
  };

  const clearSearch = () => {
    setSearchTerm("");
    setSelectedProduct(null);
    setShowDropdown(false);
  };

  const handleBrandChange = (brand) => {
    setSelectedBrand(brand);
    setSelectedProduct(null);
  };

  const brandCount = (brand) => {
    if (brand === "All") return products.length;
    return products.filter(p => p.brand === brand).length;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">
            Our Phone Collection
          </h1>
          <p className="text-slate-600">
            Delivery pricing for various phone models
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-8">
          <div className="flex flex-wrap gap-2 mb-4 justify-center">
            {brands.map((brand) => (
              <button
                key={brand}
                onClick={() => handleBrandChange(brand)}
                className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
                  selectedBrand === brand
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105"
                    : "bg-white text-slate-700 hover:bg-slate-100 shadow"
                }`}
              >
                {brand} ({brandCount(brand)})
              </button>
            ))}
          </div>

          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by model, brand, or price..."
              value={searchTerm}
              onChange={handleSearchChange}
              onFocus={() => setShowDropdown(true)}
              className="w-full pl-12 pr-24 py-4 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none text-lg shadow-sm"
            />
            {searchTerm && (
              <button
                onClick={clearSearch}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 px-4 py-1 bg-slate-200 hover:bg-slate-300 rounded-lg text-sm font-medium transition-colors"
              >
                Clear
              </button>
            )}
          </div>

          {showDropdown && searchTerm && filteredProducts.length > 0 && (
            <div className="absolute w-full mt-2 bg-white rounded-xl shadow-2xl border border-slate-200 max-h-96 overflow-y-auto z-50">
              {filteredProducts.map((product, index) => (
                <div
                  key={index}
                  onClick={() => handleProductSelect(product)}
                  className="p-4 hover:bg-blue-50 cursor-pointer border-b border-slate-100 last:border-b-0 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-slate-800">{product.title}</p>
                        <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
                          {product.brand}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600">
                        Land: ${product.landPrice} | Air: ${product.airPrice}
                      </p>
                    </div>
                    <div className="text-blue-600 text-sm font-medium">Select</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {showDropdown && searchTerm && filteredProducts.length === 0 && (
            <div className="absolute w-full mt-2 bg-white rounded-xl shadow-2xl border border-slate-200 p-4 z-50">
              <p className="text-slate-600 text-center">No products found matching "{searchTerm}"</p>
            </div>
          )}
        </div>

        {displayProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-600 text-xl">No products found for {selectedBrand}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayProducts.map((product, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 flex items-center justify-center">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-48 h-48 object-contain"
                />
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-slate-800">
                    {product.title}
                  </h2>
                  <span className="px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-bold rounded-full">
                    {product.brand}
                  </span>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-100">
                    <div className="flex items-center gap-2">
                      <Package className="w-5 h-5 text-green-600" />
                      <span className="text-sm font-medium text-slate-700">
                        By Land
                      </span>
                    </div>
                    <span className="text-lg font-bold text-green-700">
                      ${product.landPrice}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-100">
                    <div className="flex items-center gap-2">
                      <Plane className="w-5 h-5 text-blue-600" />
                      <span className="text-sm font-medium text-slate-700">
                        By Air
                      </span>
                    </div>
                    <span className="text-lg font-bold text-blue-700">
                      ${product.airPrice}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        )}
      </div>
    </div>
  );
};

export default AboutUs;