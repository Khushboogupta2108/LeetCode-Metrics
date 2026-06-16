document.addEventListener("DOMContentLoaded", function () {

    const searchbutton = document.getElementById("search-btn");
    const usernameinput = document.getElementById("user-input");

    const statscontainer = document.querySelector(".stats");

    const easyprogresscircle = document.querySelector(".easy-progress");
    const mediumprogresscircle = document.querySelector(".medium-progress");
    const hardprogresscircle = document.querySelector(".hard-progress");

    const easylevel = document.getElementById("easy-level");
    const mediumlevel = document.getElementById("medium-level");
    const hardlevel = document.getElementById("hard-level");

    const cardcontainer = document.querySelector(".card-container");


    function validateusername(username) {
        if (username.trim() === "") {
            alert("Username should not be empty");
            return false;
        }

        const regex = /^[a-zA-Z0-9_-]{1,15}$/;
        return regex.test(username);
    }


    async function fetchuserdetails(username) {

        const url = `https://alfa-leetcode-api.onrender.com/${username}/solved`;

        searchbutton.textContent = "searching...";
        searchbutton.disabled = true;

        try {
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("API error: " + response.status);
            }

            const data = await response.json();

            console.log("API DATA:", data);

            if (!data || !data.easySolved) {
                throw new Error("Invalid user or no data found");
            }

            displayuserdata(data);

        } catch (error) {
            console.error(error);
            statscontainer.innerHTML = `<p>${error.message}</p>`;
        } finally {
            searchbutton.textContent = "search";
            searchbutton.disabled = false;
        }
    }


    const TOTALS = {
        easy: 850,
        medium: 1750,
        hard: 750
    };


    function updateprogress(solved, total, level, circle) {

        solved = Number(solved) || 0;
        total = Number(total) || 0;

        level.textContent = `${solved}/${total}`;

        const percent = total === 0 ? 0 : (solved / total) * 100;

        circle.style.background = `conic-gradient(
            #3ca161 0% ${percent}%,
            #175f17 ${percent}% 100%
        )`;
    }


    function displayuserdata(data) {

        // ✅ update circles
        updateprogress(data.easySolved, TOTALS.easy, easylevel, easyprogresscircle);
        updateprogress(data.mediumSolved, TOTALS.medium, mediumlevel, mediumprogresscircle);
        updateprogress(data.hardSolved, TOTALS.hard, hardlevel, hardprogresscircle);


      const carddata = [
    { level: "Easy Solved", value: data.easySolved || 0 },
    { level: "Medium Solved", value: data.mediumSolved || 0 },
    { level: "Hard Solved", value: data.hardSolved || 0 }
];


        console.log("card data:", carddata);

        // ✅ DO NOT overwrite stats container
        if (cardcontainer) {
            cardcontainer.innerHTML = carddata.map(item => {
                return `
                    <div class="card">
                        <h3>${item.level}</h3>
                        <p>${item.value}</p>
                    </div>
                `;
            }).join("");
        }
    }


    searchbutton.addEventListener("click", function () {
        const username = usernameinput.value;

        if (validateusername(username)) {
            fetchuserdetails(username);
        }
    });

});
