import express from "express";
const products = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    price: 89.99,
    category: "Electronics",
    brand: "SoundMax",
    description:
      "Premium wireless headphones with noise cancellation and 30-hour battery life",
    image: "https://example.com/images/headphones.jpg",
    inStock: true,
    rating: 4.5,
    reviews: 128,
    colors: ["Black", "White", "Blue"],
    features: ["Noise Cancellation", "Wireless", "Foldable", "Built-in Mic"],
  },
  {
    id: 2,
    name: "Organic Cotton T-Shirt",
    price: 24.99,
    category: "Clothing",
    brand: "EcoWear",
    description: "100% organic cotton t-shirt, comfortable and sustainable",
    image: "https://example.com/images/tshirt.jpg",
    inStock: true,
    rating: 4.2,
    reviews: 56,
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Black", "Navy", "Green"],
  },
  {
    id: 3,
    name: "Stainless Steel Water Bottle",
    price: 34.95,
    category: "Kitchen",
    brand: "HydroFlask",
    description:
      "Double-wall insulated water bottle keeps drinks cold for 24 hours",
    image: "https://example.com/images/waterbottle.jpg",
    inStock: true,
    rating: 4.7,
    reviews: 204,
    capacity: "32oz",
    colors: ["Silver", "Black", "Blue", "Pink"],
  },
  {
    id: 4,
    name: "Smart Fitness Watch",
    price: 199.99,
    category: "Electronics",
    brand: "FitTech",
    description: "Advanced fitness tracker with heart rate monitor and GPS",
    image: "https://example.com/images/smartwatch.jpg",
    inStock: false,
    rating: 4.4,
    reviews: 89,
    features: [
      "Heart Rate Monitor",
      "GPS",
      "Water Resistant",
      "Sleep Tracking",
    ],
  },
  {
    id: 5,
    name: "Ceramic Coffee Mug Set",
    price: 29.99,
    category: "Kitchen",
    brand: "HomeStyle",
    description: "Set of 4 elegant ceramic mugs, dishwasher and microwave safe",
    image: "https://example.com/images/mugset.jpg",
    inStock: true,
    rating: 4.6,
    reviews: 142,
    setSize: 4,
    colors: ["White", "Cream", "Gray"],
  },
  {
    id: 6,
    name: "Yoga Mat Premium",
    price: 49.95,
    category: "Sports",
    brand: "ZenYoga",
    description: "Eco-friendly yoga mat with superior grip and cushioning",
    image: "https://example.com/images/yogamat.jpg",
    inStock: true,
    rating: 4.8,
    reviews: 176,
    thickness: "6mm",
    colors: ["Purple", "Blue", "Green", "Black"],
  },
  {
    id: 7,
    name: "Leather Wallet",
    price: 59.99,
    category: "Accessories",
    brand: "LeatherCraft",
    description:
      "Genuine leather wallet with multiple card slots and cash compartment",
    image: "https://example.com/images/wallet.jpg",
    inStock: true,
    rating: 4.3,
    reviews: 97,
    material: "Genuine Leather",
    colors: ["Brown", "Black", "Tan"],
  },
  {
    id: 8,
    name: "Wireless Phone Charger",
    price: 39.99,
    category: "Electronics",
    brand: "ChargePro",
    description:
      "Fast wireless charging pad compatible with all Qi-enabled devices",
    image: "https://example.com/images/charger.jpg",
    inStock: true,
    rating: 4.1,
    reviews: 63,
    output: "15W",
    colors: ["Black", "White"],
  },
  {
    id: 9,
    name: "Running Shoes",
    price: 129.99,
    category: "Footwear",
    brand: "RunFast",
    description:
      "Lightweight running shoes with excellent cushioning and support",
    image: "https://example.com/images/runningshoes.jpg",
    inStock: true,
    rating: 4.5,
    reviews: 211,
    sizes: ["US 7", "US 8", "US 9", "US 10", "US 11"],
    colors: ["Black/Red", "White/Blue", "Gray/Orange"],
  },
  {
    id: 10,
    name: "Desk Lamp LED",
    price: 45.5,
    category: "Home Office",
    brand: "BrightHome",
    description:
      "Adjustable LED desk lamp with 3 brightness levels and USB port",
    image: "https://example.com/images/desklamp.jpg",
    inStock: true,
    rating: 4.4,
    reviews: 84,
    features: ["Adjustable", "USB Port", "Touch Control", "Energy Efficient"],
    colors: ["Silver", "Black", "White"],
  },
];

const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const sendResponse = (res, { success, statusCode, message, data = null }) => {
  return res.status(statusCode).json({
    success,
    statusCode,
    message,
    data,
  });
};

const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  sendResponse(res, {
    success: false,
    statusCode: err.statusCode || 500,
    message: err.message || "Internal Server Error",
  });
};

// simple test route
app.get("/", (req, res) => {
  res.send({ message: "Hackathon Express Server is running 🚀" });
});

app.get("/hello", (req, res) => {
  res.send({
    message: "hello Hackthon!",
  });
});

let USER = [];

// create user
app.post("/user", (req, res, next) => {
  try {
    const { name, email } = req.body;
    const isUserFind = USER.find((user) => user.email === email);

    if (!name || !email) {
      return sendResponse(res, {
        success: false,
        statusCode: 400,
        message: "Name and Email are required",
      });
    }

    if (isUserFind) {
      return sendResponse(res, {
        success: false,
        statusCode: 409,
        message: "user already exists",
      });
    }
    const newUser = {
      id: USER.length + 1,
      name,
      email,
    };

    USER.push(newUser);

    return sendResponse(res, {
      success: true,
      statusCode: 201,
      message: "User created successfully",
      data: newUser,
    });
  } catch (err) {
    next(err);
  }
});

// search user
app.get("/user", (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email) {
      return sendResponse(res, {
        statusCode: 400,
        success: false,
        message: "please provide email",
        data: null,
      });
    }
    const user = USER.find((user) => user.email === email);
    if (!user) {
      return sendResponse(res, {
        statusCode: 400,
        success: false,
        message: "User not found!",
        data: null,
      });
    }
    return sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "successfully user found!",
      data: user,
    });
  } catch (err) {
    next(err);
  }
});

app.post("/user/:email", (req, res, next) => {
  try {
    const email = req.params.email;

    if (!email) {
      return sendResponse(res, {
        statusCode: 400,
        success: false,
        message: "please provide email",
        data: null,
      });
    }
    const user = USER.find((user) => user.email === email);

    if (!user) {
      return sendResponse(res, {
        statusCode: 400,
        success: false,
        message: "User not found!",
        data: null,
      });
    }

    user.name = "updated name";
    return sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "successfully user found!",
      data: user,
    });
  } catch (err) {
    next(err);
  }
});

app.get("/products", (req, res, next) => {
  try {
    const { page, limit } = req.query;

    // Convert query parameters to numbers with default values
    const pageNum = parseInt(page) || 1;
    const limitNum = parseInt(limit) || 10;

    // Calculate start and end indices for slicing
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;

    // Get paginated products (assuming 'products' is your array)
    const pageProducts = products.slice(startIndex, endIndex);

    return sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Products fetched successfully",
      data: {
        page: pageNum,
        limit: limitNum,
        total: products.length,
        totalPages: Math.ceil(products.length / limitNum),
        productData: pageProducts,
      },
    });
  } catch (error) {
    next(error);
  }
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
