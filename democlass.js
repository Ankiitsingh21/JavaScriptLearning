var obj = {
    name: "ankit singh",
    company:"google",
    display: function(){
        console.log(this.name,this.company);
    }
}
obj.display();