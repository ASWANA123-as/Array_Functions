function filterFive(){
     const stringArray=['apple','orange','pineApple','kiwi'];
    const filterArray= stringArray.filter((fruit)=>{
      return fruit.length<5
     })
     console.log(filterArray)
}
filterFive();