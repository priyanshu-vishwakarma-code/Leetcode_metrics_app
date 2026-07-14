const submitbutton = document.getElementById("submit-button");

function displayuserdata(stats){
    console.log(stats);
    // total , easy , medium , hard
    let all = stats[0];
    let easy = stats[1];
    let medium = stats[2];
    let hard = stats[3];


    document.documentElement.style.setProperty('--easyProgress', `${(easy.count / all.count) * 100}%`);
    document.getElementById("easyText").textContent = easy.count + "/" + all.count;
    document.documentElement.style.setProperty('--mediumProgress', `${(medium.count / all.count) * 100}%`);
    document.getElementById("midText").textContent = medium.count + "/" + all.count;
    document.documentElement.style.setProperty('--hardProgress', `${(hard.count / all.count) * 100}%`);
    document.getElementById("hardText").textContent = hard.count + "/" + all.count;
    
}

async function fetchuserdetails(username) {
    const url = `https://leetcode-api-pied.vercel.app/user/${username}`;
    let parseddata;
    try{
        submitbutton.innerHTML = "Searching";
        submitbutton.disabled = true;
        let response = await fetch(url);
        if(!response.ok){
            throw new Error("Unable to fetch user details");
        }
        parseddata = await response.json();
        displayuserdata(parseddata.submitStats.acSubmissionNum);
    }catch(error){
        alert(error);
        console.log(error);
    }finally{
        submitbutton.innerHTML = "Search"
        submitbutton.disabled = false;
    }
    
}

submitbutton.addEventListener("click",()=>{
    let username = document.getElementById("user-input").value.trim();
    console.log(username);

    const leetcoderegex = /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,29}$/;
    if(leetcoderegex.test(username)){
        fetchuserdetails(username);
    }else{
        alert("Username Shouldn't be empty and can only consist of alphabets (upper & lower case), number, hyphens, underscores.");
    }

})




console.log("program started");

// async function getData() {
//     let url = "https://leetcode-api-pied.vercel.app/user/";
//     let username = "priyanshu-vishwakarma-code";
//     let fullurl = url+username;
//     let response = await fetch(fullurl);
//     let data = await response.json();
//     console.log(data);
//     console.log(data[1]);
// }

// console.log("program ended");

// getData();