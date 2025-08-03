function filterFive(){
     const stringArray=[1,2,3,-4,-5];
    const filterArray= stringArray.filter((num)=>{
      return num>0
     })
     console.log(filterArray)
}
filterFive();