let username;

document.getElementById("submitname").onclick =function(){
    username = document.getElementById("yourname").value;


    document.getElementById("username").textContent = (`Thank you, ${username}`);
} 

let feedback;
document.getElementById("submitfeedback").onclick =function(){
    feedback = document.getElementById("feedback").value;

    document.getElementById("userfeedback").textContent = (`we appreciate your feedback, ${username}!`);
}