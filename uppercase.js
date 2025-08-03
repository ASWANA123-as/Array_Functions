function upperCase(){
    const stringArray=['apple','orange','pineApple'];
   const upperArray= stringArray.map((fruit)=>{
return fruit.toUpperCase();
    })
    console.log(upperArray)
}
upperCase()