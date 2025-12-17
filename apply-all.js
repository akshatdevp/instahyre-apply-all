(async()=>{

var a = b=>new Promise(c=>setTimeout(c,b))
var q = Array.from(document.querySelectorAll('#interested-btn'))

console.log("Found "+q.length+" View buttons")

for(let z=0;z<q.length;z++){

 var x=q[z]
 console.log("Clicking View button "+(z+1))
 x.click()

 let y
 for(let k=0;k<20;k++){
  y=document.querySelector('button.btn.btn-lg.btn-primary.new-btn')
  if(y) break
  await a(100)
 }

 if(!y){
  console.warn("First Apply button not found, skipping")
  continue
 }

 console.log("Clicking first Apply")
 y.click()

 let w
 for(let k=0;k<20;k++){
  w=document.querySelector('button.btn.btn-lg.btn-success[ng-click="applyBulk()"]')
  if(w && !w.disabled){
   console.log("Clicking second Apply")
   w.click()
   break
  }
  await a(100)
 }

 await a(1000)
}

console.log("Done")

})()
