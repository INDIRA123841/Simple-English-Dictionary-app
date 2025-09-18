const searchBar=document.getElementById("searchBar");
const searchBtn=document.getElementById("searchBtn");


const showResult= async (searchValue)=>{
    let res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/ ${searchValue}`)
    let data = await res.json();
    console.log(data);
    console.log(data[0].word);
    
    

    document.querySelector(".result").innerHTML=""
    let div =document.createElement("div");
    div.classList.add("about");
    div.innerHTML=`
      <div>Word:<span> ${data[0].word} <span></div>
      <div>Meaning:<span> ${data[0].meanings[0].definitions[0].definition} <span></div>
      <div>Example:<span> ${data[0].meanings[0].definitions[0].example==undefined?"Not Found":data[0].meanings[0].definitions[0].example} <span></div>
      <div>Synonyms:<span> ${data[0].meanings[0].synonyms==""?"Not Found":data[0].meanings[0].synonyms[0]} <span></div>`

    document.querySelector(".result").appendChild(div);
     

}

searchBtn.addEventListener("click",()=>{
   searchValue=searchBar.value;
   if(searchValue===""){
    alert("Write Something");
   }
   else{
     showResult(searchValue);
   }

});
