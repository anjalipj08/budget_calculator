//localStorage.clear()
function showPg(pageId){
    document.getElementById("homePg").classList.add("hidden")
    document.getElementById("signinPg").classList.add("hidden")
    document.getElementById("signupPg").classList.add("hidden")

    document.getElementById(pageId).classList.remove("hidden")

}

window.onload = function(){
    showPg("homePg")
}

//siginIn page
function signin(){
    let signinDetails ={
        inId : document.getElementById("inId").value,
        inName: document.getElementById("inName").value,
        inPsw :  document.getElementById("inPsw").value
    }
   
    if(signinDetails.inId=="" || signinDetails.inName=="" || signinDetails.inPsw=="" ){
        alert("Fill all details")
        return
    }

    let availableUser = JSON.parse(localStorage.getItem(signinDetails.inId))
    console.log(availableUser);
    
    if(availableUser){
        if(availableUser.upPsw == signinDetails.inPsw){
            alert("SigIn Successfull...")
            localStorage.setItem("currentUser",signinDetails.inName)
            window.location.href="./data.html";
        }
        else{
            alert("Incorrect Password!!!")
        }
    }
    else{
        alert("User Not Found!!!")
    }
}


//signUp page
function signup(){
    let signupDetails={
        upId : document.getElementById("upId").value,
        upName : document.getElementById("upName").value,
        upEmail : document.getElementById("upEmail").value,
        upPsw : document.getElementById("upPsw").value ,
        upCpsw : document.getElementById("upCpsw").value 
    }
   
    if(signupDetails.upId=="" || signupDetails.upName=="" || signupDetails.upEmail=="" || signupDetails.upPsw=="" || signupDetails.upCpsw==""){
        alert("Fill all details!!!")
        return
    }

    if(localStorage.getItem(signupDetails.upId)){
        alert("User alerdy Registerd")
    }
    else{
        if(signupDetails.upPsw != signupDetails.upCpsw){
            alert("Password confirmation Failed!!")
        } 
        else{
            localStorage.setItem(signupDetails.upId,JSON.stringify(signupDetails))
            alert("User Successfully Registerd")
            showPg("signinPg")
        }
        
    }
    
}