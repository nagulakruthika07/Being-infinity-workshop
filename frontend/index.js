
const users = [
    {
        "name": "John Doe",
        "image": "john.png",
        "gender": "Male"
    },
    {
        "name": "Jane Doe",
        "image": "jane.png",
        "gender": "Female"
    }
];

var curid = 0;

function toggleuser() {
    if (curid == 0)
        curid = 1;
    else
        curid = 0;

    const userName = document.getElementById("username");
    userName.innerHTML = users[curid].name;
    
    const userImage = document.getElementById("userimage");
    userImage.src = users[curid].image;

    const userGender = document.getElementById("usergender");
    userGender.innerHTML = users[curid].gender;
}
function randomuser(){
    fetch("https://randomuser.me/api")
    .then(function(res) {
        return res.json()
    })
    .then(function(data){
      const userGender = document.getElementById("usergender");
      userGender.innerText = data.results[0].gender;

      const userName = document.getElementById("username");
      userName.innerText = data.results[0].name.first+" "+data.results[0].name.last;


        const userImage = document.getElementById("userimage");
        userImage.src = data.results[0].picture.large;
    })
}
