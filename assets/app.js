"use strict";
(function(){
var C=window.ProdutoCore, CHAVE="luduran.diario-amor-proprio.v1", itens=[];
function el(id){return document.getElementById(id);}
function hoje(){var d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
try{var bruto=JSON.parse(localStorage.getItem(CHAVE)||"[]");if(Array.isArray(bruto))itens=bruto.map(C.normalizar);}catch(e){itens=[];}
function salvar(){try{localStorage.setItem(CHAVE,JSON.stringify(itens));}catch(e){el("erro").textContent="O navegador não deixou salvar. Baixe o CSV e confira o espaço ou o modo privado.";}}
function campoHtml(c){
 var req=c.obrigatorio?" required":"", larga=c.larga?' class="larga"':"";
 if(c.tipo==="checkbox")return '<label class="check"><input type="checkbox" name="'+c.nome+'"> '+C.escapeHtml(c.rotulo)+"</label>";
 if(c.tipo==="textarea")return "<label"+larga+">"+C.escapeHtml(c.rotulo)+'<textarea name="'+c.nome+'" rows="3"'+(c.max?' maxlength="'+c.max+'"':"")+req+"></textarea></label>";
 if(c.tipo==="select")return "<label>"+C.escapeHtml(c.rotulo)+'<select name="'+c.nome+'"'+req+'><option value="">Escolha</option>'+c.opcoes.map(function(o){return '<option value="'+C.escapeHtml(o)+'">'+C.escapeHtml(o)+"</option>";}).join("")+"</select></label>";
 if(c.tipo==="number")return "<label>"+C.escapeHtml(c.rotulo)+'<input type="number" name="'+c.nome+'" min="'+c.min+'" max="'+c.maxn+'" step="'+(c.inteiro?"1":"any")+'" inputmode="decimal"'+req+"></label>";
 return "<label"+larga+">"+C.escapeHtml(c.rotulo)+'<input type="'+c.tipo+'" name="'+c.nome+'"'+(c.max?' maxlength="'+c.max+'"':"")+req+"></label>";
}
el("campos").innerHTML='<input type="hidden" name="id">'+C.CAMPOS.map(campoHtml).join("");
var form=el("form");
function limpar(){form.reset();form.querySelector('[name="id"]').value="";if(form.elements.data)form.elements.data.value=hoje();el("erro").textContent="";mostrarSugestao();}
function mostrarSugestao(){var caixa=el("sugestao");if(!caixa)return;var data=(form.elements.data&&form.elements.data.value)||hoje();caixa.textContent=C.sugestaoDoDia(data);}
if(el("usar-sugestao")){el("usar-sugestao").addEventListener("click",function(){var data=(form.elements.data&&form.elements.data.value)||hoje();if(C.CAMPO_SUGESTAO&&form.elements[C.CAMPO_SUGESTAO]){form.elements[C.CAMPO_SUGESTAO].value=C.sugestaoDoDia(data);form.elements[C.CAMPO_SUGESTAO].focus();}});}
if(form.elements.data)form.elements.data.addEventListener("change",mostrarSugestao);
function render(){
 var r=C.resumo(itens,hoje());
 el("resumo").innerHTML=Object.keys(r).map(function(k){return '<div class="numero"><strong>'+C.escapeHtml(r[k])+"</strong>"+C.escapeHtml(k)+"</div>";}).join("");
 var lista=C.ordenar(C.buscar(itens,el("busca").value));
 el("lista").innerHTML=lista.length?lista.map(function(i){
  var titulo=i.nome||i.afirmacao||i.gesto||i.pergunta||i.pratica||"Registro";
  var linhas=C.CAMPOS.filter(function(c){return c.tipo==="checkbox"?i[c.nome]:C.texto(i[c.nome])!=="";}).map(function(c){return "<p><strong>"+C.escapeHtml(c.rotulo)+":</strong> "+C.escapeHtml(c.tipo==="checkbox"?"Sim":i[c.nome]).replace(/\n/g,"<br>")+"</p>";}).join("");
  return '<article class="cartao"><h3>'+C.escapeHtml(titulo)+"</h3>"+linhas+'<div class="acoes"><button type="button" data-editar="'+C.escapeHtml(i.id)+'">Editar</button><button type="button" class="perigo" data-apagar="'+C.escapeHtml(i.id)+'">Apagar</button></div></article>';
 }).join(""):"<p>Nenhum registro encontrado neste aparelho.</p>";
}
form.addEventListener("submit",function(ev){ev.preventDefault();var dados={id:form.querySelector('[name="id"]').value};
 C.CAMPOS.forEach(function(c){var f=form.elements[c.nome];dados[c.nome]=c.tipo==="checkbox"?f.checked:f.value;});
 var erros=C.validar(dados);if(erros.length){el("erro").textContent=erros.join("\n");return;}
 var item=C.normalizar(dados);
 if(item.id){itens=itens.map(function(i){return i.id===item.id?item:i;});}
 else{item.id=Date.now().toString(36)+Math.random().toString(36).slice(2,8);itens.push(item);}
 salvar();limpar();render();});
el("cancelar").addEventListener("click",limpar);
el("busca").addEventListener("input",render);
el("lista").addEventListener("click",function(ev){var b=ev.target.closest("button");if(!b)return;
 if(b.dataset.editar){var i=itens.find(function(x){return x.id===b.dataset.editar;});if(!i)return;form.querySelector('[name="id"]').value=i.id;
  C.CAMPOS.forEach(function(c){var f=form.elements[c.nome];if(c.tipo==="checkbox")f.checked=!!i[c.nome];else f.value=i[c.nome]==null?"":i[c.nome];});
  mostrarSugestao();form.scrollIntoView({behavior:"smooth"});var primeiro=form.querySelector("input:not([type=hidden]),select,textarea");if(primeiro)primeiro.focus();}
 if(b.dataset.apagar&&window.confirm("Apagar este registro deste aparelho?")){itens=itens.filter(function(x){return x.id!==b.dataset.apagar;});salvar();render();}});
el("csv").addEventListener("click",function(){var blob=new Blob([C.gerarCSV(itens)],{type:"text/csv;charset=utf-8"});var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="diario-do-amor-proprio.csv";a.click();setTimeout(function(){URL.revokeObjectURL(a.href);},1000);});
el("imprimir").addEventListener("click",function(){window.print();});
el("apagar-tudo").addEventListener("click",function(){if(window.confirm("Apagar todos os dados deste produto neste aparelho? Esta ação não tem volta.")){itens=[];salvar();limpar();render();}});
limpar();render();
})();
