

  document.addEventListener('keydown', function(e) {
   console.log(e.key);
let a= Number(prompt(" sonni tomonini kiritng"))
let x= Number(prompt("x sonni kiritng"))
let y= Number(prompt("y sonni kiritng"))
  let kvadrat = document.getElementById("container")
  document.getElementById("a").innerHTML =("kvadrat tomoni a = " + a + "px")
  document.getElementById("x").innerHTML =("margin left x = " + x + "px")
  document.getElementById("y").innerHTML =("margin top y = " + y + "px")

  console.log(kvadrat);
  kvadrat.style.width=a +'px'
  kvadrat.style.height=a +'px'
  kvadrat.style.marginTop=y +'px'
  kvadrat.style.marginLeft=x+'px'
  })

  