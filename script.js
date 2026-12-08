const fields = ["chassi","cliente","servico","garantia","responsavel","data","empresa"];
const $ = id => document.getElementById(id);
function formatDate(v){
  if(!v) return "";
  const [y,m,d]=v.split("-");
  return `${d}/${m}/${y.slice(-2)}`;
}
function update(){
  $("p-chassi").textContent=$("chassi").value;
  $("p-cliente").textContent=$("cliente").value;
  $("p-servico").textContent=$("servico").value;
  $("p-garantia").textContent=$("garantia").value || "________";
  $("p-responsavel").textContent=$("responsavel").value;
  $("p-data").textContent=formatDate($("data").value);
  $("p-empresa").textContent=$("empresa").value;
}
fields.forEach(id=>$(id).addEventListener("input",update));
$("pdf").addEventListener("click",()=>{update();window.print();});
$("limpar").addEventListener("click",()=>{
  fields.forEach(id=>{if(id==="garantia")$(id).value="1 ANO (12 MESES)";else if(id==="empresa")$(id).value="DETA - CAR WASH";else $(id).value="";});
  update();
});
$("data").value=new Date().toLocaleDateString("en-CA");
update();