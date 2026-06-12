const loginBtn =
document.getElementById("loginBtn");

const logoutBtn =
document.getElementById("logoutBtn");

const loginMsg =
document.getElementById("loginMsg");

const analytics = {

    dailyRevenue: "₹50,000",

    weeklyRevenue: "₹3,50,000",

    monthlyRevenue: "₹15,00,000",

    popularMovie: "Avengers Endgame",

    busiestTheater: "PVR Cinema",

    peakHour: "7 PM - 9 PM",

    cancellationRate: "5%"
};


// Unauthorized Access Check

if(
sessionStorage.getItem("role")
=== "admin"
)
{
    showDashboard();
}


// Login

loginBtn.addEventListener("click", () => {

    const username =
    document.getElementById("username").value;

    const password =
    document.getElementById("password").value;

    if(
        username === "admin"
        &&
        password === "admin123"
    )
    {
        sessionStorage.setItem(
            "role",
            "admin"
        );

        showDashboard();
    }
    else
    {
        loginMsg.textContent =
        "Invalid Credentials";
    }

});


// Logout

logoutBtn.addEventListener("click", () => {

    sessionStorage.clear();

    location.reload();

});


// Show Dashboard

function showDashboard()
{
    document.getElementById(
        "loginPage"
    ).style.display = "none";

    document.getElementById(
        "dashboard"
    ).style.display = "block";

    document.getElementById(
        "dailyRevenue"
    ).innerHTML =
    "Daily Revenue: " +
    analytics.dailyRevenue;

    document.getElementById(
        "weeklyRevenue"
    ).innerHTML =
    "Weekly Revenue: " +
    analytics.weeklyRevenue;

    document.getElementById(
        "monthlyRevenue"
    ).innerHTML =
    "Monthly Revenue: " +
    analytics.monthlyRevenue;

    document.getElementById(
        "popularMovie"
    ).innerHTML =
    "Most Popular Movie: " +
    analytics.popularMovie;

    document.getElementById(
        "busiestTheater"
    ).innerHTML =
    "Busiest Theater: " +
    analytics.busiestTheater;

    document.getElementById(
        "peakHour"
    ).innerHTML =
    "Peak Booking Hours: " +
    analytics.peakHour;

    document.getElementById(
        "cancellationRate"
    ).innerHTML =
    "Cancellation Rate: " +
    analytics.cancellationRate;
}