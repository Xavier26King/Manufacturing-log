// import PermissionRouteMapping from "../model/master table/permission-route-mappings.js.js";
// import { Roles } from "../model/master table/roles.js"; // Import the Roles model
// import ErrorController from "../controllers/errors/errorController.js";

// export const authorize = (requiredPermissionName) => {
//   return async (req, res, next) => {
//     try {
//       const user = req.user; // Ensure user is populated from authentication middleware
//       if (!user) {
//         ErrorController.throwUnauthorizedError("You are not authorized!!!");
//       }

//       const userRoles = user.roles || []; // Get user roles (array of role IDs)
//       console.log("User Roles:", userRoles); // Debugging

//       let isAuthorized = false;

//       // Fetch the permission document for the requiredPermissionName
//       const permission = await PermissionRouteMapping.findOne({
//         permissionName: requiredPermissionName
//       });

//       if (!permission) {
//         console.log("Permission not found:", requiredPermissionName); // Debugging
//         ErrorController.throwForbiddenError("Permission not found");
//       }

//       console.log("Permission:", permission); // Debugging

//       // Fetch the user's roles from the Roles collection
//       const roles = await Roles.find({ _id: { $in: userRoles } });
//       console.log("Fetched Roles:", roles); // Debugging

//       // Check if the user has any role that is authorized for this permission
//       for (const role of roles) {
//         // Ensure role.authorisedFor is an array
//         const roleAuthorisedFor = Array.isArray(role.authorisedFor)
//           ? role.authorisedFor
//           : [];

//         console.log("Role Authorised For:", roleAuthorisedFor); // Debugging

//         // Check if the role is authorized for the required permission
//         if (roleAuthorisedFor.includes(requiredPermissionName)) {
//           isAuthorized = true;
//           break;
//         }
//       }

//       if (!isAuthorized) {
//         console.log("Access denied for user:", user.username); // Debugging
//         ErrorController.throwForbiddenError("Access denied");
//       }

//       next(); // User is authorized
//     } catch (error) {
//       next(error);
//     }
//   };
// };

import PermissionRouteMapping from "../model/master table/permission-route-mappings.js.js";
import ErrorController from "../controllers/errors/errorController.js";

export const authorize = (requiredPermissionName) => {
  return async (req, res, next) => {
    try {
      const user = req.user; // Ensure user is populated from authentication middleware
      if (!user || !user.roles || user.roles.length === 0) {
        return ErrorController.throwForbiddenError(
          "No roles assigned to the user"
        );
      }

      const userRoles = user.roles; // Get the roles of the user

      // Fetch the permission document for the requiredPermissionName
      const permission = await PermissionRouteMapping.findOne({
        permissionName: requiredPermissionName
      });

      if (!permission) {
        return ErrorController.throwForbiddenError("Permission not found");
      }

      // Check if any role in userRoles has the required permission
      let isAuthorized = false;
      for (const role of userRoles) {
        const roleAuthorisedFor = Array.isArray(role.authorisedFor)
          ? role.authorisedFor
          : [];
        if (roleAuthorisedFor.includes(requiredPermissionName)) {
          isAuthorized = true;
          break;
        }
      }

      if (!isAuthorized) {
        return ErrorController.throwForbiddenError("Access denied");
      }

      next(); // User is authorized
    } catch (error) {
      next(error);
    }
  };
};

// authorize.js (middleware)
// import { authorizeUser } from "../services/authorizationService.js";
// import ErrorController from "../controllers/errors/errorController.js";

// export const authorize = () => {
//   return async (req, res, next) => {
//     try {
//       const user = req.user; // Ensure user is populated from authentication middleware

//       // Dynamically determine the required permission based on the route and request method
//       const requiredPermissionName = `${
//         req.baseUrl.split("/")[1]
//       }_${req.method.toLowerCase()}`;
//       console.log("Required Permission Name:", requiredPermissionName); // Debugging

//       // Call the authorization service to check if the user is authorized
//       const isAuthorized = await authorizeUser(user, requiredPermissionName);

//       if (!isAuthorized) {
//         return ErrorController.throwForbiddenError("Access denied");
//       }

//       next(); // User is authorized
//     } catch (error) {
//       next(error);
//     }
//   };
// };
