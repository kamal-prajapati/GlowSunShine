import React,{useState,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {Menu,X,ArrowRight,ArrowUpRight,CalendarDays,Flower2,Sparkles} from 'lucide-react'
import '@fontsource/cormorant-garamond/latin-600.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource/dm-sans/latin-400.css'
import '@fontsource/dm-sans/latin-600.css'
import './style.css'

const phone='', instagram='', location='Bandra West, Mumbai, India'
const services=[
 ['Makeup',['Party Makeup','₹1,499',0],['Engagement Makeup','₹3,999',1],['Bridal Makeup','₹6,999',2]],
 ['Hair Styling',['Hair Cutting','₹250',3],['Hair Spa','₹799',4],['Hair Straightening','₹2,499',5],['Blow Dry','₹500',6],['Event Styling','₹1,200',7]],
 ['Skin Care',['Eyebrow Threading','₹40',8],['Clean-up','₹399',9],['Facial','₹649',10],['Glow Facial','₹1,500',11]],
 ['Nail Care',['Manicure','₹399',12],['Pedicure','₹499',13],['Gel Nails','₹1,000',14]]]
const treatments=services.flatMap(([, ...items])=>items)
const bridal=[
 ['Classic Bride','₹8,000','Bridal makeup, styling and saree draping'],
 ['HD Bride','₹12,000','HD makeup, lashes, styling and draping'],
 ['Signature Bride','₹18,000','HD bridal package with a trial and reception look']]
const nav=['Home','Services','Bridal','Gallery','Offers','About Us','Contact']
const link=name=>'#'+name.split(' ')[0]
function Whatsapp(){
 return <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.8" d="M4 17A10 10 0 1 1 7 21L2 22Z"/><path d="M7 6Q5 8 7 12Q10 17 15 18Q19 18 18 15L15 13.5L13.5 15Q10 13.5 9 10.5L10 9L8.7 6Z"/></svg>
}
const gallery = [
 'Pink sari and gold bridal jewellery', 'Pink eye makeup application',
 'Bridal curls with pearl accessories', 'Spa facial treatment',
 'Black and tortoiseshell manicure', 'Red bridal makeup and veil',
 'Half-up hairstyle with a cream bow', 'Hair sectioned for styling'
]
function App(){
 const [menu,setMenu]=useState(false),[photo,setPhoto]=useState(null),[choice,choose]=useState('')
 const modal=useRef()
 const [home,setHome]=useState(false)
 const [address,setAddress]=useState('')
 function book(item='',atHome=false){
  setMenu(false)
  setPhoto(null)
  choose(item)
  setHome(atHome)
  setAddress('')
  modal.current.showModal()
 }
 const message='Hi glowSunShine! I would like to book '+(choice||'an appointment')+
  (home?' at home.\n'+(phone?'Address: ':'Area: ')+address.trim()+'\nPlease confirm availability and any travel charges.':' at the salon. Could you share available times?')
 const url='https://wa.me/'+phone+'?text='+encodeURIComponent(message)
 function galleryPhoto(id){
  return <button key={id} onClick={()=>{setPhoto(id);modal.current.showModal()}}>
   <img loading="lazy" src={'/gallery/'+id+'.jpg'} alt={gallery[id]}/>
  </button>
 }
 return <>
 <header><a className="logo" href="#Home"><Flower2/>glowSunShine</a>
 <nav className={menu?'open':''}>{nav.map(name=><a key={name} href={link(name)} onClick={()=>setMenu(false)}>{name}</a>)}</nav>
 <button className="pill" onClick={()=>book()}><CalendarDays size={17}/> Book Now</button>
 <button className="toggle" aria-label="Menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></header>
 <main>
 <section id="Home"><div className="heroImage"/><div className="intro">
 <small><Sparkles size={17}/> Beauty Parlour & Bridal Studio</small>
 <h1>Glow with<br/><i>Confidence.</i></h1>
 <p>From everyday beauty rituals to your dream bridal look, discover personalised care that brings out your natural glow.</p>
 <div className="actions"><button className="pill" onClick={()=>book()}><Whatsapp/>Book Appointment</button><a className="outline" href="#Services">Explore Services <ArrowRight size={17}/></a></div>
 <button className="homeBooking" onClick={()=>book("",true)}>Book a home service <ArrowUpRight size={17}/></button>
 </div></section>
 <section id="Services"><small>What we do</small><h2>Our Services</h2>
 <div className="serviceGrid">{treatments.map(([name,price,id])=><article key={name}>
 <button className="treatment" aria-label={'Book '+name+' '+price} onClick={()=>book(name)}>
 <img loading="lazy" width="720" height="520" src={'/services/'+id+'.jpg'} alt={name}/>
 <span>{name}</span><strong>{price}</strong><b>Book now <ArrowUpRight/></b>
 </button>
 </article>)}</div></section>
 <section id="Bridal"><small>For your wedding day</small><h2>Bridal Makeup Packages</h2>
 <div className="grid">{bridal.map(([name,price,details])=><article key={name}><h3>{name}</h3><strong>{price}</strong><p>{details}</p><button onClick={()=>book(name)}>Enquire <ArrowRight/></button></article>)}</div></section>
 <section id="Gallery"><small>Beauty inspiration</small><h2>Photo Gallery</h2>
 <div className="gallery">{[0,1,6,3,4,5].map(galleryPhoto)}</div>
 <h3>Before & After</h3>
 <p>Hair styling inspiration · Different models shown</p>
 <div className="comparison">
 <figure>{galleryPhoto(7)}<figcaption>Before · Hair preparation</figcaption></figure>
 <figure>{galleryPhoto(2)}<figcaption>After · Bridal curls</figcaption></figure>
 </div>
 <a className="outline" target="_blank" rel="noreferrer" href={'https://www.instagram.com/'+instagram}>Visit Instagram <ArrowUpRight/></a></section>
 <section id="Offers"><small>Special offers</small><h2>20% off your first facial</h2><button className="pill" onClick={()=>book('my first facial at 20% off')}>Claim on WhatsApp <Whatsapp/></button></section>
 <section id="About"><small>About us</small><h2>Welcome to glowSunShine</h2><p>We’re a neighbourhood beauty parlour and bridal studio in {location}. Every visit starts with a conversation about your style, your skin and what makes you feel comfortable.</p>
 <h3>Customer Testimonials</h3>
 <div className="grid">{['My bridal look lasted through the dancing and still felt like me. — Riya','The team listened to exactly how I wanted my curls styled. — Anjali'].map(review=><blockquote key={review}>{review}</blockquote>)}</div></section>
 <section id="Contact"><small>Contact us</small><h2>Visit the studio</h2><p>{location} · Daily 10 am – 7 pm</p>
 <iframe loading="lazy" title="Studio location" src={'https://maps.google.com/maps?q='+encodeURIComponent(location)+'&output=embed'}/>
 <p>© glowSunShine · Demo content and illustrative images</p></section>
 </main>
 <button className="float" aria-label="WhatsApp appointment" onClick={()=>book()}><Whatsapp/></button>
 <dialog ref={modal} aria-label={photo===null?'Book appointment':'Gallery image'}><button className="close" aria-label="Close" onClick={()=>modal.current.close()}><X/></button>
 {photo!==null?<img className="preview" src={"/gallery/"+photo+".jpg"} alt={gallery[photo]}/>:<><h3>Book Appointment</h3>
 <fieldset className="visit"><legend>Where would you like your service?</legend>
 {["At Salon","At Home"].map((label,i)=><label key={label}><input type="radio" name="visit" checked={home===Boolean(i)} onChange={()=>setHome(Boolean(i))}/>{label}</label>)}
 </fieldset>
 <select aria-label="Service" value={choice} onChange={e=>choose(e.target.value)}><option value="">Select a service</option>{[...treatments,...bridal,['my first facial at 20% off']].map(([name,price])=><option key={name} value={name}>{name}{price && ' · '+price}</option>)}</select>
 {home && <label className="address">{phone?'Home address':'Area or neighbourhood'}
 <input value={address} onChange={e=>setAddress(e.target.value)} required maxLength={250} placeholder={phone?'House number, street, area and city':'e.g. Bandra West, Mumbai'}/>
 </label>}
 {home && <p>Choose a service and enter your {phone?'address':'area'}. The studio will confirm coverage and any travel charges.</p>}
 <p>{phone?'The studio will confirm availability over WhatsApp.':'Demo booking · Choose a recipient in WhatsApp. The studio number is pending.'}</p>
 <a className="pill" aria-disabled={home && (!choice || !address.trim())} href={home && (!choice || !address.trim()) ? undefined : url} target="_blank" rel="noreferrer"><Whatsapp/>Continue to WhatsApp</a></>}</dialog>
 </>
}
createRoot(document.querySelector('#root')).render(<App/>)

