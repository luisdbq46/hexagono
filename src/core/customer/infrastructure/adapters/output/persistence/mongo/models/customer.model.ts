import { model, Schema } from "mongoose";


const customerSchema = new Schema({
    customerName: String,
    contactName: String,
    address: String,
    city: String,
    postalCode: String,
    country: String,
},
    { 
        timestamps: true,
    }
)

export const CustomerModel = model("Customer", customerSchema);