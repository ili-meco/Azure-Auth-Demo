/*
 * Temporary authConfig for demo when admin consent is not available
 * This version removes the custom API scope to allow demo without admin approval
 */

import { LogLevel } from "@azure/msal-browser";

export const msalConfig = {
    auth: {
        clientId: "1bbdeef7-cc31-473a-b3bd-73a9cccb1d49",
        authority: "https://login.microsoftonline.com/16b3c013-d300-468d-ac64-7eda0820b6d3",
        redirectUri: "http://localhost:3000",
    },
    cache: {
        cacheLocation: "sessionStorage",
        storeAuthStateInCookie: false,
    },
    system: {	
        loggerOptions: {	
            loggerCallback: (level, message, containsPii) => {	
                if (containsPii) {		
                    return;		
                }		
                switch (level) {
                    case LogLevel.Error:
                        console.error(message);
                        return;
                    case LogLevel.Info:
                        console.info(message);
                        return;
                    case LogLevel.Verbose:
                        console.debug(message);
                        return;
                    case LogLevel.Warning:
                        console.warn(message);
                        return;
                    default:
                        return;
                }	
            }	
        }	
    }
};

// TEMPORARY: Only request Microsoft Graph permissions (no custom API)
export const loginRequest = {
    scopes: ["User.Read"] // Removed custom API scope temporarily
};

export const graphConfig = {
    graphMeEndpoint: "https://graph.microsoft.com/v1.0/me",
};

export const backendConfig = {
    apiBaseUrl: "http://localhost:8080/api",
};
