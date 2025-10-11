export const en = {
	common: {
		exploreProducts: "Explore products",
		yourShoppingCart: "Your Shopping Cart",
		emptyCartTitle: "Your Shopping Cart is empty",
		emptyCartSubtitle: "Looks like you haven't added any items to the cart yet.",
		qty: "Qty",
		yourTotal: "Your Total",
		shippingCalculatedNext: "Shipping will be calculated in the next step",
		orderNumber: "Order number",
		datePlaced: "Date placed",
		paymentStatus: "Payment status",
		copyright: "Copyright © {year} Qalami, Inc.",
		totalAmountIncludingDelivery: "Total amount including delivery",
	},
	nav: {
		all: "All",
	},
} as const;

export type Dictionary = typeof en;
