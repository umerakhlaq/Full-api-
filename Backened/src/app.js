const express = require("express");
const cors = require('cors');

const app = express();  // CREATE APP FIRST

app.use(express.json()); // THEN MIDDLEWARE
app.use(cors());

const port = 3000;
const products =
    [
        {
            "id": 1,
            "name": "Chicken Biryani",
            "category": "Biryani",
            "price": 450,
            "image": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400"
        },
        {
            "id": 2,
            "name": "Beef Biryani",
            "category": "Biryani",
            "price": 500,
            "image": "https://images.unsplash.com/photo-1642821373181-696a54913e93?w=400"
        },
        {
            "id": 3,
            "name": "Vegetable Biryani",
            "category": "Biryani",
            "price": 350,
            "image": "https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?w=400"
        },
        {
            "id": 4,
            "name": "Chicken Korma",
            "category": "Curry",
            "price": 400,
            "image": "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400"
        },
        {
            "id": 5,
            "name": "Mutton Korma",
            "category": "Curry",
            "price": 550,
            "image": "https://images.unsplash.com/photo-1545247181-516773cae754?w=400"
        },
        {
            "id": 6,
            "name": "Chicken Karahi",
            "category": "Karahi",
            "price": 420,
            "image": "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400"
        },
        {
            "id": 7,
            "name": "Mutton Nihari",
            "category": "Stew",
            "price": 480,
            "image": "https://images.unsplash.com/photo-1631292784640-2b24be784d5d?w=400"
        },
        {
            "id": 8,
            "name": "Haleem",
            "category": "Stew",
            "price": 300,
            "image": "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400"
        },
        {
            "id": 9,
            "name": "Seekh Kebab",
            "category": "Grill",
            "price": 260,
            "image": "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400"
        },
        {
            "id": 10,
            "name": "Chapli Kebab",
            "category": "Grill",
            "price": 240,
            "image": "https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?w=400"
        },
        {
            "id": 11,
            "name": "Tandoori Chicken",
            "category": "Grill",
            "price": 520,
            "image": "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400"
        },
        {
            "id": 12,
            "name": "Chicken Tikka",
            "category": "Grill",
            "price": 350,
            "image": "https://images.unsplash.com/photo-1694717459401-bf23c6f00980?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Q2hpY2tlbiUyMFRpa2thJTIwR3JpbGx8ZW58MHx8MHx8fDA%3D?width=400"
        },
        {
            "id": 13,
            "name": "Chicken Pulao",
            "category": "Rice",
            "price": 330,
            "image": "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400"
        },
        {
            "id": 14,
            "name": "Egg Fried Rice",
            "category": "Rice",
            "price": 220,
            "image": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400"
        },
        {
            "id": 15,
            "name": "Samosa",
            "category": "Snack",
            "price": 40,
            "image": "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400"
        },
        {
            "id": 16,
            "name": "Pakora",
            "category": "Snack",
            "price": 50,
            "image": "https://images.unsplash.com/photo-1666190091191-0cd0c5c8c5b5?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8UGFrb3JhfGVufDB8fDB8fHww?width=400"
        },
        {
            "id": 17,
            "name": "Gulab Jamun",
            "category": "Dessert",
            "price": 80,
            "image": "https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3VsYWIlMjBqYW11bnxlbnwwfHwwfHx8MA%3D%3D?width=400"
        },
        {
            "id": 18,
            "name": "Jalebi",
            "category": "Dessert",
            "price": 90,
            "image": "https://images.unsplash.com/photo-1589119908995-c6837fa14848?w=400"
        },
        {
            "id": 19,
            "name": "Lassi",
            "category": "Drink",
            "price": 120,
            "image": "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=400"
        },
        {
            "id": 20,
            "name": "Paratha",
            "category": "Bread",
            "price": 60,
            "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400"
        }

    ];

// 🔹 GET all products
app.get("/", (req, res) => {
    res.json(products);
});

// 🔹 ADD new product
app.post('/products', (req, res) => {
    try {
        const { name, category, price, image } = req.body;

        if (!name) {
            return res.status(400).json({ message: "Name is required" });
        }

        const newProduct = {
            id: products.length + 1,
            name,
            category: category || "Uncategorized",
            price: price || 0,
            image: image || "https://via.placeholder.com/300?text=No+Image"
        };

        products.push(newProduct);

        res.status(201).json({
            message: "Product added successfully",
            product: newProduct,
            allProducts: products
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
});

// 🔹 UPDATE full product (PUT)
app.put('/update/:id', (req, res) => {
    try {
        const id = Number(req.params.id);
        const { name, category, price, image } = req.body;

        const product = products.find(product => product.id === id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        product.name = name || product.name;
        product.category = category || product.category;
        product.price = price || product.price;
        product.image = image || product.image;

        res.json({
            message: "Product updated successfully",
            product,
            allProducts: products
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
});

// 🔹 UPDATE only price (PATCH)
app.patch("/update-price/:id", (req, res) => {
    const id = Number(req.params.id);
    const { price } = req.body;

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({ message: "Product not found!" });
    }

    if (!price) {
        return res.status(400).json({ message: "Price is required!" });
    }

    product.price = price;

    res.json({
        message: `Price updated successfully`,
        product
    });
});

// 🔹 DELETE product
app.delete("/delete-product/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = products.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Product not found!" });
    }

    const deletedProduct = products.splice(index, 1);

    res.json({
        message: `Product deleted successfully`,
        deletedProduct,
        allProducts: products
    });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
