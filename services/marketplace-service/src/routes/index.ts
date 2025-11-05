import { Router } from "express";
import { createListingHandler, getAllListingsHandler, buyListingHandler } from "../controllers/listingController";
import { getAllOrdersHandler, updateOrderStatusHandler } from "../controllers/orderController";
import { placeBidHandler, getBidsHandler, closeAuctionHandler } from "../controllers/bidController";

const router = Router();

// Listing routes
router.post("/listings", createListingHandler);
router.get("/listings", getAllListingsHandler);
router.post("/listings/:id/purchase", buyListingHandler);

// Auction routes
router.post("/listings/:id/bid", placeBidHandler);
router.get("/listings/:id/bids", getBidsHandler);
router.post("/listings/:id/close", closeAuctionHandler);

// Orders
router.get("/orders", getAllOrdersHandler);
router.post("/orders/update", updateOrderStatusHandler);

export default router;
