const {db,getAllProducts,addProduct} = require('./dbhandler');
addProduct('Cheese', 'lowk Cheesy', '/images/cheese.webp', 'Test Product Image', 'active', 19.99);
addProduct('Bannana', 'lowk Bannana', '/images/bannna.jpg', 'Test Product Image', 'active', 19.99);
addProduct('Raspberry', 'lowk Raspberry', '/images/raspberry.jpg', 'Test Product Image', 'hidden', 19.99);
addProduct('Blueberry', 'lowk Strawberry', '/images/blueberry.jpg', 'Test Product Image', 'active', 19.99);
