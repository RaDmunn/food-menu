const slugify = (name) => name.toLowerCase().normalize("NFKD")
  .replace(/[\u0300-\u036f]/g, "").replace(/&/g, "")
  .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const dish = (name, description, price, ingredients, allergens, servingSize, preparationTime, extra = {}) => ({
  name, description, price, ingredients: ingredients.split(", "), allergens, servingSize, preparationTime,
  images: [`/img/demo-dishes/${slugify(name)}.webp`], status: "available", ...extra,
});
const wine = (name, description, price, variety, bottlePrice) => dish(name, description, price, variety, ["Sulfites"], "150 ml", 2, {
  containsAlcohol: true,
  sizes: [{ name: "Glass", price, volume: 150 }, { name: "Bottle", price: bottlePrice, volume: 750 }],
  defaultSize: "Glass",
});
const coffee = (name, description, price, ingredients, allergens, volume, extra = {}) => dish(name, description, price, ingredients, allergens, `${volume} ml`, 4, extra);
const category = (name, description, items) => ({ name, description, isActive: true, items });
const section = (name, description, categories) => ({ name, description, isActive: true, categories });
const menu = (name, slug, description, sections, oldSlug) => ({ name, slug, description, sections, oldSlug, coverImage: `/img/demo-covers/${slug}.webp` });
const days = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
const hours = (weekday, weekend) => days.map((day, i) => {
  const [open, close] = i >= 4 ? weekend : weekday;
  return { day, open, close, isClosed: false };
});
const veg = { isVegetarian: true };
const vegan = { isVegan: true, isVegetarian: true };
const popular = { isPopular: true, tags: ["Bestseller"] };
const recommended = { isRecommended: true, tags: ["Chef's Choice"] };

export const venues = [
  {
    name: "Atelier Verde Demo", slug: "atelier-verde-demo",
    description: "A contemporary European bistro inspired by the seasons. Fresh produce, handmade pasta and relaxed plates to share in a green, light-filled dining room.",
    cuisineType: ["European", "Italian", "Mediterranean"],
    address: { street: "Strada Verde 12", city: "Bucharest", country: "Romania", zipCode: "010101" },
    contact: { email: "atelier.verde@example.com" }, features: ["WiFi", "Outdoor Seating", "Reservations", "Vegetarian Options"],
    workingHours: hours(["11:30", "22:00"], ["11:30", "23:00"]),
    menus: [
      menu("Spring Menu", "spring-menu", "Seasonal vegetables, handmade pasta and bright citrus desserts, paired with a glass of wine or fresh coffee.", [
        section("Food", "Fresh spring dishes prepared in our kitchen.", [
          category("Vegetables", "Seasonal produce and lighter plates.", [
            dish("Roasted seasonal vegetables", "Caramelised spring vegetables over whipped ricotta, herbs and toasted sunflower seeds.", 9, "Carrots, courgette, ricotta, sunflower seeds, parsley, olive oil", ["Dairy"], "280 g", 18, {...veg, ...recommended, calories: 310, nutritionalInfo: { protein: 11, carbs: 29, fat: 17 }}),
            dish("Whipped ricotta & greens", "Creamy whipped ricotta topped with tender greens, lemon zest and fragrant herbs.", 11, "Ricotta, spinach, peas, lemon, chives, olive oil", ["Dairy"], "260 g", 12, veg),
            dish("Garden plate", "Roasted roots, leafy greens and toasted seeds with lemon dressing.", 10, "Beetroot, carrots, kale, pumpkin seeds, lemon, olive oil", [], "290 g", 16, {...vegan, isGlutenFree: true}),
          ]),
          category("Pasta", "Handmade ribbons of pasta and seasonal sauces.", [
            dish("Mushroom tagliatelle", "Silky fresh pasta tossed with wild mushrooms, garlic, butter and aged parmesan.", 15, "Tagliatelle, mushrooms, garlic, butter, parmesan, thyme", ["Gluten", "Eggs", "Dairy"], "320 g", 20, popular),
            dish("Wild mushroom pappardelle", "Wide ribbons with slow-cooked woodland mushrooms, rich pan sauce and parmesan.", 17, "Pappardelle, porcini, shiitake, cream, parmesan, shallots", ["Gluten", "Eggs", "Dairy"], "330 g", 22),
            dish("Herb butter tagliatelle", "Fresh pasta coated in herb butter with lemon, parsley and vegetarian hard cheese.", 14, "Tagliatelle, butter, parsley, lemon, vegetarian hard cheese", ["Gluten", "Eggs", "Dairy"], "300 g", 16, veg),
          ]),
          category("Dessert", "Sweet finishes with citrus and crisp pastry.", [
            dish("Lemon meringue tart", "Buttery pastry filled with bright lemon curd and toasted meringue.", 8, "Wheat flour, butter, eggs, lemon, sugar", ["Gluten", "Eggs", "Dairy"], "130 g", 8, veg),
            dish("Lemon tart slice", "A generous slice of silky lemon tart with crisp pastry and lightly torched meringue.", 8, "Wheat flour, butter, eggs, lemon, sugar", ["Gluten", "Eggs", "Dairy"], "150 g", 7, veg),
          ]),
        ]),
        section("Drinks", "Wine and coffee to complement the meal.", [
          category("Wine", "House wines available by the glass or bottle.", [
            wine("House red", "Soft, fruit-led red with plum notes and a gentle finish.", 7, "Red wine blend", 30),
            wine("House white", "Crisp, citrus-led white with a refreshing mineral finish.", 7, "White wine blend", 30),
          ]),
          category("Coffee", "Freshly ground coffee, prepared to order.", [
            coffee("Espresso", "A rich, short espresso with notes of dark chocolate and roasted nuts.", 3, "Espresso coffee", [], 30, vegan),
            coffee("Cappuccino", "Double espresso topped with silky steamed whole milk and delicate microfoam.", 5, "Espresso coffee, whole milk", ["Dairy"], 180, veg),
          ]),
        ]),
      ], "lunch"),
      menu("Summer Menu", "summer-menu", "Sun-kissed pizza, sharing boards, summer pasta and chilled drinks for terrace evenings.", [
        section("Food", "Easy-going dishes for sharing and summer dining.", [
          category("To share", "Boards and small plates for the table.", [
            dish("Cheese & charcuterie", "A generous board of cured meats, cheeses, olives and crusty sourdough.", 17, "Prosciutto, salami, cheese, olives, sourdough", ["Dairy", "Gluten"], "330 g · serves 2", 12, recommended),
            dish("Artisan cheese board", "Vegetarian artisan cheeses with grapes, figs, walnuts and honey.", 16, "Vegetarian cheeses, grapes, figs, walnuts, honey", ["Dairy", "Nuts"], "280 g · serves 2", 8, veg),
            dish("Warm vegetable platter", "Charred vegetables with herbed ricotta and a balsamic finish.", 12, "Peppers, courgette, aubergine, ricotta, balsamic vinegar", ["Dairy", "Sulfites"], "300 g", 18, veg),
          ]),
          category("Pizza", "Hand-stretched dough and generous toppings.", [
            dish("Margherita pizza", "Classic tomato sauce, milky mozzarella and fragrant fresh basil.", 14, "Pizza dough, tomato sauce, mozzarella, basil, olive oil", ["Gluten", "Dairy"], "30 cm", 18, {...veg, ...popular, calories: 800, nutritionalInfo: { protein: 30, carbs: 107, fat: 28 }}),
            dish("Garden pizza", "Roasted garden vegetables, mozzarella, tomato and herbs on a crisp base.", 16, "Pizza dough, mozzarella, peppers, courgette, tomato, basil", ["Gluten", "Dairy"], "30 cm", 20, veg),
            dish("Basil & mozzarella pizza", "Slow-cooked tomato sauce with fresh mozzarella, basil and extra virgin olive oil.", 15, "Pizza dough, tomatoes, mozzarella, basil, olive oil", ["Gluten", "Dairy"], "30 cm", 18, veg),
          ]),
          category("Pasta", "Fresh pasta inspired by the summer garden.", [
            dish("Lemon asparagus linguine", "Linguine with tender asparagus, lemon zest, parsley and parmesan in a light butter sauce.", 16, "Linguine, asparagus, lemon, butter, parsley, parmesan", ["Gluten", "Dairy"], "310 g", 17, {...recommended, isNewItem: true}),
            dish("Parmesan mushroom pasta", "Fresh ribbons in creamy mushroom sauce with aged parmesan and cracked pepper.", 17, "Pasta, mushrooms, cream, parmesan, pepper", ["Gluten", "Eggs", "Dairy"], "320 g", 20),
          ]),
          category("Dessert", "Chilled and fruity summer sweets.", [
            dish("Strawberry panna cotta", "Silky vanilla cream with fresh strawberries and berry compote.", 8, "Cream, milk, gelatin, vanilla, strawberries, sugar", ["Dairy"], "160 g", 5, { isNewItem: true }),
          ]),
        ]),
        section("Drinks", "Fresh wines and cold coffee for the terrace.", [
          category("Wine", "Italian wines with summer-friendly character.", [
            wine("Montepulciano rosso", "Medium-bodied Italian red with ripe cherry and soft spice.", 8, "Montepulciano red wine", 34),
            wine("Vermentino bianco", "A bright, dry white with citrus and subtle herbal notes.", 8, "Vermentino white wine", 34),
          ]),
          category("Coffee", "Cold coffee with a refreshing finish.", [
            coffee("Iced espresso tonic", "Double espresso over chilled tonic, ice and a fresh citrus twist.", 6, "Espresso coffee, tonic water, lemon, ice", [], 250, {...vegan, isNewItem: true}),
          ]),
        ]),
      ], "dinner"),
    ],
  },
  {
    name: "Morning Theory Demo", slug: "morning-theory-demo",
    description: "A bright neighbourhood café for slow mornings, speciality coffee and thoughtful baking. Fresh pastries, colourful brunch plates and a sweet counter are served all day.",
    cuisineType: ["Cafe", "Bakery", "European"], address: { street: "Strada Cafelei 8", city: "Bucharest", country: "Romania", zipCode: "010102" },
    contact: { email: "morning.theory@example.com" }, features: ["WiFi", "Takeout", "Outdoor Seating", "Vegetarian Options"],
    workingHours: hours(["07:30", "17:00"], ["08:00", "18:00"]),
    menus: [
      menu("Spring Breakfast", "spring-breakfast", "Freshly baked pastries, spring garden brunch and speciality espresso drinks to start the day.", [
        section("Food", "Fresh baking and nourishing breakfast plates.", [
          category("Pastries", "Baked in the morning and served warm when possible.", [
            dish("Butter croissant", "A golden, flaky all-butter croissant with a delicate honeycomb crumb.", 4, "Wheat flour, butter, milk, yeast, egg", ["Gluten", "Dairy", "Eggs"], "85 g", 4, {...veg, ...popular, calories: 340, nutritionalInfo: { protein: 7, carbs: 36, fat: 19 }}),
            dish("Blueberry muffin", "A tender vanilla muffin with juicy blueberries and a light crumble topping.", 4.5, "Wheat flour, blueberries, butter, egg, milk, sugar", ["Gluten", "Dairy", "Eggs"], "115 g", 4, {...veg, isNewItem: true}),
            dish("Almond croissant", "A crisp croissant filled with almond frangipane and toasted almond flakes.", 5, "Wheat flour, butter, almonds, eggs, milk, sugar", ["Gluten", "Dairy", "Eggs", "Nuts"], "110 g", 5, veg),
            dish("Warm pastry basket", "Three freshly warmed pastries with fruit preserves for the table.", 10, "Wheat flour, butter, milk, eggs, fruit jam", ["Gluten", "Dairy", "Eggs"], "255 g · serves 2", 7, {...veg, ...recommended}),
          ]),
          category("Brunch plates", "Seasonal vegetables and hearty morning dishes.", [
            dish("Seasonal vegetable brunch", "Roasted vegetables, a soft poached egg, leafy greens and creamy ricotta.", 12, "Egg, peppers, tomatoes, leafy greens, ricotta, olive oil", ["Eggs", "Dairy"], "320 g", 18, veg),
            dish("Roasted garden plate", "Warm seasonal vegetables, herbs and soft ricotta over a fresh green salad.", 13, "Carrots, squash, peppers, ricotta, rocket, herbs", ["Dairy"], "310 g", 16, veg),
            dish("Mushroom brunch pasta", "Silky fresh pasta with sautéed mushrooms, cream and shaved parmesan.", 15, "Pasta, mushrooms, cream, parmesan, chives", ["Gluten", "Eggs", "Dairy"], "300 g", 19),
          ]),
          category("Sweet counter", "A lighter sweet option for breakfast.", [
            dish("Honey yogurt granola", "Thick Greek yogurt, toasted granola, berries and a drizzle of honey.", 8, "Greek yogurt, oats, almonds, berries, honey", ["Dairy", "Gluten", "Nuts"], "250 g", 7, {...veg, isNewItem: true}),
          ]),
        ]),
        section("Drinks", "Speciality espresso drinks to start the day.", [
          category("Coffee", "House espresso, classic and dairy-free options.", [
            coffee("Oat cappuccino", "Double espresso blended with silky steamed oat drink and fine microfoam.", 5.5, "Espresso coffee, oat drink", ["Gluten"], 180, {...vegan, ...recommended}),
            coffee("Cortado", "Equal parts espresso and warm steamed milk, balanced and intense.", 4, "Espresso coffee, whole milk", ["Dairy"], 100, veg),
            coffee("Flat white", "A double ristretto with velvety steamed milk and a thin layer of microfoam.", 5, "Espresso coffee, whole milk", ["Dairy"], 160, {...veg, ...popular}),
            coffee("Latte", "Smooth espresso with a generous pour of steamed milk.", 5, "Espresso coffee, whole milk", ["Dairy"], 250, {...veg, sizes: [{ name: "Regular", price: 5, volume: 250 }, { name: "Large", price: 6, volume: 350 }], defaultSize: "Regular"}),
          ]),
        ]),
      ], "breakfast"),
      menu("Weekend Specials", "weekend-specials", "A leisurely brunch collection with rich pastries, eggs Benedict, homemade cakes and signature cafe drinks.", [
        section("Food", "Weekend baking, sweet treats and brunch classics.", [
          category("Bakery", "Our favourite weekend pastries.", [
            dish("Pain au chocolat", "Golden laminated pastry wrapped around two bars of dark chocolate.", 5, "Wheat flour, butter, dark chocolate, milk, egg, yeast", ["Gluten", "Dairy", "Eggs"], "100 g", 5, veg),
            dish("Pistachio danish", "Flaky pastry with velvety pistachio filling and crushed toasted pistachios.", 6, "Wheat flour, butter, pistachios, eggs, milk", ["Gluten", "Dairy", "Eggs", "Nuts"], "120 g", 5, {...veg, isNewItem: true}),
            dish("Croissant basket", "Three warm butter croissants served with a small pot of fruit jam.", 11, "Wheat flour, butter, milk, eggs, yeast, fruit jam", ["Gluten", "Dairy", "Eggs"], "255 g · serves 2", 7, {...veg, ...recommended}),
          ]),
          category("Cake counter", "House-made sweet slices and small cakes.", [
            dish("Basque cheesecake", "A gently burnt caramelised top and a soft, creamy cheesecake centre.", 8, "Cream cheese, cream, eggs, sugar, wheat flour", ["Dairy", "Eggs", "Gluten"], "150 g", 5, {...veg, ...popular}),
            dish("Raspberry financier", "A small buttery almond cake baked with tart fresh raspberries.", 5, "Almond flour, wheat flour, butter, egg whites, raspberries, sugar", ["Nuts", "Gluten", "Dairy", "Eggs"], "85 g", 4, veg),
          ]),
          category("Brunch plates", "A satisfying late breakfast.", [
            dish("Ricotta & roasted vegetables", "Colourful roasted vegetables over whipped ricotta with fresh herbs.", 13, "Ricotta, carrots, peppers, courgette, parsley, olive oil", ["Dairy"], "310 g", 16, veg),
            dish("Eggs Benedict", "Poached eggs, smoked ham and lemon hollandaise on toasted English muffins.", 14, "Eggs, English muffin, ham, butter, lemon", ["Eggs", "Gluten", "Dairy"], "300 g", 20, {...popular, calories: 590, nutritionalInfo: { protein: 25, carbs: 35, fat: 39 }}),
          ]),
        ]),
        section("Drinks", "Speciality coffee and a vibrant matcha option.", [
          category("Coffee", "Weekend espresso specials and iced drinks.", [
            coffee("Mocha", "Espresso, dark chocolate and steamed milk topped with cocoa.", 6, "Espresso coffee, dark chocolate, whole milk, cocoa", ["Dairy"], 220, veg),
            coffee("Cold brew", "Slow-steeped coffee served chilled over ice for a smooth, mellow flavour.", 5, "Cold brew coffee, ice", [], 250, vegan),
            coffee("Piccolo latte", "A concentrated ristretto softened with a small pour of steamed milk.", 4.5, "Espresso coffee, whole milk", ["Dairy"], 90, veg),
            coffee("Matcha latte", "Vibrant matcha whisked with milk and served over ice.", 6.5, "Matcha powder, whole milk, ice", ["Dairy"], 250, {...veg, isNewItem: true, tags: ["Staff Pick"]}),
          ]),
        ]),
      ], "coffee-and-sweets"),
    ],
  },
  {
    name: "Vesper Wine Bar Demo", slug: "vesper-wine-bar-demo",
    description: "An intimate European wine bar for small plates, thoughtful pairings and unhurried evenings. Discover selected wines by the glass alongside seasonal dishes to share.",
    cuisineType: ["Bar", "European", "Mediterranean"], address: { street: "Strada Viței 21", city: "Bucharest", country: "Romania", zipCode: "010103" },
    contact: { email: "vesper.wine@example.com" }, features: ["WiFi", "Reservations", "Outdoor Seating", "Wine Selection"],
    workingHours: hours(["16:00", "23:30"], ["15:00", "23:59"]),
    menus: [
      menu("Autumn Tasting", "autumn-tasting", "Rich autumn plates, cured meats, seasonal pumpkin and thoughtfully selected red and white wines.", [
        section("Food", "Warm, comforting dishes to accompany our wine selection.", [
          category("Boards", "Carefully assembled boards for sharing.", [
            dish("Cheese & charcuterie board", "Artisan cheeses, cured meats, grapes, olives, walnuts and crisp crackers.", 19, "Cheese, salami, prosciutto, grapes, olives, walnuts, crackers", ["Dairy", "Nuts", "Gluten"], "350 g · serves 2", 12, { isRecommended: true, tags: ["Wine Pairing"], calories: 865, nutritionalInfo: { protein: 39, carbs: 40, fat: 61 } }),
            dish("Artisan cheese selection", "Three artisan cheeses with seasonal fruit and crisp sourdough bread.", 16, "Artisan cheeses, figs, grapes, sourdough", ["Dairy", "Gluten"], "260 g", 10),
            dish("Cured meats & olives", "A generous plate of carefully selected cured meats, olives and rosemary.", 17, "Prosciutto, salami, coppa, olives, rosemary", [], "250 g", 8),
          ]),
          category("Warm plates", "Seasonal dishes designed for the table.", [
            dish("Roast pumpkin & feta", "Golden roasted pumpkin wedges with tangy feta, fresh thyme and a drizzle of honey.", 11, "Pumpkin, feta, thyme, honey, olive oil", ["Dairy"], "250 g", 18, {...veg, isNewItem: true}),
            dish("Truffle arancini", "Crisp risotto bites with mushroom, black truffle and a melting mozzarella centre.", 13, "Risotto rice, mushrooms, truffle, mozzarella, egg, breadcrumbs", ["Dairy", "Eggs", "Gluten"], "3 pieces · 210 g", 16, {...veg, ...popular}),
            dish("Braised beef crostini", "Slow-braised beef piled on toasted sourdough with parsley and a rich pan jus.", 15, "Beef, sourdough, onion, stock, parsley, red wine", ["Gluten", "Celery", "Sulfites"], "230 g", 15),
            dish("Garden vegetable plate", "Roasted autumn roots, fresh herbs and crunchy toasted seeds.", 11, "Beetroot, carrots, squash, pumpkin seeds, herbs, olive oil", [], "280 g", 17, {...vegan, isGlutenFree: true}),
          ]),
          category("Dessert", "A rich, small finish to the tasting.", [
            dish("Dark chocolate pot", "Velvety dark chocolate pot de crème with a pinch of flaky sea salt.", 8, "Dark chocolate, cream, egg yolk, sugar, sea salt", ["Dairy", "Eggs"], "120 g", 5, veg),
          ]),
        ]),
        section("Drinks", "Selected wines and after-dinner coffee.", [
          category("By the glass", "Classic wines available by the glass or bottle.", [
            wine("Pinot noir", "Elegant red with red cherry, earthy undertones and silky tannins.", 9, "Pinot Noir red wine", 39),
            wine("Chardonnay", "Golden white with orchard fruit, vanilla and a smooth finish.", 9, "Chardonnay white wine", 39),
            wine("House rosé", "Dry, light rosé with notes of strawberry and a fresh finish.", 8, "Rosé wine blend", 34),
          ]),
          category("Coffee", "A small, intense after-dinner coffee.", [
            coffee("Ristretto", "A short, concentrated espresso with a rich, rounded flavour.", 3, "Espresso coffee", [], 20, vegan),
          ]),
        ]),
      ], "small-plates"),
      menu("Summer Evenings", "summer-evenings", "Light sharing plates, grilled seafood, crisp flatbreads and refreshing wines for long summer evenings.", [
        section("Food", "Fresh dishes to share on the terrace.", [
          category("To share", "Bright, refreshing starters for the table.", [
            dish("Burrata & peaches", "Creamy burrata, grilled summer peaches and fragrant basil with olive oil.", 15, "Burrata, peaches, basil, olive oil, balsamic vinegar", ["Dairy", "Sulfites"], "270 g", 12, {...veg, ...recommended, calories: 390, nutritionalInfo: { protein: 14, carbs: 25, fat: 26 }}),
            dish("Cheese selection", "A selection of artisan cheeses with pears, grapes and walnuts.", 16, "Artisan cheeses, pears, grapes, walnuts", ["Dairy", "Nuts"], "250 g", 8),
            dish("Roasted vegetable board", "A colourful board of grilled courgette, peppers and aubergine with herbed ricotta.", 12, "Courgette, peppers, aubergine, ricotta, herbs", ["Dairy"], "310 g", 18, veg),
          ]),
          category("From the kitchen", "Flatbreads and seafood from the grill.", [
            dish("Prosciutto flatbread", "Crisp flatbread topped with prosciutto, rocket, parmesan and olive oil.", 14, "Flatbread, prosciutto, rocket, parmesan, olive oil", ["Gluten", "Dairy"], "300 g", 17),
            dish("Fig & goat cheese flatbread", "Fresh figs, creamy goat cheese, rocket and toasted pistachios on crisp flatbread.", 16, "Flatbread, figs, goat cheese, rocket, pistachios, honey", ["Gluten", "Dairy", "Nuts"], "310 g", 18, {...veg, isNewItem: true}),
            dish("Prawn & lemon skewers", "Grilled prawns with charred lemon, garlic and fragrant parsley.", 17, "Prawns, lemon, garlic, parsley, olive oil", ["Shellfish"], "240 g", 15, {...popular, isGlutenFree: true}),
          ]),
          category("Dessert", "A citrus finish for summer evenings.", [
            dish("Lemon tart", "Crisp tart shell with smooth lemon filling and lightly toasted meringue.", 8, "Wheat flour, butter, lemon, eggs, sugar", ["Gluten", "Dairy", "Eggs"], "130 g", 5, veg),
          ]),
        ]),
        section("Drinks", "Terrace wines and alcohol-free refreshments.", [
          category("Wine", "Fresh and expressive summer wines.", [
            wine("Gamay", "A light, juicy red with raspberry and cherry, served slightly chilled.", 9, "Gamay red wine", 38),
            wine("Albariño", "A zesty Atlantic white with peach, citrus and a salty mineral note.", 9, "Albariño white wine", 39),
            wine("Provençal rosé", "A pale, dry rosé with summer berries and a clean, crisp finish.", 9, "Provençal rosé wine", 38),
          ]),
          category("Alcohol-free", "Fresh alternatives to wine.", [
            dish("Sparkling elderflower", "Chilled elderflower soda with fresh lemon, delicate floral notes and ice.", 6, "Sparkling water, elderflower cordial, lemon, ice", [], "250 ml", 3, {...vegan, isNewItem: true}),
          ]),
        ]),
      ], "drinks"),
    ],
  },
  {
    name: "Linden & Stone Trattoria Demo", slug: "linden-stone-demo", oldSlug: "restaurant-test-1",
    description: "A warm neighbourhood Italian trattoria in Munich, bringing classic handmade dishes, stone-baked pizza, and a relaxed aperitivo tradition to the table.",
    cuisineType: ["Italian", "Pizza", "Mediterranean"], address: { street: "Lindenhof 14", city: "Munich", state: "Bavaria", zipCode: "80331", country: "Germany" },
    contact: { email: "linden.stone@example.com" }, features: ["WiFi", "Reservations", "Takeout", "Vegetarian Options", "Family Friendly"],
    workingHours: hours(["12:00", "22:00"], ["12:00", "23:00"]),
    menus: [
      menu("Trattoria Classics", "trattoria-classics", "Italian favourites, golden antipasti, handmade pasta, stone-baked pizza and timeless desserts.", [
        section("Food", "Classic Italian dishes for lunch and dinner.", [
          category("Antipasti", "Traditional starters to begin the meal.", [
            dish("Caprese salad", "Ripe tomatoes, fresh mozzarella and basil with extra virgin olive oil.", 10, "Tomatoes, mozzarella, basil, olive oil", ["Dairy"], "240 g", 8, {...veg, isGlutenFree: true}),
            dish("Tomato bruschetta", "Grilled sourdough with juicy diced tomatoes, basil, garlic and olive oil.", 8, "Sourdough, tomatoes, garlic, basil, olive oil", ["Gluten"], "3 pieces · 180 g", 10, vegan),
            dish("Tomato arancini", "Golden fried risotto balls with tomato sauce and a melting mozzarella centre.", 11, "Risotto rice, tomatoes, mozzarella, egg, breadcrumbs", ["Gluten", "Dairy", "Eggs"], "3 pieces · 210 g", 14, {...veg, ...recommended}),
          ]),
          category("Main courses", "Comforting dishes from the Italian kitchen.", [
            dish("Gnocchi alla sorrentina", "Soft potato gnocchi baked with tomato sauce, mozzarella and fresh basil.", 16, "Potato gnocchi, wheat flour, tomatoes, mozzarella, basil", ["Gluten", "Dairy"], "330 g", 22, {...veg, ...popular, calories: 585, nutritionalInfo: { protein: 22, carbs: 79, fat: 20 }}),
            dish("Pollo al limone", "Tender chicken breast in a fragrant lemon pan sauce with roasted potatoes.", 19, "Chicken breast, lemon, potatoes, butter, parsley", ["Dairy"], "360 g", 25, { isGlutenFree: true }),
            dish("Seafood risotto", "Creamy arborio rice with prawns, mussels, aromatic stock and lemon.", 22, "Arborio rice, prawns, mussels, fish stock, white wine, lemon, butter", ["Shellfish", "Molluscs", "Fish", "Sulfites", "Dairy"], "340 g", 26, recommended),
          ]),
          category("Pizza", "Stone-baked pizzas with a light, crisp crust.", [
            dish("Diavola pizza", "Tomato sauce, mozzarella and spicy Italian salami with a hint of chilli.", 16, "Pizza dough, tomato sauce, mozzarella, spicy salami, chilli", ["Gluten", "Dairy"], "30 cm", 19, {...popular, isSpicy: true, spicyLevel: 3}),
            dish("Four cheese pizza", "A creamy blend of mozzarella, gorgonzola, fontina and parmesan.", 17, "Pizza dough, mozzarella, gorgonzola, fontina, parmesan", ["Gluten", "Dairy"], "30 cm", 19),
          ]),
          category("Dessert", "Classic Italian sweet finishes.", [
            dish("Tiramisu", "Espresso-soaked ladyfingers layered with mascarpone cream and cocoa.", 8, "Ladyfingers, espresso, mascarpone, eggs, cocoa, sugar", ["Gluten", "Dairy", "Eggs"], "150 g", 5, {...veg, ...popular}),
            dish("Pistachio gelato", "Two scoops of creamy pistachio gelato with toasted chopped pistachios.", 7, "Milk, cream, pistachios, sugar", ["Dairy", "Nuts"], "140 g", 4, veg),
          ]),
        ]),
        section("Drinks", "Classic alcohol-free refreshments.", [
          category("Soft drinks", "Chilled Italian-style soft drinks.", [
            dish("Blood orange soda", "Bright, sparkling blood-orange soda served cold with an orange slice.", 5, "Carbonated water, blood orange juice, sugar, ice", [], "250 ml", 3, vegan),
            dish("Sparkling mineral water", "Chilled sparkling mineral water with a fresh lemon slice.", 4, "Sparkling mineral water, lemon", [], "330 ml", 3, vegan),
          ]),
        ]),
      ], "menu-test-1"),
      menu("Aperitivo & Dolci", "aperitivo-dolci", "Small Italian plates, classic aperitivo cocktails and house desserts for an unhurried afternoon or evening.", [
        section("Food", "Small plates and sweet finishes.", [
          category("Aperitivo bites", "Light bites to accompany a cocktail.", [
            dish("Marinated olives", "Green and black olives marinated with citrus, rosemary and garlic.", 6, "Olives, lemon zest, rosemary, garlic, olive oil", [], "160 g", 5, {...vegan, isGlutenFree: true}),
            dish("Rosemary focaccia", "Warm, airy focaccia with rosemary, flaky sea salt and extra virgin olive oil.", 7, "Wheat flour, yeast, rosemary, olive oil, sea salt", ["Gluten"], "190 g", 8, vegan),
            dish("Fried calamari", "Crisp golden calamari rings with a lemon wedge and house aioli.", 12, "Calamari, wheat flour, egg, lemon, garlic, olive oil", ["Molluscs", "Gluten", "Eggs"], "220 g", 14, recommended),
          ]),
          category("Dolci", "Small handmade desserts for after dinner.", [
            dish("Ricotta cannoli", "Crisp pastry shells filled with sweet ricotta and pistachio crumbs.", 7, "Wheat flour, ricotta, pistachios, sugar, eggs", ["Gluten", "Dairy", "Nuts", "Eggs"], "2 pieces · 130 g", 6, {...veg, calories: 400, nutritionalInfo: { protein: 10, carbs: 45, fat: 20 }}),
            dish("Affogato", "A scoop of vanilla gelato crowned with hot espresso.", 6, "Vanilla gelato, espresso coffee, milk, cream", ["Dairy"], "140 g", 5, veg),
            dish("Chocolate salami", "A classic no-bake chocolate and biscuit dessert served in delicate slices.", 6.5, "Dark chocolate, biscuits, butter, cocoa, sugar", ["Gluten", "Dairy"], "105 g", 5, {...veg, isNewItem: true}),
          ]),
        ]),
        section("Drinks", "Classic Italian aperitivo cocktails.", [
          category("Cocktails", "Prepared to order with fresh citrus and ice.", [
            dish("Aperol spritz", "Italian bitter aperitif, prosecco, soda and an orange slice over ice.", 9, "Aperitif, prosecco, soda water, orange, ice", ["Sulfites"], "250 ml", 4, { containsAlcohol: true, isPopular: true, tags: ["Signature"] }),
            dish("Negroni", "Equal parts gin, bitter aperitif and sweet vermouth, stirred over ice with orange peel.", 10, "Gin, bitter aperitif, sweet vermouth, orange peel, ice", ["Sulfites"], "120 ml", 5, { containsAlcohol: true, isRecommended: true }),
            dish("Limoncello spritz", "Fresh and sparkling limoncello with prosecco, soda and a lemon wheel.", 9.5, "Limoncello, prosecco, soda water, lemon, ice", ["Sulfites"], "250 ml", 4, { containsAlcohol: true, isNewItem: true }),
          ]),
        ]),
      ]),
    ],
  },
];

for (const venue of venues) {
  venue.images = [`/img/demo-covers/${venue.slug}.webp`];
  const prices = [];
  for (const entry of venue.menus) {
    entry.sections.forEach((s, sectionIndex) => {
      s.sortOrder = sectionIndex;
      s.categories.forEach((c, categoryIndex) => {
        c.sortOrder = categoryIndex;
        for (const item of c.items) prices.push(item.price);
      });
    });
  }
  venue.priceRange = { min: Math.min(...prices), max: Math.max(...prices), currency: "EUR" };
}
