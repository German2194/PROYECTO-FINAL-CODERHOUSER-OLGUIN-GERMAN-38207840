import express from "express";
import mongoose from "mongoose";
import productsRouter from "./routes/products.router.js";
import cartsRouter from "./routes/carts.router.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect("mongodb://localhost:27017/coderhouse")
.then(()=>console.log("Mongo conectado"));

app.use("/api/products", productsRouter);
app.use("/api/carts", cartsRouter);

app.listen(8080, ()=>console.log("Servidor activo en 8080"));