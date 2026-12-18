
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
addEventListener('scroll',()=>{const h=document.documentElement;$('#progress').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';$('#nav').classList.toggle('scrolled',h.scrollTop>30);
$$('[data-parallax]').forEach(el=>{const r=el.getBoundingClientRect();el.style.transform='translateY('+((r.top-innerHeight/2)*parseFloat(el.dataset.parallax))+'px)'})},{passive:true});
$('#burger').onclick=()=>$('#links').classList.toggle('open');
$$('#links a').forEach(a=>a.onclick=()=>$('#links').classList.remove('open'));
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.12});
$$('.reveal').forEach(el=>io.observe(el));
const frases=['escuta sem julgamento','diálogo e respeito','um passo de cada vez','você não está sozinha','cuidado desde a primeira conversa'];
$('#marquee').innerHTML=(frases.concat(frases).map(f=>'<span>'+f+' ✦</span>').join(''));
/* reconhecimento */
const sentimentos=[
['“Minha cabeça não desliga.”','Ansiedade e preocupação constante','Pensamentos acelerados cansam o corpo e roubam o presente. Na terapia, aprendemos a reconhecer esses pensamentos, questionar o que eles dizem e criar pausas reais para a mente descansar.'],
['“Estou sempre no limite.”','Estresse e esgotamento','Quando tudo vira urgência, o corpo cobra. Vamos mapear o que está pesando, reorganizar limites e construir uma rotina que caiba em você — não o contrário.'],
['“Não me reconheço mais.”','Autoestima e identidade','Às vezes a gente se perde tentando agradar, dar conta, ser forte. O processo terapêutico ajuda a se reencontrar com gentileza, sem culpa.'],
['“A gente só briga.”','Relacionamentos e casais','Conflitos repetidos geralmente escondem necessidades não ditas. Trabalhamos comunicação, escuta e acordos possíveis — com diálogo e respeito.'],
['“Perdi alguém e não passa.”','Luto e perdas','O luto não tem prazo nem jeito certo. Aqui, sua dor tem espaço e tempo, e você não precisa atravessá-la sozinha.'],
['“Tenho medo de começar.”','Medo de fazer terapia','É normal. A primeira conversa é só isso: uma conversa. Sem compromisso, sem julgamento — você decide o ritmo.']];
$('#chips').innerHTML=sentimentos.map((s,i)=>'<button class="chip" data-i="'+i+'">'+s[0]+'</button>').join('');
function showFeel(i){$$('.chip').forEach((c,j)=>c.classList.toggle('on',i===j));const s=sentimentos[i];
$('#feelAnswer').innerHTML='<h3>'+s[1]+'</h3><p>'+s[2]+'</p><a class="btn gold" href="#agendar" data-tema="'+s[1]+'">Conversar sobre isso →</a>';
const a=$('#feelAnswer a');a.onclick=()=>{$('#tema').value=s[1]}}
$$('.chip').forEach(c=>c.onclick=()=>showFeel(+c.dataset.i));showFeel(0);
/* TCC */
const tcc={
pensamentos:['Pensamentos','Nem tudo o que a mente diz é fato. Muitas vezes interpretamos situações com lentes antigas — de cobrança, medo ou rejeição — e sofremos pela interpretação, não pelo fato.','Situação: uma amiga não respondeu a mensagem. Pensamento automático: “ela está brava comigo”. Na sessão, examinamos outras possibilidades e o peso de cada uma.'],
emocoes:['Emoções','Ansiedade, tristeza, raiva e culpa são sinais, não defeitos. Aprender a nomear e escutar o que cada emoção quer dizer diminui a força com que ela nos arrasta.','A ansiedade antes de uma reunião pode estar dizendo: “quero ser reconhecida”. Quando entendemos o recado, conseguimos cuidar da necessidade real.'],
comportamentos:['Atitudes','O que fazemos para aliviar o desconforto pode, sem querer, mantê-lo: evitar, procrastinar, agradar demais. Pequenas mudanças de atitude quebram o ciclo.','Evitar a conversa difícil alivia hoje e pesa amanhã. Ensaiamos juntas uma conversa possível, no seu ritmo e com segurança.']};
function showTcc(k){$$('.node').forEach(n=>n.classList.toggle('on',n.dataset.tcc===k));const t=tcc[k];
$('#tccPanel').innerHTML='<h3>'+t[0]+'</h3><p>'+t[1]+'</p><div class="exemplo"><b>Na prática</b>'+t[2]+'</div>'}
$$('.node').forEach(n=>n.onclick=()=>showTcc(n.dataset.tcc));showTcc('pensamentos');
/* áreas */
const areas=[['◐','Ansiedade','Preocupação constante, tensão no corpo, dificuldade de relaxar e de dormir.'],
['❀','Autoestima','Autocrítica dura, comparação e a sensação de nunca ser suficiente.'],
['♥','Relacionamentos','Conflitos, comunicação difícil e padrões que se repetem nas relações.'],
['☾','Estresse e burnout','Esgotamento, irritação e a sensação de estar sempre no limite.'],
['✦','Luto e transições','Perdas, mudanças de fase, maternidade, carreira e recomeços.'],
['◎','Autoconhecimento','Entender seus padrões, valores e o que você realmente quer da vida.']];
$('#areasGrid').innerHTML=areas.map(a=>'<button class="area reveal" data-tema="'+a[1]+'"><div class="ico">'+a[0]+'</div><h3>'+a[1]+'</h3><p>'+a[2]+'</p><span>Agendar sobre este tema →</span></button>').join('');
$$('.area').forEach(el=>{io.observe(el);el.onclick=()=>{$('#tema').value=el.dataset.tema;document.getElementById('agendar').scrollIntoView({behavior:'smooth'})}});
const temas=[...new Set(sentimentos.map(s=>s[1]).concat(areas.map(a=>a[1])).concat(['Outro tema']))];
$('#tema').innerHTML=temas.map(t=>'<option>'+t+'</option>').join('');
/* respiração */
let breathing=false,breathTimer=null,cycles=0;
const circle=$('#breathCircle');
function phase(txt,scale,ms,next){circle.textContent=txt;circle.style.transitionDuration=(ms/1000)+'s';circle.style.transform='scale('+scale+')';breathTimer=setTimeout(next,ms)}
function cycle(){if(!breathing)return;phase('inspire…',1.45,4000,()=>{if(!breathing)return;phase('segure',1.45,4000,()=>{if(!breathing)return;phase('expire…',1,6000,()=>{cycles++;$('#breathCount').textContent=cycles+(cycles===1?' ciclo completo':' ciclos completos')+' · continue no seu ritmo';cycle()})})})}
$('#breathBtn').onclick=e=>{breathing=!breathing;e.target.textContent=breathing?'Pausar':'Começar a respiração';
if(breathing){cycles=0;$('#breathCount').textContent='';cycle()}else{clearTimeout(breathTimer);circle.style.transitionDuration='1s';circle.style.transform='scale(1)';circle.textContent='respire'}};
/* depoimentos */
const depos=[['“Cheguei achando que terapia era só desabafar. Saí de cada sessão com algo concreto para praticar — e, aos poucos, minha cabeça foi ficando mais silenciosa.”','Paciente de terapia online · 34 anos'],
['“A Alessandra escuta sem julgar e, ao mesmo tempo, não deixa a gente fugir do que importa. Nosso casamento voltou a ter conversa.”','Casal em terapia · Ponta Grossa'],
['“Eu tinha vergonha de pedir ajuda. Na primeira conversa, senti que podia respirar. Foi o começo de me reconhecer de novo.”','Paciente presencial · 28 anos']];
let di=0;
$('#depoDots').innerHTML=depos.map((_,i)=>'<button aria-label="Depoimento '+(i+1)+'">'+(i+1)+'</button>').join('');
function showDepo(i){di=i;$('#depoText').textContent=depos[i][0];$('#depoCite').textContent=depos[i][1];
$$('#depoDots button').forEach((b,j)=>b.classList.toggle('on',i===j))}
$$('#depoDots button').forEach((b,i)=>b.onclick=()=>showDepo(i));showDepo(0);
setInterval(()=>showDepo((di+1)%depos.length),7000);
/* faq */
const faqs=[['Como é a primeira sessão?','É uma conversa de acolhimento: você conta o que te trouxe, eu explico como trabalho, valores e horários, e você decide sem pressa se quer continuar. Não é preciso “saber o que falar”.'],
['Terapia online funciona mesmo?','Sim. Pesquisas mostram resultados equivalentes ao presencial para a maioria dos casos. Você só precisa de um lugar reservado, boa conexão e fones de ouvido.'],
['Quanto tempo dura o processo?','Depende dos seus objetivos. Algumas questões se organizam em poucos meses; outras pedem mais tempo. Revisamos juntas, periodicamente, o que já mudou e o que falta.'],
['Tudo o que eu falar é sigiloso?','Sim. O sigilo é garantido pelo Código de Ética Profissional do Psicólogo, com exceções apenas em situações de risco grave, previstas em lei.'],
['Você atende por convênio?','O atendimento é particular, com recibo para você solicitar reembolso ao seu plano, se ele oferecer essa possibilidade.'],
['E se eu precisar remarcar?','Sem problema: basta avisar com pelo menos 24 horas de antecedência pelo WhatsApp e reagendamos para outro horário.']];
$('#faq').innerHTML=faqs.map(f=>'<details><summary>'+f[0]+'</summary><p>'+f[1]+'</p></details>').join('');
/* formulário */
$('#form').onsubmit=e=>{e.preventDefault();
const txt='Olá, Alessandra! Meu nome é '+$('#nome').value+'.\nGostaria de agendar uma primeira conversa.\n• Modalidade: '+$('#modalidade').value+'\n• Tema: '+$('#tema').value+'\n• Preferência: '+$('#dia').value+', período da '+$('#horario').value.toLowerCase()+($('#msg').value?'\n• Um pouco sobre mim: '+$('#msg').value:'');
open('https://wa.me/5542999999999?text='+encodeURIComponent(txt),'_blank')};
dispatchEvent(new Event('scroll'));
