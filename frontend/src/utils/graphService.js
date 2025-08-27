import { graphConfig } from '../authConfig';

/**
 * Attaches a given access token to a Microsoft Graph API call. Returns information about the user
 */
export async function callMsGraph(msalInstance) {
  const account = msalInstance.getActiveAccount();
  if (!account) {
    throw Error("No active account! Verify a user has been signed in and setActiveAccount has been called.");
  }
//GET TOKEN SILENTLY (NO USER INTERACTION)
  const response = await msalInstance.acquireTokenSilent({
    scopes: ["User.Read"],
    account: account
  });
//ATTACH TOKEN TO MICROSOFT GRAPH API CALL
  const headers = new Headers();
  const bearer = `Bearer ${response.accessToken}`;

  headers.append("Authorization", bearer);

  const options = {
    method: "GET",
    headers: headers
  };

  return fetch(graphConfig.graphMeEndpoint, options)
    .then(response => response.json())
    .catch(error => console.log(error));
}
