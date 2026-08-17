import json
import os
import uuid

def gen_id():
    return f"AAAAA{uuid.uuid4().hex[:18].upper()}"

def make_staruml_project(name, elements, diagrams=None):
    proj_id = gen_id()
    model_id = gen_id()
    
    project = {
        "_type": "Project",
        "_id": proj_id,
        "name": name,
        "ownedElements": [
            {
                "_type": "UMLModel",
                "_id": model_id,
                "_parent": {"$ref": proj_id},
                "name": "Model",
                "ownedElements": elements
            }
        ]
    }
    return project

# 01 - System Architecture
def make_01():
    pkg_id = gen_id()
    return make_staruml_project("01 System Architecture", [
        {
            "_type": "UMLPackage",
            "_id": pkg_id,
            "name": "System Architecture",
            "ownedElements": [
                {"_type": "UMLComponent", "_id": gen_id(), "name": "React SPA (Browser)"},
                {"_type": "UMLComponent", "_id": gen_id(), "name": "React Router"},
                {"_type": "UMLComponent", "_id": gen_id(), "name": "Axios HTTP Client"},
                {"_type": "UMLComponent", "_id": gen_id(), "name": "Express.js API Server"},
                {"_type": "UMLComponent", "_id": gen_id(), "name": "Auth Middleware"},
                {"_type": "UMLComponent", "_id": gen_id(), "name": "Role Middleware"},
                {"_type": "UMLComponent", "_id": gen_id(), "name": "Controllers"},
                {"_type": "UMLComponent", "_id": gen_id(), "name": "Sequelize ORM"},
                {"_type": "UMLComponent", "_id": gen_id(), "name": "Multer Upload Middleware"},
                {"_type": "UMLComponent", "_id": gen_id(), "name": "SQLite / PostgreSQL Database"},
                {"_type": "UMLComponent", "_id": gen_id(), "name": "File Storage (uploads/)"}
            ]
        }
    ])

# 02 - Client Server Architecture
def make_02():
    return make_staruml_project("02 Client-Server Architecture", [
        {
            "_type": "UMLPackage",
            "_id": gen_id(),
            "name": "Client Layer",
            "ownedElements": [
                {"_type": "UMLClass", "_id": gen_id(), "name": "Pages & Components"},
                {"_type": "UMLClass", "_id": gen_id(), "name": "API Services (Axios)"},
                {"_type": "UMLClass", "_id": gen_id(), "name": "AuthContext State"}
            ]
        },
        {
            "_type": "UMLPackage",
            "_id": gen_id(),
            "name": "Server Layer",
            "ownedElements": [
                {"_type": "UMLClass", "_id": gen_id(), "name": "API Routes"},
                {"_type": "UMLClass", "_id": gen_id(), "name": "Middleware Stack"},
                {"_type": "UMLClass", "_id": gen_id(), "name": "Controllers"},
                {"_type": "UMLClass", "_id": gen_id(), "name": "Sequelize Models"}
            ]
        }
    ])

# 03 - ERD
def make_03():
    erd_model_id = gen_id()
    return {
        "_type": "Project",
        "_id": gen_id(),
        "name": "03 Entity Relationship Diagram",
        "ownedElements": [
            {
                "_type": "ERDDataModel",
                "_id": erd_model_id,
                "name": "Data Model",
                "ownedElements": [
                    {
                        "_type": "ERDEntity",
                        "_id": gen_id(),
                        "name": "USER",
                        "columns": [
                            {"_type": "ERDColumn", "_id": gen_id(), "name": "id", "type": "INTEGER", "primaryKey": True},
                            {"_type": "ERDColumn", "_id": gen_id(), "name": "name", "type": "VARCHAR"},
                            {"_type": "ERDColumn", "_id": gen_id(), "name": "email", "type": "VARCHAR", "unique": True},
                            {"_type": "ERDColumn", "_id": gen_id(), "name": "passwordHash", "type": "VARCHAR"},
                            {"_type": "ERDColumn", "_id": gen_id(), "name": "role", "type": "ENUM('admin','manager','customer')"}
                        ]
                    },
                    {
                        "_type": "ERDEntity",
                        "_id": gen_id(),
                        "name": "CATEGORY",
                        "columns": [
                            {"_type": "ERDColumn", "_id": gen_id(), "name": "id", "type": "INTEGER", "primaryKey": True},
                            {"_type": "ERDColumn", "_id": gen_id(), "name": "name", "type": "VARCHAR", "unique": True}
                        ]
                    },
                    {
                        "_type": "ERDEntity",
                        "_id": gen_id(),
                        "name": "VEHICLE",
                        "columns": [
                            {"_type": "ERDColumn", "_id": gen_id(), "name": "id", "type": "INTEGER", "primaryKey": True},
                            {"_type": "ERDColumn", "_id": gen_id(), "name": "name", "type": "VARCHAR"},
                            {"_type": "ERDColumn", "_id": gen_id(), "name": "brand", "type": "VARCHAR"},
                            {"_type": "ERDColumn", "_id": gen_id(), "name": "model", "type": "VARCHAR"},
                            {"_type": "ERDColumn", "_id": gen_id(), "name": "year", "type": "INTEGER"},
                            {"_type": "ERDColumn", "_id": gen_id(), "name": "dailyPrice", "type": "DECIMAL(10,2)"},
                            {"_type": "ERDColumn", "_id": gen_id(), "name": "categoryId", "type": "INTEGER", "foreignKey": True},
                            {"_type": "ERDColumn", "_id": gen_id(), "name": "managerId", "type": "INTEGER", "foreignKey": True}
                        ]
                    },
                    {
                        "_type": "ERDEntity",
                        "_id": gen_id(),
                        "name": "RENTAL_REQUEST",
                        "columns": [
                            {"_type": "ERDColumn", "_id": gen_id(), "name": "id", "type": "INTEGER", "primaryKey": True},
                            {"_type": "ERDColumn", "_id": gen_id(), "name": "startDate", "type": "DATEONLY"},
                            {"_type": "ERDColumn", "_id": gen_id(), "name": "endDate", "type": "DATEONLY"},
                            {"_type": "ERDColumn", "_id": gen_id(), "name": "status", "type": "ENUM('pending','approved','rejected')"},
                            {"_type": "ERDColumn", "_id": gen_id(), "name": "customerId", "type": "INTEGER", "foreignKey": True},
                            {"_type": "ERDColumn", "_id": gen_id(), "name": "vehicleId", "type": "INTEGER", "foreignKey": True},
                            {"_type": "ERDColumn", "_id": gen_id(), "name": "reviewedBy", "type": "INTEGER", "foreignKey": True}
                        ]
                    }
                ]
            }
        ]
    }

# 04 - Database Schema
def make_04():
    return make_staruml_project("04 Database Schema", [
        {
            "_type": "UMLClass",
            "_id": gen_id(),
            "name": "users",
            "attributes": [
                {"_type": "UMLAttribute", "_id": gen_id(), "name": "id: int PK"},
                {"_type": "UMLAttribute", "_id": gen_id(), "name": "name: string"},
                {"_type": "UMLAttribute", "_id": gen_id(), "name": "email: string UNIQUE"},
                {"_type": "UMLAttribute", "_id": gen_id(), "name": "passwordHash: string"},
                {"_type": "UMLAttribute", "_id": gen_id(), "name": "role: enum(admin,manager,customer)"}
            ]
        },
        {
            "_type": "UMLClass",
            "_id": gen_id(),
            "name": "categories",
            "attributes": [
                {"_type": "UMLAttribute", "_id": gen_id(), "name": "id: int PK"},
                {"_type": "UMLAttribute", "_id": gen_id(), "name": "name: string UNIQUE"}
            ]
        },
        {
            "_type": "UMLClass",
            "_id": gen_id(),
            "name": "vehicles",
            "attributes": [
                {"_type": "UMLAttribute", "_id": gen_id(), "name": "id: int PK"},
                {"_type": "UMLAttribute", "_id": gen_id(), "name": "name: string"},
                {"_type": "UMLAttribute", "_id": gen_id(), "name": "brand: string"},
                {"_type": "UMLAttribute", "_id": gen_id(), "name": "model: string"},
                {"_type": "UMLAttribute", "_id": gen_id(), "name": "year: int"},
                {"_type": "UMLAttribute", "_id": gen_id(), "name": "transmission: enum(automatic,manual)"},
                {"_type": "UMLAttribute", "_id": gen_id(), "name": "fuelType: enum(petrol,diesel,electric,hybrid)"},
                {"_type": "UMLAttribute", "_id": gen_id(), "name": "dailyPrice: decimal"},
                {"_type": "UMLAttribute", "_id": gen_id(), "name": "availabilityStatus: enum(available,unavailable)"},
                {"_type": "UMLAttribute", "_id": gen_id(), "name": "categoryId: int FK"},
                {"_type": "UMLAttribute", "_id": gen_id(), "name": "managerId: int FK"}
            ]
        },
        {
            "_type": "UMLClass",
            "_id": gen_id(),
            "name": "rental_requests",
            "attributes": [
                {"_type": "UMLAttribute", "_id": gen_id(), "name": "id: int PK"},
                {"_type": "UMLAttribute", "_id": gen_id(), "name": "startDate: date"},
                {"_type": "UMLAttribute", "_id": gen_id(), "name": "endDate: date"},
                {"_type": "UMLAttribute", "_id": gen_id(), "name": "status: enum(pending,approved,rejected)"},
                {"_type": "UMLAttribute", "_id": gen_id(), "name": "customerId: int FK"},
                {"_type": "UMLAttribute", "_id": gen_id(), "name": "vehicleId: int FK"},
                {"_type": "UMLAttribute", "_id": gen_id(), "name": "reviewedBy: int FK"}
            ]
        }
    ])

# 05 - Use Case
def make_05():
    return make_staruml_project("05 Use Case Diagram", [
        {"_type": "UMLActor", "_id": gen_id(), "name": "Admin"},
        {"_type": "UMLActor", "_id": gen_id(), "name": "Vehicle Manager"},
        {"_type": "UMLActor", "_id": gen_id(), "name": "Customer"},
        {"_type": "UMLUseCase", "_id": gen_id(), "name": "Manage Users"},
        {"_type": "UMLUseCase", "_id": gen_id(), "name": "Manage All Vehicles"},
        {"_type": "UMLUseCase", "_id": gen_id(), "name": "Approve / Reject Requests"},
        {"_type": "UMLUseCase", "_id": gen_id(), "name": "View Admin Dashboard"},
        {"_type": "UMLUseCase", "_id": gen_id(), "name": "Manage Own Vehicles"},
        {"_type": "UMLUseCase", "_id": gen_id(), "name": "Upload Vehicle Images"},
        {"_type": "UMLUseCase", "_id": gen_id(), "name": "View Fleet Requests"},
        {"_type": "UMLUseCase", "_id": gen_id(), "name": "Register / Login"},
        {"_type": "UMLUseCase", "_id": gen_id(), "name": "Browse & Search Vehicles"},
        {"_type": "UMLUseCase", "_id": gen_id(), "name": "Submit Rental Request"},
        {"_type": "UMLUseCase", "_id": gen_id(), "name": "View Own Requests"}
    ])

# 06 - Activity Rental Lifecycle
def make_06():
    act_id = gen_id()
    return make_staruml_project("06 Activity Rental Request Lifecycle", [
        {
            "_type": "UMLActivity",
            "_id": act_id,
            "name": "Rental Lifecycle Activity",
            "nodes": [
                {"_type": "UMLInitialNode", "_id": gen_id(), "name": "Start"},
                {"_type": "UMLAction", "_id": gen_id(), "name": "Select Vehicle & Dates"},
                {"_type": "UMLDecisionNode", "_id": gen_id(), "name": "Client Validation"},
                {"_type": "UMLAction", "_id": gen_id(), "name": "POST /api/requests"},
                {"_type": "UMLDecisionNode", "_id": gen_id(), "name": "Date Overlap Check"},
                {"_type": "UMLAction", "_id": gen_id(), "name": "Create Request (status=pending)"},
                {"_type": "UMLAction", "_id": gen_id(), "name": "Admin Review"},
                {"_type": "UMLDecisionNode", "_id": gen_id(), "name": "Approval Re-check Overlap"},
                {"_type": "UMLAction", "_id": gen_id(), "name": "Status -> approved"},
                {"_type": "UMLAction", "_id": gen_id(), "name": "Status -> rejected"},
                {"_type": "UMLActivityFinalNode", "_id": gen_id(), "name": "End"}
            ]
        }
    ])

# 07 - Sequence Login
def make_07():
    seq_id = gen_id()
    return make_staruml_project("07 Sequence User Login", [
        {
            "_type": "UMLInteraction",
            "_id": seq_id,
            "name": "User Login Sequence",
            "lifelines": [
                {"_type": "UMLLifeline", "_id": gen_id(), "name": "User"},
                {"_type": "UMLLifeline", "_id": gen_id(), "name": "React Client"},
                {"_type": "UMLLifeline", "_id": gen_id(), "name": "Express Server"},
                {"_type": "UMLLifeline", "_id": gen_id(), "name": "Auth Controller"},
                {"_type": "UMLLifeline", "_id": gen_id(), "name": "Database"}
            ],
            "messages": [
                {"_type": "UMLMessage", "_id": gen_id(), "name": "Submit Login Form (email, password)"},
                {"_type": "UMLMessage", "_id": gen_id(), "name": "POST /api/auth/login"},
                {"_type": "UMLMessage", "_id": gen_id(), "name": "User.findOne({where:{email}})"},
                {"_type": "UMLMessage", "_id": gen_id(), "name": "bcrypt.compare(password, hash)"},
                {"_type": "UMLMessage", "_id": gen_id(), "name": "jwt.sign({id, role})"},
                {"_type": "UMLMessage", "_id": gen_id(), "name": "200 OK {user, token}"}
            ]
        }
    ])

# 08 - Sequence Rental Request
def make_08():
    seq_id = gen_id()
    return make_staruml_project("08 Sequence Vehicle Rental Request", [
        {
            "_type": "UMLInteraction",
            "_id": seq_id,
            "name": "Rental Request Sequence",
            "lifelines": [
                {"_type": "UMLLifeline", "_id": gen_id(), "name": "Customer"},
                {"_type": "UMLLifeline", "_id": gen_id(), "name": "React Client"},
                {"_type": "UMLLifeline", "_id": gen_id(), "name": "Express API"},
                {"_type": "UMLLifeline", "_id": gen_id(), "name": "Database"},
                {"_type": "UMLLifeline", "_id": gen_id(), "name": "Admin"}
            ],
            "messages": [
                {"_type": "UMLMessage", "_id": gen_id(), "name": "Request Rental (startDate, endDate)"},
                {"_type": "UMLMessage", "_id": gen_id(), "name": "POST /api/requests"},
                {"_type": "UMLMessage", "_id": gen_id(), "name": "Check date overlap"},
                {"_type": "UMLMessage", "_id": gen_id(), "name": "Create request (status=pending)"},
                {"_type": "UMLMessage", "_id": gen_id(), "name": "PATCH /api/requests/:id/approve"},
                {"_type": "UMLMessage", "_id": gen_id(), "name": "Re-check overlap & update status=approved"}
            ]
        }
    ])

# 09 - CRUD Lifecycle
def make_09():
    return make_staruml_project("09 CRUD Request Lifecycle", [
        {
            "_type": "UMLPackage",
            "_id": gen_id(),
            "name": "CRUD Request Layers",
            "ownedElements": [
                {"_type": "UMLComponent", "_id": gen_id(), "name": "UI Component"},
                {"_type": "UMLComponent", "_id": gen_id(), "name": "API Service (Axios)"},
                {"_type": "UMLComponent", "_id": gen_id(), "name": "Route Handler"},
                {"_type": "UMLComponent", "_id": gen_id(), "name": "Middleware Chain"},
                {"_type": "UMLComponent", "_id": gen_id(), "name": "Controller"},
                {"_type": "UMLComponent", "_id": gen_id(), "name": "Sequelize Model"},
                {"_type": "UMLComponent", "_id": gen_id(), "name": "Database"}
            ]
        }
    ])

# 10 - Auth Flow
def make_10():
    act_id = gen_id()
    return make_staruml_project("10 Authentication Flow", [
        {
            "_type": "UMLActivity",
            "_id": act_id,
            "name": "Authentication Flow Activity",
            "nodes": [
                {"_type": "UMLInitialNode", "_id": gen_id(), "name": "App Load"},
                {"_type": "UMLDecisionNode", "_id": gen_id(), "name": "Token in localStorage?"},
                {"_type": "UMLAction", "_id": gen_id(), "name": "GET /api/auth/me"},
                {"_type": "UMLDecisionNode", "_id": gen_id(), "name": "Token Valid?"},
                {"_type": "UMLAction", "_id": gen_id(), "name": "Hydrate AuthContext User"},
                {"_type": "UMLAction", "_id": gen_id(), "name": "Clear Token & Redirect /login"},
                {"_type": "UMLAction", "_id": gen_id(), "name": "Attach Bearer Token (Axios Interceptor)"},
                {"_type": "UMLAction", "_id": gen_id(), "name": "Catch 401 -> Auto Logout"}
            ]
        }
    ])

# 11 - Component Hierarchy
def make_11():
    return make_staruml_project("11 React Component Hierarchy", [
        {
            "_type": "UMLClass",
            "_id": gen_id(),
            "name": "App",
            "operations": [
                {"_type": "UMLOperation", "_id": gen_id(), "name": "renders BrowserRouter"}
            ]
        },
        {"_type": "UMLClass", "_id": gen_id(), "name": "AuthProvider (Context)"},
        {"_type": "UMLClass", "_id": gen_id(), "name": "Navbar"},
        {"_type": "UMLClass", "_id": gen_id(), "name": "Sidebar"},
        {"_type": "UMLClass", "_id": gen_id(), "name": "AppRoutes"},
        {"_type": "UMLClass", "_id": gen_id(), "name": "ProtectedRoute"},
        {"_type": "UMLClass", "_id": gen_id(), "name": "Home"},
        {"_type": "UMLClass", "_id": gen_id(), "name": "VehicleList"},
        {"_type": "UMLClass", "_id": gen_id(), "name": "VehicleDetail"},
        {"_type": "UMLClass", "_id": gen_id(), "name": "AdminOverview"},
        {"_type": "UMLClass", "_id": gen_id(), "name": "AdminUsers"},
        {"_type": "UMLClass", "_id": gen_id(), "name": "AdminVehicles"},
        {"_type": "UMLClass", "_id": gen_id(), "name": "AdminRequests"},
        {"_type": "UMLClass", "_id": gen_id(), "name": "VehicleCard"},
        {"_type": "UMLClass", "_id": gen_id(), "name": "StatCard"}
    ])

# 12 - Folder Structure
def make_12():
    return make_staruml_project("12 Folder Structure", [
        {
            "_type": "UMLPackage",
            "_id": gen_id(),
            "name": "server/",
            "ownedElements": [
                {"_type": "UMLPackage", "_id": gen_id(), "name": "config/"},
                {"_type": "UMLPackage", "_id": gen_id(), "name": "models/"},
                {"_type": "UMLPackage", "_id": gen_id(), "name": "seeders/"},
                {"_type": "UMLPackage", "_id": gen_id(), "name": "routes/"},
                {"_type": "UMLPackage", "_id": gen_id(), "name": "controllers/"},
                {"_type": "UMLPackage", "_id": gen_id(), "name": "middleware/"},
                {"_type": "UMLPackage", "_id": gen_id(), "name": "utils/"},
                {"_type": "UMLPackage", "_id": gen_id(), "name": "uploads/"}
            ]
        },
        {
            "_type": "UMLPackage",
            "_id": gen_id(),
            "name": "client/",
            "ownedElements": [
                {"_type": "UMLPackage", "_id": gen_id(), "name": "src/components/"},
                {"_type": "UMLPackage", "_id": gen_id(), "name": "src/pages/"},
                {"_type": "UMLPackage", "_id": gen_id(), "name": "src/context/"},
                {"_type": "UMLPackage", "_id": gen_id(), "name": "src/services/"},
                {"_type": "UMLPackage", "_id": gen_id(), "name": "src/routes/"}
            ]
        },
        {
            "_type": "UMLPackage",
            "_id": gen_id(),
            "name": "docs/",
            "ownedElements": [
                {"_type": "UMLPackage", "_id": gen_id(), "name": "report/"},
                {"_type": "UMLPackage", "_id": gen_id(), "name": "diagrams/"},
                {"_type": "UMLPackage", "_id": gen_id(), "name": "obsidian-vault/"}
            ]
        }
    ])

# 13 - Deployment Diagram
def make_13():
    return make_staruml_project("13 Deployment Diagram", [
        {
            "_type": "UMLNode",
            "_id": gen_id(),
            "name": "Client Browser",
            "ownedElements": [
                {"_type": "UMLArtifact", "_id": gen_id(), "name": "React SPA Bundle"}
            ]
        },
        {
            "_type": "UMLNode",
            "_id": gen_id(),
            "name": "Reverse Proxy (Nginx)",
            "ownedElements": [
                {"_type": "UMLArtifact", "_id": gen_id(), "name": "SSL / Static Proxy / API Route Proxy"}
            ]
        },
        {
            "_type": "UMLNode",
            "_id": gen_id(),
            "name": "Application Server",
            "ownedElements": [
                {"_type": "UMLArtifact", "_id": gen_id(), "name": "Node.js / Express App (PM2)"}
            ]
        },
        {
            "_type": "UMLNode",
            "_id": gen_id(),
            "name": "Database Server",
            "ownedElements": [
                {"_type": "UMLArtifact", "_id": gen_id(), "name": "PostgreSQL Database"}
            ]
        },
        {
            "_type": "UMLNode",
            "_id": gen_id(),
            "name": "Cloud Storage",
            "ownedElements": [
                {"_type": "UMLArtifact", "_id": gen_id(), "name": "AWS S3 / Cloudinary Bucket"}
            ]
        }
    ])

generators = [
    ("01-system-architecture.mdj", make_01),
    ("02-client-server-architecture.mdj", make_02),
    ("03-erd.mdj", make_03),
    ("04-database-schema.mdj", make_04),
    ("05-use-case.mdj", make_05),
    ("06-activity-rental-lifecycle.mdj", make_06),
    ("07-sequence-login.mdj", make_07),
    ("08-sequence-rental-request.mdj", make_08),
    ("09-crud-lifecycle.mdj", make_09),
    ("10-auth-flow.mdj", make_10),
    ("11-component-hierarchy.mdj", make_11),
    ("12-folder-structure.mdj", make_12),
    ("13-deployment.mdj", make_13),
]

output_dir = os.path.dirname(os.path.abspath(__file__))
staruml_dir = os.path.join(output_dir, "staruml")
os.makedirs(staruml_dir, exist_ok=True)

# Generate individual .mdj files
for filename, gen_fn in generators:
    data = gen_fn()
    
    # Save in docs/diagrams/<NN>-<name>.mdj
    filepath = os.path.join(output_dir, filename)
    with open(filepath, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)
    print(f"Generated: {filepath}")

    # Also save in docs/diagrams/staruml/<NN>-<name>.mdj
    staruml_filepath = os.path.join(staruml_dir, filename)
    with open(staruml_filepath, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)

# Generate Master Unified StarUML Project File
master_proj_id = gen_id()
master_models = []
for filename, gen_fn in generators:
    proj_data = gen_fn()
    if "ownedElements" in proj_data:
        for elem in proj_data["ownedElements"]:
            elem["_parent"] = {"$ref": master_proj_id}
            master_models.append(elem)

master_project = {
    "_type": "Project",
    "_id": master_proj_id,
    "name": "AutoRent Complete StarUML Project",
    "ownedElements": master_models
}

master_path = os.path.join(staruml_dir, "AutoRent_Master_Project.mdj")
with open(master_path, "w", encoding="utf-8") as f:
    json.dump(master_project, f, indent=2)

print(f"Generated Master Project: {master_path}")
