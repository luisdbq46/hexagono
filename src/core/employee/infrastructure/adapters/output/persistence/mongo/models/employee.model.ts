import { model, Schema } from "mongoose";


const employeeSchema = new Schema({
    lastName: String,
    firstName: String,
    birthDate: Date,
    photo: String,
    notes: String,
},
    { 
        timestamps: true,
    }
)

export const EmployeeModel = model("Employee", employeeSchema);