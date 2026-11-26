import miaMark from './mia-mark.svg';
import { chapterPhase, focusAt, recipe } from './ingredientFocus.js';
import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, ArrowUpRight, Camera, MapPin, Menu,  X } from 'lucide-react';
import '@fontsource-variable/dm-sans';
import '@fontsource/barlow-condensed/800.css';
import './styles.css';

import logo from './brand.png';
import hero from '../images/products/IMDownloader_bangokings_post_DJuTWHlvbrG.webp';
import burgers from '../images/products/IMDownloader_bangokings_post_Cnko1PKPhbU.webp';
import fries from '../images/products/IMDownloader_bangokings_post_DKkOoUYR6P_.webp';
import shakes from '../images/products/IMDownloader_bangokings_post_C-sjRPTpl3d.webp';
import owners from '../images/people/IMDownloader_bangokings_post_DbYXEv9iDDX_0.jpg';
import bite from '../images/people/IMDownloader_bangokings_post_DdmWmAdESTl_3.webp';
import loungeVideo from '../videos/IMDownloader_bangokings_reel_DbHJEYaPVsz.mp4';

const order = 'https://bangokings.mandarpedido.com/';
const instagram = 'https://www.instagram.com/bangokings/';
const loungeReel = 'https://www.instagram.com/reel/DbHJEYaPVsz/';
const directions = 'https://www.google.com/maps/dir/?api=1&destination=Bang%C3%B4+King%27s%2C+Av.+Maur%C3%ADcio+Cardoso%2C+1334%2C+Soledade%2C+RS';

const navLinks = [
  ['#cardapio', 'Cardápio'],
  ['#historia', 'Nossa história'],
  ['#lounge', 'Lounge'],
  ['#visite', 'Como chegar'],
];

const specialties = [
  { name: 'Burgers', photo: burgers, alt: 'Burger com queijo derretido, bacon e alface', description: 'Do clássico ao caprichado, escolha o seu.' },
  { name: 'Fritas', photo: fries, alt: 'Batatas fritas em embalagens do Bangô King’s', description: 'Crocantes e prontas pra dividir.' },
  { name: 'Milk-shakes', photo: shakes, alt: 'Milk-shakes com cobertura de chocolate', description: 'Uma pausa doce entre as mordidas.' },
];

function OrderLink({ children = 'Pedir online', className = '' }) {
  return <a className={className} href={order} target="_blank" rel="noreferrer">{children}<ArrowUpRight size={18} aria-hidden="true" /></a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);

  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event) {
      if (event.key !== 'Escape') return;
      setOpen(false);
      trigger.current?.focus();
    }
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  return (
    <header className="site-header">
      <div className="shell header-layout">
        <a className="brand" href="#inicio" aria-label="Bangô King's, início" onClick={() => setOpen(false)}>
          <img src={logo} width="52" height="43" alt="" />
          <span>Bangô King’s</span>
        </a>
        <OrderLink className="button button-gold header-order" />
        <button ref={trigger} type="button" className="nav-toggle press" aria-controls="navigation" aria-expanded={open} aria-label={open ? 'Fechar menu' : 'Abrir menu'} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="navigation" aria-label="Menu principal" className="site-nav" data-open={open}>
          {navLinks.map(([href, label]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
      </div>
    </header>
  );
}

function BurgerStage({ journey }) {
  const canvas=useRef(null),stage=useRef(null);
  const [active,setActive]=useState(0);
  const [label,setLabel]=useState('Burger inteiro');
  useEffect(()=>{
    const chapters=[...journey.current.querySelectorAll('[data-chapter]')];
    let dispose,closed=false;
    import('./burger.js').then(({mountBurger})=>{
      if(!closed) dispose=mountBurger(canvas.current,stage.current,chapters);
    }).catch(()=>{ /* The supplied burger photograph remains visible. */ });
    function update(){
      const phase = chapterPhase(chapters);
      setLabel(focusAt(phase).label);
      setActive(Math.round(phase));
    }
    update();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);
    return ()=>{closed=true;dispose?.();window.removeEventListener('scroll',update);window.removeEventListener('resize',update);};
  },[journey]);
  return <aside className="stage" ref={stage} aria-label="Montagem do burger em 3D">
    <div className="orbit" aria-hidden="true" /><div className="ground" aria-hidden="true" />
    <img className="poster" src={hero} alt="" /><canvas ref={canvas} aria-hidden="true"/>
    <div className="stage-caption"><span>{label}</span><span>{String(active+1).padStart(2,'0')} / {recipe.length + 2}</span></div>
  </aside>;
}

function MenuGallery() {
  const [index,setIndex]=useState(0);
  const item=specialties[index];
  return <><div className="choices" aria-label="Categorias do cardápio">{specialties.map((s,i)=><button type="button" key={s.name} aria-pressed={i===index} onClick={()=>setIndex(i)}>{s.name}</button>)}</div>
    <figure className="menu-photo"><img className={index === 0 ? "single-burger" : undefined} key={item.name} src={item.photo} alt={item.alt} loading="lazy"/><figcaption>{item.description}</figcaption></figure>
    <OrderLink className="link">Abrir cardápio completo</OrderLink></>;
}

function RecipeLabel({ index }) {
  return <div className="recipe-label"><span>Camada 0{index}</span>{recipe[index - 1].label}</div>;
}

function History() {
  return (
    <section data-chapter id="historia" className="house-section house-history" aria-labelledby="history-title">
      <div className="house-layout">
        <RecipeLabel index={2} />
        <h2 id="history-title">Da garagem<br />ao <em>Bangô.</em></h2>
        <p>Debaixo do brioche vai o BKS Sauce, o molho da casa. E a história dessa casa começa com Rita, Alisson e Dona Fátima.</p>
        <figure className="feature"><img src={owners} alt="Rita e Alisson em frente ao Bangô King’s" loading="lazy"/></figure>
        <div className="history-story">
          <div>
            <h3>O começo na churrasqueira</h3>
            <p>Há cerca de cinco anos, o Bangô King’s nasceu na garagem da Dona Fátima. Com a ajuda dela, Rita e Alisson montaram o primeiro delivery. Os dois preparavam os burgers na churrasqueira e tocavam os pedidos por conta própria.</p>
          </div>
          <div>
            <h3>Uma casa própria em Soledade</h3>
            <p>À medida que os pedidos cresceram, Alisson aplicou o que aprendeu em engenharia de produção para organizar a operação. Hoje o Bangô tem restaurante próprio, uma equipe de quatro funcionários, cozinha profissional e uma chapa de última geração.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Lounge() {
  return (
    <section data-chapter id="lounge" className="house-section house-lounge" aria-labelledby="lounge-title">
      <div className="house-layout">
        <div className="lounge-copy">
          <RecipeLabel index={6} />
          <h2 id="lounge-title">Lounge<br /><em>do Bangô.</em></h2>
          <p>Depois do cheddar vem a alface fresca. E depois do burger? Tem sinuca no lounge, um salão de festas dentro do Bangô King’s para reunir a turma e comemorar. O espaço tem sofás, mesa de sinuca e espelhos. Quem reserva escolhe a trilha sonora da festa.</p>
          <a className="button button-gold" href={instagram} target="_blank" rel="noreferrer">
            Consultar reservas <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
        <figure className="lounge-film">
          <video src={loungeVideo} controls playsInline preload="metadata" aria-label="Vídeo do lounge do Bangô King’s" />
          <figcaption>
            <a className="link" href={loungeReel} target="_blank" rel="noreferrer">
              Ver Reel no Instagram <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function App(){
  const journey=useRef(null);
  return <div id="inicio"><a className="skip" href="#conteudo">Pular para o conteúdo</a><Header/>
    <main id="conteudo">
      <div ref={journey} className="journey">
      <BurgerStage journey={journey}/>
      <div className="chapters">
        <section data-chapter className="opening">
          <h1>Bangô<br/><em>King’s.</em></h1>
          <p>O Bangô tradicional, camada por camada. Role pra desmontar o nosso ou escolha onde vai dar a primeira mordida.</p>
          <div className="actions"><OrderLink className="button solid"/><a className="button outline" href="#visite">Visitar a casa <MapPin size={17}/></a></div>
          <a className="down" href="#camadas"><ArrowDown size={17}/> Descobrir as camadas</a>
        </section>
        <section data-chapter id="camadas"><RecipeLabel index={1}/><h2>A primeira<br/><em>mordida.</em></h2><p>O pão de Brioche Max abre a receita do Bangô. Levante a tampa dourada e já dá pra ver o molho da casa.</p><figure className="feature"><img src={bite} alt="Cliente segurando o burger antes da primeira mordida" loading="lazy"/></figure></section>
        <History />
        <section data-chapter><RecipeLabel index={3}/><h2>Cebola no<br/><em>seu tempo.</em></h2><p>Logo abaixo do molho vêm as tiras de cebola caramelizada. A doçura delas encontra o salgado da próxima camada.</p></section>
        <section data-chapter><RecipeLabel index={4}/><h2>Agora,<br/><em>bacon.</em></h2><p>As tiras de bacon ficam entre a cebola e o cheddar. É aqui que a mordida ganha crocância.</p></section>
        <section data-chapter id="cardapio"><RecipeLabel index={5}/><h2>180 gramas.<br/><em>Cheddar duplo.</em></h2><p>No coração do Bangô, duas fatias de cheddar derretem sobre o bife de 180 gramas. Pra acompanhar, vai de fritas ou de milk-shake?</p><MenuGallery/></section>
        <Lounge />
        <section data-chapter id="sobre"><RecipeLabel index={7}/><h2>Molho da casa,<br/><em>outra vez.</em></h2><p>O BKS Sauce aparece de novo, agora entre a alface e a base de brioche. Tem molho até na última mordida.</p><a className="link" href={instagram} target="_blank" rel="noreferrer"><Camera size={18}/> Acompanhar o Bangô <ArrowUpRight size={16}/></a></section>
        <section data-chapter className="questions"><RecipeLabel index={8}/><h2>Até a<br/><em>última camada.</em></h2><p>Outra metade do Brioche Max segura o recheio. Enquanto o Bangô volta pro lugar, escolha como pedir o seu.</p>
          <details open><summary>Como faço meu pedido?</summary><p>Abra o cardápio online, escolha os itens e confira as opções disponíveis para finalizar.</p><OrderLink className="link">Escolher meu pedido</OrderLink></details>
          <details><summary>Onde vejo os preços e ingredientes?</summary><p>Consulte a descrição e o valor de cada item no cardápio da casa.</p><OrderLink className="link">Consultar cardápio</OrderLink></details>
          <details><summary>Posso comer no Bangô?</summary><p>Sim. A hamburgueria fica na Av. Maurício Cardoso, 1334, em Soledade.</p><a className="link" href={directions}>Abrir rota <MapPin size={16}/></a></details>
        </section>
        <section data-chapter id="visite"><h2>Tudo junto.<br/><em>Bora?</em></h2><p>O burger voltou ao lugar. Vem comer com a gente ou peça o seu online.</p><address><MapPin/> Av. Maurício Cardoso, 1334<br/>Soledade, Rio Grande do Sul</address><div className="actions"><a className="button solid" href={directions} target="_blank" rel="noreferrer">Traçar rota <ArrowUpRight size={17}/></a><OrderLink className="button outline"/></div><a className="down" href="#inicio">Rever a montagem <ArrowRight size={16}/></a></section>
      </div>
      </div>
    </main>
    <footer><img src={logo} alt="Bangô King’s"/><a href={instagram}>@bangokings ↗</a><span>Soledade · RS</span>
      <div className="creator-row">
        <span>Feito por</span>
        <a className="author-link" href="https://miadev.vercel.app/">
          <img src={miaMark} alt="" width="28" height="28" />
          Mia <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </footer>
  </div>;
}
createRoot(document.getElementById('root')).render(<App/>);

