import { MongoConfig } from "./common/infrastructure/config/mongo.config";
import { BcryptPasswordHasherAdapter } from "./common/infrastructure/adapters/output/security/bcrypt-password-hasher.adapter";
import { JwtGenerateAdapter } from "./common/infrastructure/adapters/output/security/jwt-generate.adapter";
import { FactoryRoute } from "./factory-route";
import { AppServer } from "./server";
import { HttpErrorHandler } from "./common/infrastructure/adapters/input/handlers/http-error.handler";
import { InMemoryUserRepository } from "./core/user/infrastructure/adapters/output/persistence/in-memory/in-memory-user.repository";
import { MongoUserRepository } from "./core/user/infrastructure/adapters/output/persistence/mongo/mongo-user.repository";
import { CreateUserUseCase } from "./core/user/application/uses-cases/create-user.use-case";
import { UpdateUserUseCase } from "./core/user/application/uses-cases/update-user.use-case";
import { DeleteUserUseCase } from "./core/user/application/uses-cases/delete-user.use-case";
import { FinOneUserByIdUseCase } from "./core/user/application/uses-cases/find-one-user-by-id.use-case";
import { FindOneUserByEmailUseCase } from "./core/user/application/uses-cases/find-one-user-by-email.use-case";
import { FindAllUsersUseCase } from "./core/user/application/uses-cases/find-all-users.use-case";
import { SignInUseCase } from "./core/auth/application/use-cases/sign-in.use-case";
import { SignUpUseCase } from "./core/auth/application/use-cases/sign-up.use-case";
import { UserController } from "./core/user/infrastructure/adapters/input/controllers/user.controller";
import { AuthController } from "./core/auth/infrastructure/adapters/input/controllers/auth.controller";
import { UserRoute } from "./core/user/infrastructure/adapters/input/routes/user.route";
import { AuthRoute } from "./core/auth/infrastructure/adapters/input/routes/auth.route";
import { MongoCustomerRepository } from "./core/customer/infrastructure/adapters/output/persistence/mongo/mongo-customer.repository";
import { CreateCustomerUseCase } from "./core/customer/application/uses-cases/create-customer.use-case";
import { UpdateCustomerUseCase } from "./core/customer/application/uses-cases/update-customer.use-case";
import { DeleteCustomerUseCase } from "./core/customer/application/uses-cases/delete-customer.use-case";
import { FindOneCustomerByIdUseCase } from "./core/customer/application/uses-cases/find-one-customer-by-id.use-case";
import { FindAllCustomersUseCase } from "./core/customer/application/uses-cases/find-all-customers.use-case";
import { CustomerController } from "./core/customer/infrastructure/adapters/input/controllers/customer.controller";
import { CustomerRoute } from "./core/customer/infrastructure/adapters/input/routes/customer.route";
import { MongoSupplierRepository } from "./core/supplier/infrastructure/adapters/output/persistence/mongo/mongo-supplier.repository";
import { CreateSupplierUseCase } from "./core/supplier/application/uses-cases/create-supplier.use-case";
import { UpdateSupplierUseCase } from "./core/supplier/application/uses-cases/update-supplier.use-case";
import { DeleteSupplierUseCase } from "./core/supplier/application/uses-cases/delete-supplier.use-case";
import { FindOneSupplierByIdUseCase } from "./core/supplier/application/uses-cases/find-one-supplier-by-id.use-case";
import { FindAllSuppliersUseCase } from "./core/supplier/application/uses-cases/find-all-suppliers.use-case";
import { SupplierController } from "./core/supplier/infrastructure/adapters/input/controllers/supplier.controller";
import { SupplierRoute } from "./core/supplier/infrastructure/adapters/input/routes/supplier.route";
import { MongoEmployeeRepository } from "./core/employee/infrastructure/adapters/output/persistence/mongo/mongo-employee.repository";
import { CreateEmployeeUseCase } from "./core/employee/application/uses-cases/create-employee.use-case";
import { UpdateEmployeeUseCase } from "./core/employee/application/uses-cases/update-employee.use-case";
import { DeleteEmployeeUseCase } from "./core/employee/application/uses-cases/delete-employee.use-case";
import { FindOneEmployeeByIdUseCase } from "./core/employee/application/uses-cases/find-one-employee-by-id.use-case";
import { FindAllEmployeesUseCase } from "./core/employee/application/uses-cases/find-all-employees.use-case";
import { EmployeeController } from "./core/employee/infrastructure/adapters/input/controllers/employee.controller";
import { EmployeeRoute } from "./core/employee/infrastructure/adapters/input/routes/employee.route";
import { MongoPermissionRepository } from "./core/permission/infrastructure/adapters/output/persistence/mongo/mongo-permission.repository";
import { CreatePermissionUseCase } from "./core/permission/application/uses-cases/create-permission.use-case";
import { UpdatePermissionUseCase } from "./core/permission/application/uses-cases/update-permission.use-case";
import { DeletePermissionUseCase } from "./core/permission/application/uses-cases/delete-permission.use-case";
import { FindOnePermissionByIdUseCase } from "./core/permission/application/uses-cases/find-one-permission-by-id.use-case";
import { FindAllPermissionsUseCase } from "./core/permission/application/uses-cases/find-all-permissions.use-case";
import { PermissionController } from "./core/permission/infrastructure/adapters/input/controllers/permission.controller";
import { PermissionRoute } from "./core/permission/infrastructure/adapters/input/routes/permission.route";
import { MongoRoleRepository } from "./core/role/infrastructure/adapters/output/persistence/mongo/mongo-role.repository";
import { CreateRoleUseCase } from "./core/role/application/uses-cases/create-role.use-case";
import { UpdateRoleUseCase } from "./core/role/application/uses-cases/update-role.use-case";
import { DeleteRoleUseCase } from "./core/role/application/uses-cases/delete-role.use-case";
import { FindOneRoleByIdUseCase } from "./core/role/application/uses-cases/find-one-role-by-id.use-case";
import { FindAllRolesUseCase } from "./core/role/application/uses-cases/find-all-roles.use-case";
import { RoleController } from "./core/role/infrastructure/adapters/input/controllers/role.controller";
import { RoleRoute } from "./core/role/infrastructure/adapters/input/routes/role.route";
import { envConfig } from "./common/infrastructure/config/env.config";


const httpErrorHandler = new HttpErrorHandler();

const inMemoryUserRepository = new InMemoryUserRepository()
const mongoUserRepository = new MongoUserRepository()

const mongoCustomerRepository = new MongoCustomerRepository()
const mongoSupplierRepository = new MongoSupplierRepository()
const mongoEmployeeRepository = new MongoEmployeeRepository()
const mongoPermissionRepository = new MongoPermissionRepository()
const mongoRoleRepository = new MongoRoleRepository()

const bcryptPasswordHasherAdapter = new BcryptPasswordHasherAdapter(envConfig.saltRound);
const jwtGenerateAdapter = new JwtGenerateAdapter(envConfig.jwtSecret);

//* Use Case (User)
const createUserUseCase = new CreateUserUseCase(mongoUserRepository, bcryptPasswordHasherAdapter);
const updateUserUseCase = new UpdateUserUseCase(mongoUserRepository);
const deleteUserUseCase = new DeleteUserUseCase(mongoUserRepository);
const findOneUserByIdUseCase = new FinOneUserByIdUseCase(mongoUserRepository);
const findOneUserByEmailUseCase = new FindOneUserByEmailUseCase(mongoUserRepository);
const findAllUsersUseCase = new FindAllUsersUseCase(mongoUserRepository);

//* Use Case (Auth)
const signInUseCase = new SignInUseCase(mongoUserRepository, bcryptPasswordHasherAdapter, jwtGenerateAdapter)
const signUpUseCase = new SignUpUseCase(mongoUserRepository, bcryptPasswordHasherAdapter)

//* Use Case (Customer)
const createCustomerUseCase = new CreateCustomerUseCase(mongoCustomerRepository);
const updateCustomerUseCase = new UpdateCustomerUseCase(mongoCustomerRepository);
const deleteCustomerUseCase = new DeleteCustomerUseCase(mongoCustomerRepository);
const findOneCustomerByIdUseCase = new FindOneCustomerByIdUseCase(mongoCustomerRepository);
const findAllCustomersUseCase = new FindAllCustomersUseCase(mongoCustomerRepository);

//* Use Case (Supplier)
const createSupplierUseCase = new CreateSupplierUseCase(mongoSupplierRepository);
const updateSupplierUseCase = new UpdateSupplierUseCase(mongoSupplierRepository);
const deleteSupplierUseCase = new DeleteSupplierUseCase(mongoSupplierRepository);
const findOneSupplierByIdUseCase = new FindOneSupplierByIdUseCase(mongoSupplierRepository);
const findAllSuppliersUseCase = new FindAllSuppliersUseCase(mongoSupplierRepository);

//* Use Case (Employee)
const createEmployeeUseCase = new CreateEmployeeUseCase(mongoEmployeeRepository);
const updateEmployeeUseCase = new UpdateEmployeeUseCase(mongoEmployeeRepository);
const deleteEmployeeUseCase = new DeleteEmployeeUseCase(mongoEmployeeRepository);
const findOneEmployeeByIdUseCase = new FindOneEmployeeByIdUseCase(mongoEmployeeRepository);
const findAllEmployeesUseCase = new FindAllEmployeesUseCase(mongoEmployeeRepository);

//* Use Case (Permission)
const createPermissionUseCase = new CreatePermissionUseCase(mongoPermissionRepository);
const updatePermissionUseCase = new UpdatePermissionUseCase(mongoPermissionRepository);
const deletePermissionUseCase = new DeletePermissionUseCase(mongoPermissionRepository);
const findOnePermissionByIdUseCase = new FindOnePermissionByIdUseCase(mongoPermissionRepository);
const findAllPermissionsUseCase = new FindAllPermissionsUseCase(mongoPermissionRepository);

//* Use Case (Role)
const createRoleUseCase = new CreateRoleUseCase(mongoRoleRepository);
const updateRoleUseCase = new UpdateRoleUseCase(mongoRoleRepository);
const deleteRoleUseCase = new DeleteRoleUseCase(mongoRoleRepository);
const findOneRoleByIdUseCase = new FindOneRoleByIdUseCase(mongoRoleRepository);
const findAllRolesUseCase = new FindAllRolesUseCase(mongoRoleRepository);


//* Controllers (User)
const userController = new UserController(
    createUserUseCase,
    updateUserUseCase,
    deleteUserUseCase,
    findOneUserByIdUseCase,
    findOneUserByEmailUseCase,
    findAllUsersUseCase,
    httpErrorHandler
)
//* Controllers (Auth)
const authController = new AuthController(
    signInUseCase,
    signUpUseCase,
    httpErrorHandler
)
//* Controllers (Customer)
const customerController = new CustomerController(
    createCustomerUseCase,
    updateCustomerUseCase,
    deleteCustomerUseCase,
    findOneCustomerByIdUseCase,
    findAllCustomersUseCase,
    httpErrorHandler
)
//* Controllers (Supplier)
const supplierController = new SupplierController(
    createSupplierUseCase,
    updateSupplierUseCase,
    deleteSupplierUseCase,
    findOneSupplierByIdUseCase,
    findAllSuppliersUseCase,
    httpErrorHandler
)
//* Controllers (Employee)
const employeeController = new EmployeeController(
    createEmployeeUseCase,
    updateEmployeeUseCase,
    deleteEmployeeUseCase,
    findOneEmployeeByIdUseCase,
    findAllEmployeesUseCase,
    httpErrorHandler
)
//* Controllers (Permission)
const permissionController = new PermissionController(
    createPermissionUseCase,
    updatePermissionUseCase,
    deletePermissionUseCase,
    findOnePermissionByIdUseCase,
    findAllPermissionsUseCase,
    httpErrorHandler
)
//* Controllers (Role)
const roleController = new RoleController(
    createRoleUseCase,
    updateRoleUseCase,
    deleteRoleUseCase,
    findOneRoleByIdUseCase,
    findAllRolesUseCase,
    httpErrorHandler
)

//* Routes (User)
const userRoute = new UserRoute(userController);

//* Routes (Auth)
const authRoute = new AuthRoute(authController);

//* Routes (Customer)
const customerRoute = new CustomerRoute(customerController);

//* Routes (Supplier)
const supplierRoute = new SupplierRoute(supplierController);

//* Routes (Employee)
const employeeRoute = new EmployeeRoute(employeeController);

//* Routes (Permission)
const permissionRoute = new PermissionRoute(permissionController);

//* Routes (Role)
const roleRoute = new RoleRoute(roleController);

const factory = new FactoryRoute(userRoute, authRoute, customerRoute, supplierRoute, employeeRoute, permissionRoute, roleRoute);

export const mongoConfig = new MongoConfig({
    uri: envConfig.mongoUri,
    dbName: envConfig.mongoDbName
});


export const server = new AppServer({ port: envConfig.port, router: factory.router });



