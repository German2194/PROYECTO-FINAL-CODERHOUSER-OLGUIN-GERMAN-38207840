import { Router } from "express";
import Product from "../models/Product.js";

const router = Router();

router.get("/", async (req,res)=>{
  const { limit=10, page=1, sort, query } = req.query;

  const filter = query ? { category: query } : {};
  const options = {
    limit: Number(limit),
    page: Number(page),
    sort: sort === "asc" ? { price: 1 } : sort === "desc" ? { price: -1 } : {}
  };

  const result = await Product.paginate(filter, options);

  res.json({
    status: "success",
    payload: result.docs,
    totalPages: result.totalPages,
    prevPage: result.prevPage,
    nextPage: result.nextPage,
    page: result.page,
    hasPrevPage: result.hasPrevPage,
    hasNextPage: result.hasNextPage,
    prevLink: result.hasPrevPage ? `?page=${result.prevPage}` : null,
    nextLink: result.hasNextPage ? `?page=${result.nextPage}` : null
  });
});

export default router;