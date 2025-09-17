export async function test({ url, env }) {
  console.log("Running E2E tests for SolidStart...");
  
  // Test home page
  const homeResponse = await fetch(url);
  if (!homeResponse.ok) {
    throw new Error(`Home page failed: ${homeResponse.status}`);
  }
  
  const homeText = await homeResponse.text();
  if (!homeText.includes("Welcome to SolidStart on Cloudflare")) {
    throw new Error("Home page content not found");
  }
  
  // Test API route
  const apiResponse = await fetch(`${url}/api/hello`);
  if (!apiResponse.ok) {
    throw new Error(`API route failed: ${apiResponse.status}`);
  }
  
  const apiData = await apiResponse.json();
  if (!apiData.message.includes("Hello from SolidStart")) {
    throw new Error("API response incorrect");
  }
  
  if (!apiData.secretPresent) {
    throw new Error("Secret not available in API route");
  }
  
  console.log("✅ All E2E tests passed!");
}