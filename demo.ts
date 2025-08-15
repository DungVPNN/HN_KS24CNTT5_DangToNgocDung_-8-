abstract class Product {
    static lastId = 1;
    id: number;
    name: string;
    price: number;
    stock: number;

    constructor(name: string, price: number, stock: number) {
        this.id = Product.lastId++;
        this.name = name;
        this.price = price;
        this.stock = stock;
    }

    sell(quantity: number) {
        if (this.stock >= quantity) {
            this.stock -= quantity;
        } else {
            console.log("Không đủ hàng tồn kho");
        }
    }

    restock(quantity: number) {
        this.stock += quantity;
    }

    abstract getProductInfo(): string;
    abstract getShippingCost(distance: number): number;
    abstract getCategory(): string;
}

class ElectronicsProduct extends Product {
    warrantyPeriod: number;
    constructor(name: string, price: number, stock: number, warrantyPeriod: number) {
        super(name, price, stock);
        this.warrantyPeriod = warrantyPeriod;
    }
    getProductInfo(): string {
        return `${this.name} - Bảo hành: ${this.warrantyPeriod} tháng`;
    }
    getShippingCost(distance: number): number {
        return 50000;
    }
    getCategory(): string {
        return "Electronics";
    }
}

class ClothingProduct extends Product {
    size: string;
    color: string;
    constructor(name: string, price: number, stock: number, size: string, color: string) {
        super(name, price, stock);
        this.size = size;
        this.color = color;
    }
    getProductInfo(): string {
        return `${this.name} - Size: ${this.size}, Màu: ${this.color}`;
    }
    getShippingCost(distance: number): number {
        return 25000;
    }
    getCategory(): string {
        return "Clothing";
    }
}

class Customer {
    static lastId = 1;
    id: number;
    name: string;
    email: string;
    shippingAddress: string;

    constructor(name: string, email: string, address: string) {
        this.id = Customer.lastId++;
        this.name = name;
        this.email = email;
        this.shippingAddress = address;
    }
     
    getDetails(): string {
        return `ID: ${this.id}, Tên: ${this.name}, Email: ${this.email}, Địa chỉ: ${this.shippingAddress}`;
    }
}

class Order {
    static lastId = 1;
    orderId: number;
    customer: Customer;
    products: { product: Product, quantity: number }[];
    totalAmount: number;

    constructor(customer: Customer, products: { product: Product, quantity: number }[]) {
        this.orderId = Order.lastId++;
        this.customer = customer;
        this.products = products;
        this.totalAmount = products.reduce((sum, p) => sum + p.product.price * p.quantity, 0);
    }

    getDetails(): string {
        const items = this.products.map(p => `${p.product.name} x ${p.quantity}`).join(", ");
        return `Order #${this.orderId} - KH: ${this.customer.name} - Sản phẩm: [${items}] - Tổng: ${this.totalAmount}`;
    }
}

class Store {
    products: Product[] = [];
    customers: Customer[] = [];
    orders: Order[] = [];

    addProduct(product: Product) {
        this.products.push(product);
    }

    addCustomer(name: string, email: string, address: string) {
        this.customers.push(new Customer(name, email, address));
    }

    createOrder(customerId: number, productQuantities: { productId: number, quantity: number }[]): Order | null {
        const customer = this.customers.find(c => c.id === customerId);
        if (!customer) return null;

        const orderProducts: { product: Product, quantity: number }[] = [];
        for (const pq of productQuantities) {
            const product = this.products.find(p => p.id === pq.productId);
            if (product && product.stock >= pq.quantity) {
                product.sell(pq.quantity);
                orderProducts.push({ product, quantity: pq.quantity });
            }
        }

        const order = new Order(customer, orderProducts);
        this.orders.push(order);
        return order;
    }

    listAvailableProducts() {
        return this.products.filter(p => p.stock > 0);
    }

    calculateTotalRevenue(): number {
        return this.orders.reduce((sum, o) => sum + o.totalAmount, 0);
    }

    countProductsByCategory() {
        return this.products.reduce((count: any, p) => {
            const cat = p.getCategory();
            count[cat] = (count[cat] || 0) + 1;
            return count;
        }, {});
    }
}

const agency = new RentalAgency();
let choice: string | null;
do{
    choice = prompt(`
        1. Thêm khách hàng mới. 
        2. Thêm phương tiện mới (cho chọn loại: Car, Motorcycle, Truck). 
        3. Thuê xe (chọn khách hàng, chọn xe, nhập số ngày). 
        4. Trả xe. 
        5. Hiển thị danh sách xe còn trống  
        6. Hiển thị danh sách hợp đồng của một khách hàng
        7. Tính và hiển thị tổng doanh thu 
        8. Đếm số lượng từng loại xe 
        9. Tìm kiếm và hiển thị thông tin bằng mã định danh 
        10. Hiển thị tính năng và chính sách bảo hiểm của một xe 
        11. Thoát chương trình. 
`);
switch (choice) {
        case '1':
            const name = prompt("Nhập tên khách hàng:");
            const email = prompt("Nhập email khách hàng:");
            const phone = prompt("Nhập số điện thoại khách hàng:");
            agency.addCustomer(name || "", email || "", phone || "");
            break;
        case '2':
            const vehicleType = prompt("Chọn loại phương tiện (1: Car, 2: Motorcycle, 3: Truck):");
            const price = parseFloat(prompt("Nhập giá thuê mỗi ngày:") || "0");
            if (vehicleType === '1') {
                agency.addVehicle(new Car(price));
            } else if (vehicleType === '2') {
                agency.addVehicle(new Motorcycle(price));
            } else if (vehicleType === '3') {
                agency.addVehicle(new Truck(price));
            }
            break;
        case '3':
            const customerId = parseInt(prompt("Nhập ID khách hàng:") || "0");
            const vehicleId = parseInt(prompt("Nhập ID xe:") || "0");
            const days = parseInt(prompt("Nhập số ngày thuê:") || "0");
            agency.rentVehicle(customerId, vehicleId, days);
            break;
        case '4':
            const vehicleIdReturn = parseInt(prompt("Nhập ID xe cần trả:") || "0");
            agency.returnVehicle(vehicleIdReturn);
            break;
        case '5':
            agency.listAvailableVehicles();
            break;
        case '6':
            const customerRentalsId = parseInt(prompt("Nhập ID khách hàng để xem hợp đồng:") || "0");
            agency.listCustomerRentals(customerRentalsId);
            break;
        case '7':
            console.log("Tổng doanh thu:", agency.calculateTotalRevenue());
            break;
        case '8':
            agency.getVehicleTypeCount();
            break;
        case '9':
            const entityType = prompt("Tìm kiếm (1: Customer, 2: Vehicle):");
            const entityId = parseInt(prompt("Nhập ID:") || "0");
            if (entityType === '1') {
                const customer = findEntityById(agency.customers, entityId);
                if (customer) {
                    console.log(customer.getDetails());
                } else {
