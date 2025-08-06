//LITERAL OBJECT
let order = {
    order_id: "ORD-2025-0088",
    customer: {
        id: "CUST-1001",
        name: "Joe DOe",
        email: "joedoe@gmail.com"
    },
    address: {
        street: '45 Independence Drive',
        city: 'Lilongwe',
        country: 'Malawi',
        postalCode: 265
    },
    items: [
        {
            productId: 'P-001',
            name: 'Wireless Mouse',
            quantity: 2,
            price: 7500,
        },
        {
            productId: 'P-002',
            name: 'Mechanical Keyboard',
            quantity: 1,
            price: 25500,
        }
    ],
    payment: {
        method: 'Mobile Money',
        phone: '0999123456',
        transactionId: 'TXN-900123',
        success: true
    },
    delivery: {
        method: 'Courier',
        status: 'In Transit',
        estimatedDelivery: '2025-08-10'
    },
    discountCodes: ['NEWUSER10', 'FREESHIP'],
    orderTotal: 40500,
    createdAt: '2025-08-04T14:25:00Z',
    updatedAt:'2025-08-04T09:25:00Z'
}

// UPDATING LITERAL OBJECT
// new item 
order.items[2] = {
    productId: 'P-003',
    name: 'HDMI Cable',
    quantity: 3,
    price: 11500,
}

//updating transId
order.payment.transactionId = 'TXN-22001'

//updating order Total
order.orderTotal = order.orderTotal + order.items[2].price;



// CLASS OBJECT

class Order {
    constructor(id, customer, address, items, payment, delivery, discountCodes, orderTotal, createdAt, updatedAt) {
        this.id = id;
        this.customer = customer;
        this.address = address;
        this.items = items;
        this.payment = payment;
        this.delivery = delivery;
        this.discountCodes = discountCodes;
        this.orderTotal = orderTotal;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        }
}

// USING CONSTRUCTOR

const order1 = new Order(
    "ORD-2025-0088",
     {
        id: "CUST-1001",
        name: "Joe DOe",
        email: "joedoe@gmail.com"
    },
    {
        street: '45 Independence Drive',
        city: 'Lilongwe',
        country: 'Malawi',
        postalCode: 265
    },
    [
        {
            productId: 'P-001',
            name: 'Wireless Mouse',
            quantity: 2,
            price: 7500,
        },
        {
            productId: 'P-002',
            name: 'Mechanical Keyboard',
            quantity: 1,
            price: 25500,
        }
    ],
    {
        method: 'Mobile Money',
        phone: '0999123456',
        transactionId: 'TXN-900123',
        success: true
    },
    {
        method: 'Courier',
        status: 'In Transit',
        estimatedDelivery: '2025-08-10'
    },
     ['NEWUSER10', 'FREESHIP'],
     40500,
     '2025-08-04T14:25:00Z',
     '2025-08-04T09:25:00Z'
);


// CONVERSION TO JSON
const JSONorder = JSON.stringify(order);

// CONVERTING BACK TO OBJECT LITERAL
const reconverted = JSON.parse(JSONorder);


