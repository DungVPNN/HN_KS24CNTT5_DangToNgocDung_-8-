var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Product = /** @class */ (function () {
    function Product(name, price, stock) {
        this.id = Product.lastId++;
        this.name = name;
        this.price = price;
        this.stock = stock;
    }
    Product.prototype.sell = function (quantity) {
        if (this.stock >= quantity) {
            this.stock -= quantity;
        }
        else {
            console.log("Không đủ hàng tồn kho");
        }
    };
    Product.prototype.restock = function (quantity) {
        this.stock += quantity;
    };
    Product.lastId = 1;
    return Product;
}());
var ElectronicsProduct = /** @class */ (function (_super) {
    __extends(ElectronicsProduct, _super);
    function ElectronicsProduct(name, price, stock, warrantyPeriod) {
        var _this = _super.call(this, name, price, stock) || this;
        _this.warrantyPeriod = warrantyPeriod;
        return _this;
    }
    ElectronicsProduct.prototype.getProductInfo = function () {
        return "".concat(this.name, " - B\u1EA3o h\u00E0nh: ").concat(this.warrantyPeriod, " th\u00E1ng");
    };
    ElectronicsProduct.prototype.getShippingCost = function (distance) {
        return 50000;
    };
    ElectronicsProduct.prototype.getCategory = function () {
        return "Electronics";
    };
    return ElectronicsProduct;
}(Product));
var ClothingProduct = /** @class */ (function (_super) {
    __extends(ClothingProduct, _super);
    function ClothingProduct(name, price, stock, size, color) {
        var _this = _super.call(this, name, price, stock) || this;
        _this.size = size;
        _this.color = color;
        return _this;
    }
    ClothingProduct.prototype.getProductInfo = function () {
        return "".concat(this.name, " - Size: ").concat(this.size, ", M\u00E0u: ").concat(this.color);
    };
    ClothingProduct.prototype.getShippingCost = function (distance) {
        return 25000;
    };
    ClothingProduct.prototype.getCategory = function () {
        return "Clothing";
    };
    return ClothingProduct;
}(Product));
var Customer = /** @class */ (function () {
    function Customer(name, email, address) {
        this.id = Customer.lastId++;
        this.name = name;
        this.email = email;
        this.shippingAddress = address;
    }
    Customer.prototype.getDetails = function () {
        return "ID: ".concat(this.id, ", T\u00EAn: ").concat(this.name, ", Email: ").concat(this.email, ", \u0110\u1ECBa ch\u1EC9: ").concat(this.shippingAddress);
    };
    Customer.lastId = 1;
    return Customer;
}());
var Order = /** @class */ (function () {
    function Order(customer, products) {
        this.orderId = Order.lastId++;
        this.customer = customer;
        this.products = products;
        this.totalAmount = products.reduce(function (sum, p) { return sum + p.product.price * p.quantity; }, 0);
    }
    Order.prototype.getDetails = function () {
        var items = this.products.map(function (p) { return "".concat(p.product.name, " x ").concat(p.quantity); }).join(", ");
        return "Order #".concat(this.orderId, " - KH: ").concat(this.customer.name, " - S\u1EA3n ph\u1EA9m: [").concat(items, "] - T\u1ED5ng: ").concat(this.totalAmount);
    };
    Order.lastId = 1;
    return Order;
}());
var Store = /** @class */ (function () {
    function Store() {
        this.products = [];
        this.customers = [];
        this.orders = [];
    }
    Store.prototype.addProduct = function (product) {
        this.products.push(product);
    };
    Store.prototype.addCustomer = function (name, email, address) {
        this.customers.push(new Customer(name, email, address));
    };
    Store.prototype.createOrder = function (customerId, productQuantities) {
        var customer = this.customers.find(function (c) { return c.id === customerId; });
        if (!customer)
            return null;
        var orderProducts = [];
        var _loop_1 = function (pq) {
            var product = this_1.products.find(function (p) { return p.id === pq.productId; });
            if (product && product.stock >= pq.quantity) {
                product.sell(pq.quantity);
                orderProducts.push({ product: product, quantity: pq.quantity });
            }
        };
        var this_1 = this;
        for (var _i = 0, productQuantities_1 = productQuantities; _i < productQuantities_1.length; _i++) {
            var pq = productQuantities_1[_i];
            _loop_1(pq);
        }
        var order = new Order(customer, orderProducts);
        this.orders.push(order);
        return order;
    };
    Store.prototype.listAvailableProducts = function () {
        return this.products.filter(function (p) { return p.stock > 0; });
    };
    Store.prototype.calculateTotalRevenue = function () {
        return this.orders.reduce(function (sum, o) { return sum + o.totalAmount; }, 0);
    };
    Store.prototype.countProductsByCategory = function () {
        return this.products.reduce(function (count, p) {
            var cat = p.getCategory();
            count[cat] = (count[cat] || 0) + 1;
            return count;
        }, {});
    };
    return Store;
}());
// --- Demo menu ---
console.log("===== MENU QUẢN LÝ CỬA HÀNG =====");
console.log("1. Thêm khách hàng");
console.log("2. Thêm sản phẩm");
console.log("3. Tạo đơn hàng");
console.log("4. Xem sản phẩm còn hàng");
console.log("5. Xem doanh thu");
console.log("6. Thống kê sản phẩm theo loại");
console.log("=================================");
// Tạo dữ liệu mẫu
var store = new Store();
store.addCustomer("Nam", "nam@gmail.com", "Hà Nội");
store.addCustomer("Lan", "lan@gmail.com", "HCM");
store.addProduct(new ElectronicsProduct("Laptop", 15000000, 5, 24));
store.addProduct(new ClothingProduct("Áo thun", 200000, 20, "L", "Đen"));
// Giả lập chọn 3 -> tạo đơn hàng
var order = store.createOrder(1, [
    { productId: 1, quantity: 1 },
    { productId: 2, quantity: 2 }
]);
console.log(order === null || order === void 0 ? void 0 : order.getDetails());
console.log("Sản phẩm còn hàng:", store.listAvailableProducts());
console.log("Doanh thu:", store.calculateTotalRevenue());
console.log("Thống kê theo loại:", store.countProductsByCategory());
