import React, { createContext, useState } from 'react'

export const RecipeDataContext = createContext()

const RecipeContext = (props) => {
  const [data, setData] = useState([
    {
      id: 1,
      image: "https://cdn.dummyjson.com/recipe-images/1.webp",
      title: "Classic Margherita Pizza",
      chef: "Chef Marco Rossi",
      description: "A traditional Italian flatbread topped with tangy tomato sauce, creamy fresh mozzarella, and fragrant basil leaves baked to golden perfection.",
      ingredients: "Pizza dough, Tomato sauce, Fresh mozzarella cheese, Fresh basil leaves, Olive oil, Salt and pepper to taste",
      instructions: "1. Preheat the oven to 475°F (245°C).\n2. Roll out the pizza dough and spread tomato sauce evenly.\n3. Top with slices of fresh mozzarella and fresh basil leaves.\n4. Drizzle with olive oil and season with salt and pepper.\n5. Bake in the preheated oven for 12-15 minutes or until the crust is golden brown.\n6. Slice and serve hot.",
      categories: "dinner"
    },
    {
      id: 2,
      image: "https://cdn.dummyjson.com/recipe-images/2.webp",
      title: "Vegetarian Stir-Fry",
      chef: "Chef Mei Lin",
      description: "Crispy golden tofu tossed with tender-crisp broccoli, carrots, and bell peppers in a savory ginger-garlic soy glaze over steamed rice.",
      ingredients: "Tofu, cubed, Broccoli florets, Carrots, sliced, Bell peppers, sliced, Soy sauce, Ginger, minced, Garlic, minced, Sesame oil, Cooked rice for serving",
      instructions: "1. In a wok, heat sesame oil over medium-high heat.\n2. Add minced ginger and garlic, sauté until fragrant.\n3. Add cubed tofu and stir-fry until golden brown.\n4. Add broccoli, carrots, and bell peppers. Cook until vegetables are tender-crisp.\n5. Pour soy sauce over the stir-fry and toss to combine.\n6. Serve over cooked rice.",
      categories: "lunch"
    },
    {
      id: 3,
      image: "https://cdn.dummyjson.com/recipe-images/3.webp",
      title: "Chocolate Chip Cookies",
      chef: "Chef Claire Bennett",
      description: "Soft-centered, golden-edged bakery-style cookies loaded with rich chocolate chips and warm vanilla notes.",
      ingredients: "All-purpose flour, Butter, softened, Brown sugar, White sugar, Eggs, Vanilla extract, Baking soda, Salt, Chocolate chips",
      instructions: "1. Preheat the oven to 350°F (175°C).\n2. In a bowl, cream together softened butter, brown sugar, and white sugar.\n3. Beat in eggs one at a time, then stir in vanilla extract.\n4. Combine flour, baking soda, and salt. Gradually add to the wet ingredients.\n5. Fold in chocolate chips.\n6. Drop rounded tablespoons of dough onto ungreased baking sheets.\n7. Bake for 10-12 minutes or until edges are golden brown.\n8. Allow cookies to cool on the baking sheet for a few minutes before transferring to a wire rack.",
      categories: "dessert"
    },
    {
      id: 4,
      image: "https://cdn.dummyjson.com/recipe-images/4.webp",
      title: "Chicken Alfredo Pasta",
      chef: "Chef Lorenzo Conti",
      description: "Tender pan-seared chicken breast tossed with fettuccine in a velvety, garlic-infused Parmesan cream sauce.",
      ingredients: "Fettuccine pasta, Chicken breast, sliced, Heavy cream, Parmesan cheese, grated, Garlic, minced, Butter, Salt and pepper to taste, Fresh parsley for garnish",
      instructions: "1. Cook fettuccine pasta according to package instructions.\n2. In a pan, sauté sliced chicken in butter until fully cooked.\n3. Add minced garlic and cook until fragrant.\n4. Pour in heavy cream and grated Parmesan cheese. Stir until the cheese is melted.\n5. Season with salt and pepper to taste.\n6. Combine the Alfredo sauce with cooked pasta.\n7. Garnish with fresh parsley before serving.",
      categories: "dinner"
    },
    {
      id: 5,
      image: "https://cdn.dummyjson.com/recipe-images/5.webp",
      title: "Mango Salsa Chicken",
      chef: "Chef Carlos Mendez",
      description: "Juicy seasoned chicken thighs paired with a bright, sweet-and-spicy fresh mango, jalapeño, and lime salsa over rice.",
      ingredients: "Chicken thighs, Mango, diced, Red onion, finely chopped, Cilantro, chopped, Lime juice, Jalapeño, minced, Salt and pepper to taste, Cooked rice for serving",
      instructions: "1. Season chicken thighs with salt and pepper.\n2. Grill or bake chicken until fully cooked.\n3. In a bowl, combine diced mango, chopped red onion, cilantro, minced jalapeño, and lime juice.\n4. Dice the cooked chicken and mix it with the mango salsa.\n5. Serve over cooked rice.",
      categories: "dinner"
    },
    {
      id: 6,
      image: "https://cdn.dummyjson.com/recipe-images/6.webp",
      title: "Quinoa Salad with Avocado",
      chef: "Chef Elena Papadopoulos",
      description: "A chilled, nutrient-packed Mediterranean grain bowl combining fluffy quinoa, creamy avocado, crisp vegetables, and salty feta in lemon vinaigrette.",
      ingredients: "Quinoa, cooked, Avocado, diced, Cherry tomatoes, halved, Cucumber, diced, Red bell pepper, diced, Feta cheese, crumbled, Lemon vinaigrette dressing, Salt and pepper to taste",
      instructions: "1. In a large bowl, combine cooked quinoa, diced avocado, halved cherry tomatoes, diced cucumber, diced red bell pepper, and crumbled feta cheese.\n2. Drizzle with lemon vinaigrette dressing and toss to combine.\n3. Season with salt and pepper to taste.\n4. Chill in the refrigerator before serving.",
      categories: "lunch"
    },
    {
      id: 7,
      image: "https://cdn.dummyjson.com/recipe-images/7.webp",
      title: "Tomato Basil Bruschetta",
      chef: "Chef Giulia Moretti",
      description: "Crisp toasted baguette slices piled high with marinated ripe tomatoes, fresh basil, garlic, and a sweet balsamic glaze.",
      ingredients: "Baguette, sliced, Tomatoes, diced, Fresh basil, chopped, Garlic cloves, minced, Balsamic glaze, Olive oil, Salt and pepper to taste",
      instructions: "1. Preheat the oven to 375°F (190°C).\n2. Place baguette slices on a baking sheet and toast in the oven until golden brown.\n3. In a bowl, combine diced tomatoes, chopped fresh basil, minced garlic, and a drizzle of olive oil.\n4. Season with salt and pepper to taste.\n5. Top each toasted baguette slice with the tomato-basil mixture.\n6. Drizzle with balsamic glaze before serving.",
      categories: "snacks"
    },
    {
      id: 8,
      image: "https://cdn.dummyjson.com/recipe-images/8.webp",
      title: "Beef and Broccoli Stir-Fry",
      chef: "Chef David Wong",
      description: "Velvety strips of seared beef sirloin and crisp broccoli florets coated in a rich, glossy soy-oyster sauce over white rice.",
      ingredients: "Beef sirloin, thinly sliced, Broccoli florets, Soy sauce, Oyster sauce, Sesame oil, Garlic, minced, Ginger, minced, Cornstarch, Cooked white rice for serving",
      instructions: "1. In a bowl, mix soy sauce, oyster sauce, sesame oil, and cornstarch to create the sauce.\n2. In a wok, stir-fry thinly sliced beef until browned. Remove from the wok.\n3. Stir-fry broccoli florets, minced garlic, and minced ginger in the same wok.\n4. Add the cooked beef back to the wok and pour the sauce over the mixture.\n5. Stir until everything is coated and heated through.\n6. Serve over cooked white rice.",
      categories: "dinner"
    },
    {
      id: 9,
      image: "https://cdn.dummyjson.com/recipe-images/9.webp",
      title: "Caprese Salad",
      chef: "Chef Sofia Bellini",
      description: "A no-cook Italian classic featuring alternating slices of ripe tomatoes and fresh mozzarella layered with basil, olive oil, and balsamic glaze.",
      ingredients: "Tomatoes, sliced, Fresh mozzarella cheese, sliced, Fresh basil leaves, Balsamic glaze, Extra virgin olive oil, Salt and pepper to taste",
      instructions: "1. Arrange alternating slices of tomatoes and fresh mozzarella on a serving platter.\n2. Tuck fresh basil leaves between the slices.\n3. Drizzle with balsamic glaze and extra virgin olive oil.\n4. Season with salt and pepper to taste.\n5. Serve immediately as a refreshing salad.",
      categories: "lunch"
    },
    {
      id: 10,
      image: "https://cdn.dummyjson.com/recipe-images/10.webp",
      title: "Shrimp Scampi Pasta",
      chef: "Chef Matteo Romano",
      description: "Succulent shrimp sautéed in garlic, white wine, bright lemon juice, and red pepper flakes tossed with tender linguine.",
      ingredients: "Linguine pasta, Shrimp, peeled and deveined, Garlic, minced, White wine, Lemon juice, Red pepper flakes, Fresh parsley, chopped, Salt and pepper to taste",
      instructions: "1. Cook linguine pasta according to package instructions.\n2. In a skillet, sauté minced garlic in olive oil until fragrant.\n3. Add shrimp and cook until pink and opaque.\n4. Pour in white wine and lemon juice. Simmer until the sauce slightly thickens.\n5. Season with red pepper flakes, salt, and pepper.\n6. Toss cooked linguine in the shrimp scampi sauce.\n7. Garnish with chopped fresh parsley before serving.",
      categories: "dinner"
    },
    {
      id: 11,
      image: "https://cdn.dummyjson.com/recipe-images/11.webp",
      title: "Chicken Biryani",
      chef: "Chef Tariq Mahmood",
      description: "Fragrant basmati rice slow-cooked in layers with yogurt-marinated spiced chicken, caramelized onions, ghee, fresh mint, and coriander.",
      ingredients: "Basmati rice, Chicken, cut into pieces, Onions, thinly sliced, Tomatoes, chopped, Yogurt, Ginger-garlic paste, Biryani masala, Green chilies, sliced, Fresh coriander leaves, Mint leaves, Ghee, Salt to taste",
      instructions: "1. Marinate chicken with yogurt, ginger-garlic paste, biryani masala, and salt.\n2. In a pot, sauté sliced onions until golden brown. Remove half for later use.\n3. Layer marinated chicken, chopped tomatoes, half of the fried onions, and rice in the pot.\n4. Top with ghee, green chilies, fresh coriander leaves, mint leaves, and the remaining fried onions.\n5. Cover and cook on low heat until the rice is fully cooked and aromatic.\n6. Serve hot, garnished with additional coriander and mint leaves.",
      categories: "dinner"
    },
    {
      id: 12,
      image: "https://cdn.dummyjson.com/recipe-images/12.webp",
      title: "Chicken Karahi",
      chef: "Chef Ayesha Siddiqui",
      description: "A bold, wok-cooked Pakistani curry where tender chicken is simmered in a rich tomato, ginger, green chili, and roasted spice masala.",
      ingredients: "Chicken, cut into pieces, Tomatoes, chopped, Green chilies, sliced, Ginger, julienned, Garlic, minced, Coriander powder, Cumin powder, Red chili powder, Garam masala, Cooking oil, Fresh coriander leaves, Salt to taste",
      instructions: "1. In a wok (karahi), heat cooking oil and sauté minced garlic until golden brown.\n2. Add chicken pieces and cook until browned on all sides.\n3. Add chopped tomatoes, green chilies, ginger, and spices. Cook until tomatoes are soft.\n4. Cover and simmer until the chicken is tender and the oil separates from the masala.\n5. Garnish with fresh coriander leaves and serve hot with naan or rice.",
      categories: "dinner"
    },
    {
      id: 13,
      image: "https://cdn.dummyjson.com/recipe-images/13.webp",
      title: "Aloo Keema",
      chef: "Chef Bilal Ahmed",
      description: "Hearty spiced ground beef simmered with tender diced potatoes, tomatoes, and aromatic cumin-coriander masala.",
      ingredients: "Ground beef, Potatoes, peeled and diced, Onions, finely chopped, Tomatoes, chopped, Ginger-garlic paste, Cumin powder, Coriander powder, Turmeric powder, Red chili powder, Cooking oil, Fresh coriander leaves, Salt to taste",
      instructions: "1. In a pan, heat cooking oil and sauté chopped onions until golden brown.\n2. Add ginger-garlic paste and sauté until fragrant.\n3. Add ground beef and cook until browned. Drain excess oil if needed.\n4. Add diced potatoes, chopped tomatoes, and spices. Mix well.\n5. Cover and simmer until the potatoes are tender and the masala is well-cooked.\n6. Garnish with fresh coriander leaves and serve hot with naan or rice.",
      categories: "dinner"
    },
    {
      id: 14,
      image: "https://cdn.dummyjson.com/recipe-images/14.webp",
      title: "Chapli Kebabs",
      chef: "Chef Zainab Khan",
      description: "Crispy pan-fried minced beef patties spiced with tangy pomegranate seeds, fresh coriander, tomatoes, and green chilies.",
      ingredients: "Ground beef, Onions, finely chopped, Tomatoes, finely chopped, Green chilies, chopped, Coriander leaves, chopped, Pomegranate seeds, Ginger-garlic paste, Cumin powder, Coriander powder, Red chili powder, Egg, Cooking oil, Salt to taste",
      instructions: "1. In a large bowl, mix ground beef, chopped onions, tomatoes, green chilies, coriander leaves, and pomegranate seeds.\n2. Add ginger-garlic paste, cumin powder, coriander powder, red chili powder, and salt. Mix well.\n3. Add an egg to bind the mixture and form into round flat kebabs.\n4. Heat cooking oil in a pan and shallow fry the kebabs until browned on both sides.\n5. Serve hot with naan or mint chutney.",
      categories: "snacks"
    },
    {
      id: 15,
      image: "https://cdn.dummyjson.com/recipe-images/15.webp",
      title: "Saag (Spinach) with Makki di Roti",
      chef: "Chef Harpreet Kaur",
      description: "Slow-simmered spiced mustard greens and spinach enriched with ghee, served alongside warm, rustic golden cornmeal flatbreads.",
      ingredients: "Mustard greens, washed and chopped, Spinach, washed and chopped, Cornmeal (makki ka atta), Onions, finely chopped, Green chilies, chopped, Ginger, grated, Ghee, Salt to taste",
      instructions: "1. Boil mustard greens and spinach until tender. Drain and blend into a coarse paste.\n2. In a pan, sauté chopped onions, green chilies, and grated ginger in ghee until golden brown.\n3. Add the greens paste and cook until it thickens.\n4. Meanwhile, knead cornmeal with water to make a dough. Roll into rotis (flatbreads).\n5. Cook the rotis on a griddle until golden brown.\n6. Serve hot saag with makki di roti and a dollop of ghee.",
      categories: "lunch"
    },
    {
      id: 16,
      image: "https://cdn.dummyjson.com/recipe-images/16.webp",
      title: "Japanese Ramen Soup",
      chef: "Chef Kenji Takahashi",
      description: "Steaming bowls of springy ramen noodles in a savory soy-mirin chicken broth topped with grilled chicken, soft-boiled eggs, shiitake mushrooms, and nori.",
      ingredients: "Ramen noodles, Chicken broth, Soy sauce, Mirin, Sesame oil, Shiitake mushrooms, sliced, Bok choy, chopped, Green onions, sliced, Soft-boiled eggs, Grilled chicken slices, Norwegian seaweed (nori)",
      instructions: "1. Cook ramen noodles according to package instructions and set aside.\n2. In a pot, combine chicken broth, soy sauce, mirin, and sesame oil. Bring to a simmer.\n3. Add sliced shiitake mushrooms and chopped bok choy. Cook until vegetables are tender.\n4. Divide the cooked noodles into serving bowls and ladle the hot broth over them.\n5. Top with green onions, soft-boiled eggs, grilled chicken slices, and nori.\n6. Serve hot and enjoy the authentic Japanese ramen!",
      categories: "dinner"
    },
    {
      id: 17,
      image: "https://cdn.dummyjson.com/recipe-images/17.webp",
      title: "Moroccan Chickpea Tagine",
      chef: "Chef Youssef Benali",
      description: "A warm, aromatic North African stew of chickpeas, carrots, tomatoes, and briny olives spiced with cinnamon, cumin, and paprika.",
      ingredients: "Chickpeas, cooked, Tomatoes, chopped, Carrots, diced, Onions, finely chopped, Garlic, minced, Cumin, Coriander, Cinnamon, Paprika, Vegetable broth, Olives, Fresh cilantro, chopped",
      instructions: "1. In a tagine or large pot, sauté chopped onions and minced garlic until softened.\n2. Add diced carrots, chopped tomatoes, and cooked chickpeas.\n3. Season with cumin, coriander, cinnamon, and paprika. Stir to coat.\n4. Pour in vegetable broth and bring to a simmer. Cook until carrots are tender.\n5. Stir in olives and garnish with fresh cilantro before serving.\n6. Serve this flavorful Moroccan dish with couscous or crusty bread.",
      categories: "dinner"
    },
    {
      id: 18,
      image: "https://cdn.dummyjson.com/recipe-images/18.webp",
      title: "Korean Bibimbap",
      chef: "Chef Ji-Hoon Park",
      description: "A colorful Korean rice bowl topped with savory beef bulgogi, seasoned vegetables, a fried egg, sesame oil, and spicy gochujang paste.",
      ingredients: "Cooked white rice, Beef bulgogi (marinated and grilled beef slices), Carrots, julienned and sautéed, Spinach, blanched and seasoned, Zucchini, sliced and grilled, Bean sprouts, blanched, Fried egg, Gochujang (Korean red pepper paste), Sesame oil, Toasted sesame seeds",
      instructions: "1. Arrange cooked white rice in a bowl.\n2. Top with beef bulgogi, sautéed carrots, seasoned spinach, grilled zucchini, and blanched bean sprouts.\n3. Place a fried egg on top and drizzle with gochujang and sesame oil.\n4. Sprinkle with toasted sesame seeds before serving.\n5. Mix everything together before enjoying this delicious Korean bibimbap!\n6. Feel free to customize with additional vegetables or protein.",
      categories: "dinner"
    },
    {
      id: 19,
      image: "https://cdn.dummyjson.com/recipe-images/19.webp",
      title: "Greek Moussaka",
      chef: "Chef Nikos Stavros",
      description: "A rich baked casserole layering browned eggplant slices and spiced meat sauce beneath a thick, golden Parmesan béchamel crust.",
      ingredients: "Eggplants, sliced, Ground lamb or beef, Onions, finely chopped, Garlic, minced, Tomatoes, crushed, Red wine, Cinnamon, Allspice, Nutmeg, Olive oil, Milk, Flour, Parmesan cheese, Egg yolks",
      instructions: "1. Preheat oven to 375°F (190°C).\n2. Sauté sliced eggplants in olive oil until browned. Set aside.\n3. In the same pan, cook chopped onions and minced garlic until softened.\n4. Add ground lamb or beef and brown. Stir in crushed tomatoes, red wine, and spices.\n5. In a separate saucepan, make béchamel sauce: melt butter, whisk in flour, add milk, and cook until thickened.\n6. Remove from heat and stir in Parmesan cheese and egg yolks.\n7. In a baking dish, layer eggplants and meat mixture. Top with béchamel sauce.\n8. Bake for 40-45 minutes until golden brown. Let it cool before slicing.\n9. Serve slices of moussaka warm and enjoy this Greek classic!",
      categories: "dinner"
    },
    {
      id: 20,
      image: "https://cdn.dummyjson.com/recipe-images/20.webp",
      title: "Butter Chicken (Murgh Makhani)",
      chef: "Chef Rohan Kapoor",
      description: "Tender marinated chicken simmered in a lush, velvety tomato-butter cream gravy scented with kasuri methi and warm garam masala.",
      ingredients: "Chicken thighs, boneless and skinless, Yogurt, Ginger-garlic paste, Garam masala, Kashmiri red chili powder, Tomato puree, Butter, Heavy cream, Kasuri methi (dried fenugreek leaves), Sugar, Salt to taste",
      instructions: "1. Marinate chicken thighs in a mixture of yogurt, ginger-garlic paste, garam masala, and Kashmiri red chili powder.\n2. In a pan, melt butter and sauté the marinated chicken until browned.\n3. Add tomato puree and cook until the oil separates. Stir in heavy cream.\n4. Sprinkle kasuri methi, sugar, and salt. Simmer until the chicken is fully cooked.\n5. Serve this creamy butter chicken over rice or with naan for an authentic Pakistani/Indian experience.",
      categories: "dinner"
    },
    {
      id: 21,
      image: "https://cdn.dummyjson.com/recipe-images/21.webp",
      title: "Thai Green Curry",
      chef: "Chef Niran Chaiyaporn",
      description: "Fragrant coconut milk simmered with vibrant green curry paste, tender chicken, Thai eggplant, bell peppers, and fresh sweet basil.",
      ingredients: "Chicken thighs, boneless and skinless, Green curry paste, Coconut milk, Fish sauce, Sugar, Eggplant, sliced, Bell peppers, sliced, Basil leaves, Jasmine rice for serving",
      instructions: "1. In a pot, simmer green curry paste in coconut milk.\n2. Add chicken, fish sauce, and sugar. Cook until chicken is tender.\n3. Stir in sliced eggplant and bell peppers. Simmer until vegetables are cooked.\n4. Garnish with fresh basil leaves.\n5. Serve hot over jasmine rice and enjoy this Thai classic!",
      categories: "dinner"
    },
    {
      id: 22,
      image: "https://cdn.dummyjson.com/recipe-images/22.webp",
      title: "Mango Lassi",
      chef: "Chef Priya Nair",
      description: "A chilled, creamy blended yogurt drink made with sweet ripe mangoes, a touch of honey, and aromatic ground cardamom.",
      ingredients: "Ripe mango, peeled and diced, Yogurt, Milk, Honey, Cardamom powder, Ice cubes",
      instructions: "1. In a blender, combine diced mango, yogurt, milk, honey, and cardamom powder.\n2. Blend until smooth and creamy.\n3. Add ice cubes and blend again until the lassi is chilled.\n4. Pour into glasses and garnish with a sprinkle of cardamom.\n5. Enjoy this refreshing Mango Lassi!",
      categories: "beverages"
    },
    {
      id: 23,
      image: "https://cdn.dummyjson.com/recipe-images/23.webp",
      title: "Italian Tiramisu",
      chef: "Chef Alessandro Gallo",
      description: "A classic no-bake Italian dessert layering espresso-soaked ladyfingers with airy whipped mascarpone cream and bitter cocoa powder.",
      ingredients: "Espresso, brewed and cooled, Ladyfinger cookies, Mascarpone cheese, Heavy cream, Sugar, Cocoa powder",
      instructions: "1. In a bowl, whip heavy cream until stiff peaks form.\n2. In another bowl, mix mascarpone cheese and sugar until smooth.\n3. Gently fold the whipped cream into the mascarpone mixture.\n4. Dip ladyfinger cookies into brewed espresso and layer them in a serving dish.\n5. Spread a layer of the mascarpone mixture over the cookies.\n6. Repeat layers and finish with a dusting of cocoa powder.\n7. Chill in the refrigerator for a few hours before serving.\n8. Indulge in the decadence of this classic Italian Tiramisu!",
      categories: "dessert"
    },
    {
      id: 24,
      image: "https://cdn.dummyjson.com/recipe-images/24.webp",
      title: "Turkish Kebabs",
      chef: "Chef Emre Yilmaz",
      description: "Chargrilled spiced lamb or beef kebabs seasoned with cumin, coriander, and parsley, served over warm flatbread with creamy tahini sauce.",
      ingredients: "Ground lamb or beef, Onions, grated, Garlic, minced, Parsley, finely chopped, Cumin, Coriander, Red pepper flakes, Salt and pepper to taste, Flatbread for serving, Tahini sauce",
      instructions: "1. In a bowl, mix ground meat, grated onions, minced garlic, chopped parsley, and spices.\n2. Form the mixture into kebab shapes and grill until fully cooked.\n3. Serve the kebabs on flatbread with a drizzle of tahini sauce.\n4. Enjoy these flavorful Turkish Kebabs with your favorite sides.",
      categories: "dinner"
    },
    {
      id: 25,
      image: "https://cdn.dummyjson.com/recipe-images/25.webp",
      title: "Blueberry Banana Smoothie",
      chef: "Chef Hannah Brooks",
      description: "A thick, antioxidant-rich breakfast smoothie blending sweet blueberries, ripe banana, creamy Greek yogurt, almond milk, and chia seeds.",
      ingredients: "Blueberries, fresh or frozen, Banana, peeled and sliced, Greek yogurt, Almond milk, Honey, Chia seeds (optional)",
      instructions: "1. In a blender, combine blueberries, banana, Greek yogurt, almond milk, and honey.\n2. Blend until smooth and creamy.\n3. Add chia seeds for extra nutrition and blend briefly.\n4. Pour into a glass and enjoy this nutritious Blueberry Banana Smoothie!",
      categories: "breakfast"
    },
    {
      id: 26,
      image: "https://cdn.dummyjson.com/recipe-images/26.webp",
      title: "Mexican Street Corn (Elote)",
      chef: "Chef Mateo Morales",
      description: "Char-grilled corn on the cob slathered in creamy mayonnaise and coated with salty crumbled Cotija cheese, smoky chili powder, and fresh lime.",
      ingredients: "Corn on the cob, Mayonnaise, Cotija cheese, crumbled, Chili powder, Lime wedges",
      instructions: "1. Grill or roast corn on the cob until kernels are charred.\n2. Brush each cob with mayonnaise, then sprinkle with crumbled Cotija cheese and chili powder.\n3. Serve with lime wedges for squeezing over the top.\n4. Enjoy this delicious and flavorful Mexican Street Corn!",
      categories: "snacks"
    },
    {
      id: 27,
      image: "https://cdn.dummyjson.com/recipe-images/27.webp",
      title: "Russian Borscht",
      chef: "Chef Natasha Ivanova",
      description: "A vibrant crimson soup simmered with sweet shredded beets, cabbage, potatoes, and carrots, finished with a cool dollop of sour cream.",
      ingredients: "Beets, peeled and shredded, Cabbage, shredded, Potatoes, diced, Onions, finely chopped, Carrots, grated, Tomato paste, Beef or vegetable broth, Garlic, minced, Bay leaves, Sour cream for serving",
      instructions: "1. In a pot, sauté chopped onions and garlic until softened.\n2. Add shredded beets, cabbage, diced potatoes, grated carrots, and tomato paste.\n3. Pour in broth and add bay leaves. Simmer until vegetables are tender.\n4. Serve hot with a dollop of sour cream on top.\n5. Enjoy the hearty and comforting flavors of Russian Borscht!",
      categories: "dinner"
    },
    {
      id: 28,
      image: "https://cdn.dummyjson.com/recipe-images/28.webp",
      title: "South Indian Masala Dosa",
      chef: "Chef Karthik Subramanian",
      description: "Crisp, golden fermented rice-and-lentil crepes stuffed with spiced turmeric-mustard mashed potatoes and served with coconut chutney.",
      ingredients: "Dosa batter (fermented rice and urad dal batter), Potatoes, boiled and mashed, Onions, finely chopped, Mustard seeds, Cumin seeds, Curry leaves, Turmeric powder, Green chilies, chopped, Ghee, Coconut chutney for serving",
      instructions: "1. In a pan, heat ghee and add mustard seeds, cumin seeds, and curry leaves.\n2. Add chopped onions, green chilies, and turmeric powder. Sauté until onions are golden brown.\n3. Mix in boiled and mashed potatoes. Cook until well combined and seasoned.\n4. Spread dosa batter on a hot griddle to make thin pancakes.\n5. Place a spoonful of the potato mixture in the center, fold, and serve hot.\n6. Pair with coconut chutney for a delicious South Indian meal.",
      categories: "breakfast"
    },
    {
      id: 29,
      image: "https://cdn.dummyjson.com/recipe-images/29.webp",
      title: "Lebanese Falafel Wrap",
      chef: "Chef Layla Haddad",
      description: "Warm flatbread wraps stuffed with crispy herb falafel, crisp lettuce, diced tomatoes, cucumbers, red onions, and creamy tahini sauce.",
      ingredients: "Falafel balls, Whole wheat or regular wraps, Tomatoes, diced, Cucumbers, sliced, Red onions, thinly sliced, Lettuce, shredded, Tahini sauce, Fresh parsley, chopped",
      instructions: "1. Warm falafel balls according to package instructions.\n2. Place a generous serving of falafel in the center of each wrap.\n3. Top with diced tomatoes, sliced cucumbers, red onions, shredded lettuce, and fresh parsley.\n4. Drizzle with tahini sauce and wrap tightly.\n5. Enjoy this Lebanese Falafel Wrap filled with fresh and flavorful ingredients!",
      categories: "lunch"
    },
    {
      id: 30,
      image: "https://cdn.dummyjson.com/recipe-images/30.webp",
      title: "Brazilian Caipirinha",
      chef: "Chef Lucas Oliveira",
      description: "Brazil's signature cocktail made by muddling fresh lime wedges with granulated sugar and stirring with cachaça over ice.",
      ingredients: "Cachaça (Brazilian sugarcane spirit), Lime, cut into wedges, Granulated sugar, Ice cubes",
      instructions: "1. In a glass, muddle lime wedges with granulated sugar to release the juice.\n2. Fill the glass with ice cubes.\n3. Pour cachaça over the ice and stir well.\n4. Sip and enjoy the refreshing taste of the Brazilian Caipirinha!\n5. Adjust sugar and lime to suit your taste preferences.",
      categories: "beverages"
    }
  ])

  return (
    <RecipeDataContext.Provider value={{ data, setData }}>
      {props.children}
    </RecipeDataContext.Provider>
  )
}

export default RecipeContext