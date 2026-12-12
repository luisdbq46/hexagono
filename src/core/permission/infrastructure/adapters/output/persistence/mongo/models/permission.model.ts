import { model, Schema } from "mongoose";


const permissionSchema = new Schema({
    name: String,
    description: String,
},
    { 
        timestamps: true,
    }
)

export const PermissionModel = model("Permission", permissionSchema);
