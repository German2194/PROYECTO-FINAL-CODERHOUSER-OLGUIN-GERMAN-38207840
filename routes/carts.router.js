import { Router } from "express";
import Cart from "../models/Cart.js";

const router = Router();

router.post("/", async (req,res)=>{
  const cart = await Cart.create({ products: [] });
  res.json(cart);
});

router.get("/:cid", async (req,res)=>{
  const cart = await Cart.findById(req.params.cid).populate("products.product");
  res.json(cart);
});

router.delete("/:cid", async (req,res)=>{
  await Cart.findByIdAndUpdate(req.params.cid,{ products: [] });
  res.json({ status: "success" });
});

router.delete("/:cid/products/:pid", async (req,res)=>{
  await Cart.findByIdAndUpdate(req.params.cid,{
    $pull: { products: { product: req.params.pid } }
  });
  res.json({ status: "success" });
});

router.put("/:cid", async (req,res)=>{
  await Cart.findByIdAndUpdate(req.params.cid,{ products: req.body });
  res.json({ status: "success" });
});

router.put("/:cid/products/:pid", async (req,res)=>{
  const cart = await Cart.findById(req.params.cid);
  const prod = cart.products.find(p=>p.product == req.params.pid);
  prod.quantity = req.body.quantity;
  await cart.save();
  res.json(cart);
});

export default router;