const myInfo = new URLSearchParams(window.location.search);

document.querySelector("#first-name").textContent = myInfo.get("firstName");
document.querySelector("#last-name").textContent = myInfo.get("lastName");
document.querySelector("#email").textContent = myInfo.get("memberEmail");
document.querySelector("#phone").textContent = myInfo.get("phone");
document.querySelector("#business-name").textContent = myInfo.get("orgname");

const timestamp = myInfo.get("timestamp");
if (timestamp) {
    document.querySelector("#submitted").textContent = new Date(timestamp).toLocaleString();
}