const recipes = {
            spaghetti: {
                title: "Spaghetti Carbonara",
                image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&h=400&fit=crop",
                ingredients: [
                    "400g spaghetti",
                    "200g bacon or pancetta",
                    "4 egg yolks",
                    "100g parmesan cheese",
                    "Salt and black pepper",
                    "2 cloves garlic"
                ],
                instructions: "Cook spaghetti according to package directions. While pasta cooks, fry bacon until crispy. In a bowl, whisk egg yolks and grated parmesan. Drain pasta, reserving 1 cup pasta water. Toss hot pasta with bacon, then remove from heat. Quickly stir in egg mixture, adding pasta water to create a creamy sauce. Season with salt and pepper. Serve immediately."
            },
            tacos: {
                title: "Beef Tacos",
                image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&h=400&fit=crop",
                ingredients: [
                    "500g ground beef",
                    "8 taco shells",
                    "1 onion, diced",
                    "2 tbsp taco seasoning",
                    "Lettuce, shredded",
                    "Tomatoes, diced",
                    "Cheddar cheese, shredded",
                    "Sour cream"
                ],
                instructions: "Brown ground beef in a pan over medium heat. Add diced onion and cook until soft. Stir in taco seasoning and 1/4 cup water. Simmer for 5 minutes. Warm taco shells according to package directions. Fill shells with beef mixture and top with lettuce, tomatoes, cheese, and sour cream. Serve immediately with your favorite salsa."
            },
            pancakes: {
                title: "Fluffy Pancakes",
                image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&h=400&fit=crop",
                ingredients: [
                    "2 cups all-purpose flour",
                    "2 tbsp sugar",
                    "2 tsp baking powder",
                    "1 tsp salt",
                    "2 eggs",
                    "1.5 cups milk",
                    "4 tbsp melted butter",
                    "Maple syrup for serving"
                ],
                instructions: "In a large bowl, mix flour, sugar, baking powder, and salt. In another bowl, whisk eggs, milk, and melted butter. Pour wet ingredients into dry ingredients and stir until just combined (batter should be lumpy). Heat a griddle over medium heat and grease lightly. Pour 1/4 cup batter for each pancake. Cook until bubbles form on surface, then flip and cook until golden. Serve with butter and maple syrup."
            },
            salad: {
                title: "Caesar Salad",
                image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop",
                ingredients: [
                    "1 large head romaine lettuce",
                    "1/2 cup Caesar dressing",
                    "1 cup croutons",
                    "1/2 cup parmesan cheese, shaved",
                    "2 tbsp lemon juice",
                    "Black pepper to taste"
                ],
                instructions: "Wash and chop romaine lettuce into bite-sized pieces. Place in a large bowl. Add Caesar dressing and toss until lettuce is evenly coated. Add croutons and toss again. Transfer to serving plates. Top with shaved parmesan cheese, a drizzle of lemon juice, and freshly ground black pepper. Serve immediately for best crunch."
            },
            burger: {
                title: "Classic Burger",
                image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop",
                ingredients: [
                    "500g ground beef",
                    "4 burger buns",
                    "4 slices cheddar cheese",
                    "Lettuce leaves",
                    "Tomato slices",
                    "Onion slices",
                    "Pickles",
                    "Ketchup and mustard",
                    "Salt and pepper"
                ],
                instructions: "Divide beef into 4 equal portions and form into patties. Season both sides with salt and pepper. Heat a grill or pan over medium-high heat. Cook patties for 4-5 minutes per side for medium doneness. Add cheese slices in the last minute of cooking. Toast burger buns lightly. Assemble burgers with lettuce, tomato, patty with cheese, onion, and pickles. Add ketchup and mustard to taste."
            },
            pizza: {
                title: "Margherita Pizza",
                image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=400&fit=crop",
                ingredients: [
                    "1 pizza dough (store-bought or homemade)",
                    "1 cup tomato sauce",
                    "200g fresh mozzarella, sliced",
                    "Fresh basil leaves",
                    "2 tbsp olive oil",
                    "Salt to taste",
                    "Flour for dusting"
                ],
                instructions: "Preheat oven to 475°F (245°C). Roll out pizza dough on a floured surface to desired thickness. Transfer to a pizza pan or baking sheet. Spread tomato sauce evenly over dough, leaving a small border. Arrange mozzarella slices on top. Drizzle with olive oil and sprinkle with salt. Bake for 12-15 minutes until crust is golden and cheese is bubbly. Remove from oven and top with fresh basil leaves. Slice and serve hot."
            },
            stirfry: {
                title: "Chicken Stir Fry",
                image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop",
                ingredients: [
                    "500g chicken breast, sliced",
                    "2 cups mixed vegetables (bell peppers, broccoli, carrots)",
                    "3 tbsp soy sauce",
                    "2 tbsp vegetable oil",
                    "2 cloves garlic, minced",
                    "1 tbsp ginger, minced",
                    "1 tbsp cornstarch",
                    "Sesame seeds for garnish"
                ],
                instructions: "Heat oil in a large wok or pan over high heat. Add chicken and stir-fry for 5-6 minutes until cooked through. Remove chicken and set aside. Add more oil if needed, then stir-fry garlic and ginger for 30 seconds. Add vegetables and stir-fry for 3-4 minutes. Return chicken to pan. Mix soy sauce with cornstarch and add to pan. Stir until sauce thickens. Garnish with sesame seeds and serve over rice."
            },
            soup: {
                title: "Tomato Soup",
                image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&h=400&fit=crop",
                ingredients: [
                    "1kg fresh tomatoes, chopped",
                    "1 onion, diced",
                    "3 cloves garlic, minced",
                    "2 cups vegetable broth",
                    "1/2 cup heavy cream",
                    "2 tbsp olive oil",
                    "1 tsp sugar",
                    "Salt and pepper to taste",
                    "Fresh basil for garnish"
                ],
                instructions: "Heat olive oil in a large pot over medium heat. Sauté onion until soft, about 5 minutes. Add garlic and cook for 1 minute. Add tomatoes, broth, and sugar. Bring to a boil, then reduce heat and simmer for 20 minutes. Use an immersion blender to puree soup until smooth (or blend in batches). Stir in cream and season with salt and pepper. Heat through without boiling. Serve hot with fresh basil on top."
            },
            cookies: {
                title: "Chocolate Chip Cookies",
                image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&h=400&fit=crop",
                ingredients: [
                    "2 1/4 cups all-purpose flour",
                    "1 cup butter, softened",
                    "3/4 cup white sugar",
                    "3/4 cup brown sugar",
                    "2 eggs",
                    "2 tsp vanilla extract",
                    "1 tsp baking soda",
                    "1 tsp salt",
                    "2 cups chocolate chips"
                ],
                instructions: "Preheat oven to 375°F (190°C). In a large bowl, cream together butter and both sugars until fluffy. Beat in eggs and vanilla. In another bowl, combine flour, baking soda, and salt. Gradually blend dry ingredients into butter mixture. Stir in chocolate chips. Drop rounded tablespoons of dough onto ungreased cookie sheets. Bake for 9-11 minutes until golden brown. Cool on baking sheet for 2 minutes before transferring to a wire rack."
            },
            pasta: {
                title: "Pesto Pasta",
                image: "https://images.unsplash.com/photo-1621510456681-2330135e5871?w=600&h=400&fit=crop",
                ingredients: [
                    "400g pasta (penne or fusilli)",
                    "2 cups fresh basil leaves",
                    "1/2 cup pine nuts",
                    "2 cloves garlic",
                    "1/2 cup olive oil",
                    "1/2 cup parmesan cheese, grated",
                    "Salt and pepper to taste",
                    "Cherry tomatoes for garnish"
                ],
                instructions: "Cook pasta according to package directions. While pasta cooks, make pesto by blending basil, pine nuts, garlic, and parmesan in a food processor. With processor running, slowly add olive oil until smooth. Season with salt and pepper. Drain pasta, reserving 1/2 cup pasta water. Toss pasta with pesto, adding pasta water as needed to reach desired consistency. Serve topped with halved cherry tomatoes and extra parmesan."
            }
        };

        // Function to open popup with recipe details
        function openPopup(recipeId) {
            const recipe = recipes[recipeId];
            const popupBody = document.getElementById('popupBody');
            
            // Build the popup HTML content
            let ingredientsList = '';
            recipe.ingredients.forEach(ingredient => {
                ingredientsList += '<li>' + ingredient + '</li>';
            });

            popupBody.innerHTML = `
                <h2>${recipe.title}</h2>
                <img src="${recipe.image}" alt="${recipe.title}">
                <h3>Ingredients:</h3>
                <ul>${ingredientsList}</ul>
                <h3>Instructions:</h3>
                <p>${recipe.instructions}</p>
            `;

            // Show the popup
            document.getElementById('popupOverlay').style.display = 'block';
        }

        // Function to close popup
        function closePopup() {
            document.getElementById('popupOverlay').style.display = 'none';
        }