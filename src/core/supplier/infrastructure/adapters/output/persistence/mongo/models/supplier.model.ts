import { model, Schema } from "mongoose";


const supplierSchema = new Schema({
    supplierName: String,
    contactName: String,
    address: String,
    city: String,
    postalCode: String,
    country: String,
    phone: String,
},
    { 
        timestamps: true,
    }
)

export const SupplierModel = model("Supplier", supplierSchema);
