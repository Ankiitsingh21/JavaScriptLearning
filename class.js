class Product{
    //constructor->
    constructor(n,p){
        //this function is called first when the class is called;
         this.name=n;
         this.product=p;
    }
    displayProduct(){
      console.log(this.name,this.product);
    }
    buyProduct(){

    }
}
let iphone =new Product("15 pro",150);
iphone.displayProduct();
//console.log(iphone);
