import { model, Schema } from "mongoose";


const roleSchema = new Schema({
    name: String,
    description: String,
    permissions: [{ type: Schema.Types.ObjectId, ref: "Permission", default: [] }],
    permissionIds: [{ type: Schema.Types.ObjectId, ref: "Permission", default: [] }],
},
    { 
        timestamps: true,
    }
)

export const RoleModel = model("Role", roleSchema);
