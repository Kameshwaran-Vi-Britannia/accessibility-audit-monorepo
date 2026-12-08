// First vertical slice (client side): ask the server if it is healthy
// and announce the result to screen readers via the aria-live region.
const status = document.getElementById("status");

fetch("http://localhost:3000/api/health")
  .then((res) => res.json())
  .then((data) => { status.textContent = `Server status: ${data.status}`; })
  .catch(() => { status.textContent = "Server is not reachable."; });
