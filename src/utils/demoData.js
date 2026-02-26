// Demo data initialization for client orders
export const initializeDemoOrders = () => {
  const demoOrders = [
    {
      id: "#ORD-001",
      date: "2024-01-15",
      status: "Delivered",
      items: [
        { name: "Monstera Deliciosa", quantity: 1, price: 499 },
        { name: "Snake Plant", quantity: 2, price: 299 }
      ],
      total: 1098.5,
      shippingAddress: {
        name: "Rajesh Kumar",
        address: "123 Green Street, Garden Apartment",
        city: "Mumbai",
        zip: "400001",
        phone: "+91-9876543210"
      }
    },
    {
      id: "#ORD-002",
      date: "2024-01-16",
      status: "Shipped",
      items: [
        { name: "Peace Lily", quantity: 1, price: 349 },
        { name: "Pothos", quantity: 1, price: 199 }
      ],
      total: 577.35,
      shippingAddress: {
        name: "Priya Singh",
        address: "456 Nature Lane, Park View",
        city: "Delhi",
        zip: "110001",
        phone: "+91-8765432109"
      }
    },
    {
      id: "#ORD-003",
      date: "2024-01-17",
      status: "Processing",
      items: [
        { name: "Fiddle Leaf Fig", quantity: 1, price: 799 },
        { name: "Rubber Plant", quantity: 1, price: 599 }
      ],
      total: 1439.4,
      shippingAddress: {
        name: "Amit Patel",
        address: "789 Botanical Gardens, Tech Park",
        city: "Bangalore",
        zip: "560001",
        phone: "+91-7654321098"
      }
    },
    {
      id: "#ORD-004",
      date: "2024-01-18",
      status: "Pending",
      items: [
        { name: "ZZ Plant", quantity: 1, price: 449 }
      ],
      total: 472.05,
      shippingAddress: {
        name: "Neha Gupta",
        address: "321 Eco Living, Suburban Area",
        city: "Pune",
        zip: "411001",
        phone: "+91-6543210987"
      }
    },
    {
      id: "#ORD-005",
      date: "2024-01-10",
      status: "Delivered",
      items: [
        { name: "Spider Plant", quantity: 3, price: 199 },
        { name: "Aloe Vera", quantity: 2, price: 149 }
      ],
      total: 795.0,
      shippingAddress: {
        name: "Vikram Sharma",
        address: "654 Greenery Complex, Downtown",
        city: "Hyderabad",
        zip: "500001",
        phone: "+91-5432109876"
      }
    }
  ];

  // Save to localStorage if not already present
  if (!localStorage.getItem("orders")) {
    localStorage.setItem("orders", JSON.stringify(demoOrders));
  }
};
