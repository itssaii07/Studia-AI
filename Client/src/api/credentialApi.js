export const issueCredential = async (token, walletAddress) => {
  const res = await fetch("/api/credential/issue", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      walletAddress
    })
  });

  if (!res.ok) {
    let errMsg = "Credential issuance failed";
    try {
      const err = await res.json();
      errMsg = err.message || errMsg;
    } catch (e) {
      // If response is not JSON (e.g. 404 HTML page)
      errMsg = `Error ${res.status}: ${res.statusText}`;
    }
    throw new Error(errMsg);
  }

  try {
    return await res.json();
  } catch (e) {
    throw new Error("Failed to parse server response");
  }
};