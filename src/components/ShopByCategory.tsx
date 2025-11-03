import categoryPhones from "@/assets/category-phones.jpg";
import categorySpeakers from "@/assets/category-speakers.jpg";
import categoryLaptops from "@/assets/category-laptops.jpg";

const categories = [
  {
    id: 1,
    name: "Cell Phones",
    image: categoryPhones,
  },
  {
    id: 2,
    name: "Speakers & Headphones",
    image: categorySpeakers,
  },
  {
    id: 3,
    name: "Laptops & Tablets",
    image: categoryLaptops,
  },
];

export const ShopByCategory = () => {
  return (
    <section className="py-20 px-6 md:px-12 lg:px-20">
      <h2 className="text-3xl md:text-4xl font-light mb-12">Shop by Category</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map((category) => (
          <div
            key={category.id}
            className="group relative overflow-hidden rounded-sm cursor-pointer"
          >
            <div className="aspect-[4/3] relative">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-2xl font-medium text-background">
                {category.name}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
